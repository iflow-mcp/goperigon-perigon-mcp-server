#!/usr/bin/env node

/**
 * Perigon MCP Server - Stdio Entry Point
 * 
 * This file provides a stdio interface for the Perigon MCP server,
 * allowing it to be used as a local MCP server via npx.
 */

import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { Perigon } from "../worker/lib/perigon.js";
import { TOOL_DEFINITIONS } from "../worker/mcp/tools/index.js";

async function main() {
  // Get API key from environment
  const apiKey = process.env.PERIGON_API_KEY;
  
  if (!apiKey) {
    console.error("Error: PERIGON_API_KEY environment variable is required");
    process.exit(1);
  }

  // Create MCP server
  const server = new McpServer({
    name: "Perigon News API",
    version: "1.0.0",
  });

  // Create Perigon client
  const perigon = new Perigon(apiKey);

  // Add all tools to the server
  for (const [toolName, toolDef] of Object.entries(TOOL_DEFINITIONS)) {
    server.tool(
      toolDef.name,
      toolDef.description,
      toolDef.parameters.shape,
      toolDef.createHandler(perigon)
    );
  }

  // Create stdio transport
  const transport = new StdioServerTransport();

  // Connect server to transport
  await server.connect(transport);

  console.error("Perigon MCP Server started (stdio)");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});