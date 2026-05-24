import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import axios from "axios";
import * as dotenv from "dotenv";

dotenv.config();

const WANDERLOG_API_URL = "https://wanderlog.com/api";

const WANDERLOG_COOKIE = process.env.WANDERLOG_COOKIE || "";

const server = new Server(
  {
    name: "wanderlog-mcp-server",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

const getHeaders = () => {
    return {
        'Cookie': WANDERLOG_COOKIE,
        'Accept': 'application/json',
        'Content-Type': 'application/json',
    };
};

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "get_user_info",
        description: "Get information about the authenticated user",
        inputSchema: {
          type: "object",
          properties: {},
          required: [],
        },
      },
      {
        name: "get_user_trip_plans",
        description: "Get the trip plans for the authenticated user",
        inputSchema: {
          type: "object",
          properties: {},
          required: [],
        },
      },
      {
        name: "get_trip_plan_places",
        description: "Get places for a specific trip plan",
        inputSchema: {
            type: "object",
            properties: {
                tripPlanId: {
                    type: "string",
                    description: "The ID of the trip plan to get places for"
                }
            },
            required: ["tripPlanId"]
        }
      }
    ],
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    if (name === "get_user_info") {
      const response = await axios.get(`${WANDERLOG_API_URL}/user`, { headers: getHeaders() });
      return {
        content: [{ type: "text", text: JSON.stringify(response.data) }],
      };
    } else if (name === "get_user_trip_plans") {
      const response = await axios.get(`${WANDERLOG_API_URL}/tripPlans/myProfile/`, { headers: getHeaders() });
      return {
        content: [{ type: "text", text: JSON.stringify(response.data) }],
      };
    } else if (name === "get_trip_plan_places") {
        const { tripPlanId } = args as any;
        const response = await axios.get(`${WANDERLOG_API_URL}/tripPlans/${tripPlanId}/places`, { headers: getHeaders() });
        return {
            content: [{ type: "text", text: JSON.stringify(response.data) }],
        };
    }

    throw new Error(`Unknown tool: ${name}`);
  } catch (error: any) {
    console.error("API Error:", error.response ? error.response.data : error.message);
    return {
      content: [{ type: "text", text: `Error: ${error.message}` }],
      isError: true,
    };
  }
});

async function run() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Wanderlog MCP Server running on stdio");
}

run().catch(console.error);
