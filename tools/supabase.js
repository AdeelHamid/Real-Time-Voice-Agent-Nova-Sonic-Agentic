const { createClient } = require("@supabase/supabase-js");

let _client = null;

function getClient() {
  if (_client) return _client;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) {
    throw new Error("SUPABASE_URL and SUPABASE_ANON_KEY must be set in .env");
  }
  _client = createClient(url, key);
  return _client;
}

async function list_work_orders({ status, priority, limit = 10 } = {}) {
  const db = getClient();
  let q = db
    .from("work_orders")
    .select(
      "work_order_number, title, status, priority, asset_name, location, scheduled_date, due_date, created_at"
    )
    .order("created_at", { ascending: false })
    .limit(Math.min(Number(limit) || 10, 20));

  if (status) q = q.eq("status", status);
  if (priority) q = q.eq("priority", priority);

  const { data, error } = await q;
  if (error) throw new Error(error.message);
  return data;
}

async function get_work_order_details({ work_order_number } = {}) {
  if (!work_order_number) throw new Error("work_order_number is required");
  const db = getClient();
  const { data, error } = await db
    .from("work_orders")
    .select(
      "work_order_number, title, description, status, priority, asset_name, asset_type, location, " +
        "scheduled_date, due_date, estimated_hours, actual_hours, notes, work_performed, " +
        "created_at, completed_at, department, work_category"
    )
    .eq("work_order_number", work_order_number)
    .single();

  if (error) throw new Error(error.message);
  return data;
}

async function create_work_order({
  title,
  description,
  priority = "medium",
  asset_name,
  location,
} = {}) {
  if (!title) throw new Error("title is required");
  const db = getClient();

  const work_order_number = `WO-VA-${Date.now()}`;

  const { data, error } = await db
    .from("work_orders")
    .insert({
      work_order_number,
      title,
      description: description || null,
      priority,
      asset_name: asset_name || null,
      location: location || null,
      status: "draft",
      source_type: "voice_agent",
    })
    .select("work_order_number, title, status, priority, asset_name, location")
    .single();

  if (error) throw new Error(error.message);
  return data;
}

async function search_equipment({ query, limit = 10 } = {}) {
  if (!query) throw new Error("query is required");
  const db = getClient();
  const { data, error } = await db
    .from("plant_equipment")
    .select("id, name, equipment_type, tag_number, description, lifecycle_status")
    .or(
      `name.ilike.%${query}%,tag_number.ilike.%${query}%,equipment_type.ilike.%${query}%`
    )
    .limit(Math.min(Number(limit) || 10, 20));

  if (error) throw new Error(error.message);
  return data;
}

async function get_mine_sites() {
  const db = getClient();
  const { data, error } = await db
    .from("mine_sites")
    .select("id, name, code, location, is_active")
    .eq("is_active", true)
    .order("name");

  if (error) throw new Error(error.message);
  return data;
}

const TOOL_HANDLERS = {
  list_work_orders,
  get_work_order_details,
  create_work_order,
  search_equipment,
  get_mine_sites,
};

async function executeTool(toolName, toolInput) {
  const fn = TOOL_HANDLERS[toolName];
  if (!fn) throw new Error(`Unknown tool: ${toolName}`);
  return fn(toolInput);
}

module.exports = { executeTool };
