# Wanderlog MCP Server

This is a Model Context Protocol (MCP) server for Wanderlog. It provides tools to interact with the Wanderlog API.

## Tools

*   `get_user_info`: Get information about the authenticated user.
*   `get_user_trip_plans`: Get the trip plans for the authenticated user.
*   `get_trip_plan_places`: Get places for a specific trip plan (requires `tripPlanId`).

## Authentication

Authentication is handled via the `WANDERLOG_COOKIE` environment variable. You need to provide the authentication cookie from your Wanderlog session.

Example:

```bash
WANDERLOG_COOKIE="ajs_anonymous_id=%22...%22; connect.sid=s%3A..."
```

## Setup

1.  Install dependencies: `npm install`
2.  Set the `WANDERLOG_COOKIE` environment variable.
3.  Run the server: `npx tsx index.ts`
