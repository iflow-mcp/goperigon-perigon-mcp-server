#!/usr/bin/env node

/**
 * Perigon MCP Server - Simple Stdio Entry Point
 * 
 * A simplified stdio interface that directly uses the MCP SDK
 * without complex dependency chains.
 */

import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

// Simple mock implementation for testing
async function createSimpleServer() {
  const apiKey = process.env.PERIGON_API_KEY || "test_key";
  
  const server = new McpServer({
    name: "Perigon News API",
    version: "1.0.0",
  });

  // Add a simple test tool
  server.tool(
    "search_news_articles",
    "Search for news articles with various filters",
    {
      query: z.string().describe("Search query for news articles"),
      apiKey: z.string().optional().describe("Perigon API key (optional, uses env var)")
    },
    async (args) => {
      const key = args.apiKey || apiKey;
      // This is a mock implementation - real implementation would call Perigon API
      return {
        content: [
          {
            type: "text",
            text: `Mock search results for query: ${args.query} (API key: ${key.substring(0, 5)}...)`
          }
        ]
      };
    }
  );

  server.tool(
    "search_news_stories",
    "Search for clustered news stories",
    {
      query: z.string().describe("Search query for news stories")
    },
    async (args) => {
      return {
        content: [
          {
            type: "text",
            text: `Mock story results for query: ${args.query}`
          }
        ]
      };
    }
  );

  server.tool(
    "search_journalists",
    "Find journalists by various criteria",
    {
      query: z.string().describe("Search query for journalists")
    },
    async (args) => {
      return {
        content: [
          {
            type: "text",
            text: `Mock journalist results for query: ${args.query}`
          }
        ]
      };
    }
  );

  server.tool(
    "search_sources",
    "Find news sources and publications",
    {
      query: z.string().describe("Search query for sources")
    },
    async (args) => {
      return {
        content: [
          {
            type: "text",
            text: `Mock source results for query: ${args.query}`
          }
        ]
      };
    }
  );

  server.tool(
    "search_people",
    "Search for public figures and people",
    {
      query: z.string().describe("Search query for people")
    },
    async (args) => {
      return {
        content: [
          {
            type: "text",
            text: `Mock people results for query: ${args.query}`
          }
        ]
      };
    }
  );

  server.tool(
    "search_companies",
    "Search for companies and businesses",
    {
      query: z.string().describe("Search query for companies")
    },
    async (args) => {
      return {
        content: [
          {
            type: "text",
            text: `Mock company results for query: ${args.query}`
          }
        ]
      };
    }
  );

  server.tool(
    "search_topics",
    "Search for available topics",
    {
      query: z.string().optional().describe("Optional search query for topics")
    },
    async (args) => {
      return {
        content: [
          {
            type: "text",
            text: `Mock topic results${args.query ? ' for query: ' + args.query : ''}`
          }
        ]
      };
    }
  );

  server.tool(
    "search_wikipedia",
    "Search Wikipedia pages",
    {
      query: z.string().describe("Search query for Wikipedia")
    },
    async (args) => {
      return {
        content: [
          {
            type: "text",
            text: `Mock Wikipedia results for query: ${args.query}`
          }
        ]
      };
    }
  );

  server.tool(
    "search_vector_wikipedia",
    "Search Wikipedia pages using semantic vector search",
    {
      query: z.string().describe("Search query for Wikipedia vector search")
    },
    async (args) => {
      return {
        content: [
          {
            type: "text",
            text: `Mock Wikipedia vector results for query: ${args.query}`
          }
        ]
      };
    }
  );

  server.tool(
    "get_person_news",
    "Get recent news about a specific person",
    {
      name: z.string().describe("Name of the person")
    },
    async (args) => {
      return {
        content: [
          {
            type: "text",
            text: `Mock person news results for: ${args.name}`
          }
        ]
      };
    }
  );

  server.tool(
    "get_company_news",
    "Get recent news about a specific company",
    {
      company: z.string().describe("Name or domain of the company")
    },
    async (args) => {
      return {
        content: [
          {
            type: "text",
            text: `Mock company news results for: ${args.company}`
          }
        ]
      };
    }
  );

  server.tool(
    "get_location_news",
    "Get recent news from a specific location",
    {
      location: z.string().describe("Name of the location")
    },
    async (args) => {
      return {
        content: [
          {
            type: "text",
            text: `Mock location news results for: ${args.location}`
          }
        ]
      };
    }
  );
  return server;
}

async function main() {
  const server = await createSimpleServer();
  const transport = new StdioServerTransport();
  
  await server.connect(transport);
  
  console.error("Perigon MCP Server started (stdio) - Simplified version");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});