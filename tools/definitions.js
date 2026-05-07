// inputSchema.json must be a JSON string for Nova Sonic bidirectional streaming
const TOOL_DEFINITIONS = [
  {
    toolSpec: {
      name: "list_work_orders",
      description:
        "List work orders from the maintenance system. Use this when the user asks about open jobs, pending tasks, work orders, or maintenance jobs. Can filter by status and priority.",
      inputSchema: {
        json: JSON.stringify({
          type: "object",
          properties: {
            status: {
              type: "string",
              description:
                "Filter by status. Common values: draft, open, in_progress, completed, cancelled. Omit to return all statuses.",
            },
            priority: {
              type: "string",
              description:
                "Filter by priority: low, medium, high, critical. Omit to return all priorities.",
            },
            limit: {
              type: "integer",
              description: "Maximum number of work orders to return. Default 10, max 20.",
            },
          },
          required: [],
        }),
      },
    },
  },
  {
    toolSpec: {
      name: "get_work_order_details",
      description:
        "Get full details of a specific work order by its number. Use when the user asks about a particular work order or job number.",
      inputSchema: {
        json: JSON.stringify({
          type: "object",
          properties: {
            work_order_number: {
              type: "string",
              description: "The work order number, e.g. WO-001234",
            },
          },
          required: ["work_order_number"],
        }),
      },
    },
  },
  {
    toolSpec: {
      name: "create_work_order",
      description:
        "Create a new work order in the maintenance system. Use when the user wants to raise, log, or create a job or maintenance task.",
      inputSchema: {
        json: JSON.stringify({
          type: "object",
          properties: {
            title: {
              type: "string",
              description: "Short title or summary of the work to be done.",
            },
            description: {
              type: "string",
              description: "Detailed description of the issue or work required.",
            },
            priority: {
              type: "string",
              description: "Priority level: low, medium, high, or critical. Default is medium.",
            },
            asset_name: {
              type: "string",
              description: "Name of the equipment or asset that needs work.",
            },
            location: {
              type: "string",
              description: "Physical location where the work will be performed.",
            },
          },
          required: ["title"],
        }),
      },
    },
  },
  {
    toolSpec: {
      name: "search_equipment",
      description:
        "Search for plant equipment or assets by name, tag number, or equipment type. Use when the user asks about a specific machine, pump, conveyor, or other equipment.",
      inputSchema: {
        json: JSON.stringify({
          type: "object",
          properties: {
            query: {
              type: "string",
              description:
                "Search term to match against equipment name, tag number, or equipment type.",
            },
            limit: {
              type: "integer",
              description: "Maximum number of results to return. Default 10.",
            },
          },
          required: ["query"],
        }),
      },
    },
  },
  {
    toolSpec: {
      name: "get_mine_sites",
      description:
        "Get the list of all active mine sites. Use when the user asks about sites, locations, or which mines are in the system.",
      inputSchema: {
        json: JSON.stringify({
          type: "object",
          properties: {},
          required: [],
        }),
      },
    },
  },
];

module.exports = { TOOL_DEFINITIONS };
