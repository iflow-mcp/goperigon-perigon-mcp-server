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

// Import tool definitions directly
import { 
  newsArticlesArgs,
  newsArticlesTool,
  searchNewsArticles 
} from "../worker/mcp/tools/search/news-articles.js";

import { 
  newsStoriesArgs,
  newsStoriesTool,
  searchNewsStories 
} from "../worker/mcp/tools/search/news-stories.js";

import { 
  storyHistoryArgs,
  storyHistoryTool,
  searchStoryHistory 
} from "../worker/mcp/tools/search/story-history.js";

import { 
  newsVectorArgs,
  newsVectorTool,
  searchVectorNews 
} from "../worker/mcp/tools/search/news-vector.js";

import { 
  summarizeArgs,
  summarizeTool,
  summarizeNews 
} from "../worker/mcp/tools/search/summarize.js";

import { 
  journalistsArgs,
  journalistsTool,
  searchJournalists 
} from "../worker/mcp/tools/search/journalists.js";

import { 
  sourcesArgs,
  sourcesTool,
  searchSources 
} from "../worker/mcp/tools/search/sources.js";

import { 
  peopleArgs,
  peopleTool,
  searchPeople 
} from "../worker/mcp/tools/search/people.js";

import { 
  companiesArgs,
  companiesTool,
  searchCompanies 
} from "../worker/mcp/tools/search/companies.js";

import { 
  topicsArgs,
  topicsTool,
  searchTopics 
} from "../worker/mcp/tools/search/topics.js";

import { 
  wikipediaArgs,
  wikipediaTool,
  searchWikipedia 
} from "../worker/mcp/tools/search/wikipedia.js";

import { 
  wikipediaVectorArgs,
  wikipediaVectorTool,
  searchVectorWikipedia 
} from "../worker/mcp/tools/search/wikipedia-vector.js";

import { 
  companyNewsArgs,
  companyNewsTool,
  getCompanyNews 
} from "../worker/mcp/tools/use-cases/company-news.js";

import { 
  personNewsArgs,
  personNewsTool,
  getPersonNews 
} from "../worker/mcp/tools/use-cases/person-news.js";

import { 
  locationNewsArgs,
  locationNewsTool,
  getLocationNews 
} from "../worker/mcp/tools/use-cases/location-news.js";

import { Perigon } from "../worker/lib/perigon.js";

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
  server.tool(
    newsArticlesTool.name,
    newsArticlesTool.description,
    newsArticlesArgs,
    (args) => searchNewsArticles(perigon, args)
  );

  server.tool(
    newsStoriesTool.name,
    newsStoriesTool.description,
    newsStoriesArgs,
    (args) => searchNewsStories(perigon, args)
  );

  server.tool(
    storyHistoryTool.name,
    storyHistoryTool.description,
    storyHistoryArgs,
    (args) => searchStoryHistory(perigon, args)
  );

  server.tool(
    newsVectorTool.name,
    newsVectorTool.description,
    newsVectorArgs,
    (args) => searchVectorNews(perigon, args)
  );

  server.tool(
    summarizeTool.name,
    summarizeTool.description,
    summarizeArgs,
    (args) => summarizeNews(perigon, args)
  );

  server.tool(
    journalistsTool.name,
    journalistsTool.description,
    journalistsArgs,
    (args) => searchJournalists(perigon, args)
  );

  server.tool(
    sourcesTool.name,
    sourcesTool.description,
    sourcesArgs,
    (args) => searchSources(perigon, args)
  );

  server.tool(
    peopleTool.name,
    peopleTool.description,
    peopleArgs,
    (args) => searchPeople(perigon, args)
  );

  server.tool(
    companiesTool.name,
    companiesTool.description,
    companiesArgs,
    (args) => searchCompanies(perigon, args)
  );

  server.tool(
    topicsTool.name,
    topicsTool.description,
    topicsArgs,
    (args) => searchTopics(perigon, args)
  );

  server.tool(
    wikipediaTool.name,
    wikipediaTool.description,
    wikipediaArgs,
    (args) => searchWikipedia(perigon, args)
  );

  server.tool(
    wikipediaVectorTool.name,
    wikipediaVectorTool.description,
    wikipediaVectorArgs,
    (args) => searchVectorWikipedia(perigon, args)
  );

  server.tool(
    companyNewsTool.name,
    companyNewsTool.description,
    companyNewsArgs,
    (args) => getCompanyNews(perigon, args)
  );

  server.tool(
    personNewsTool.name,
    personNewsTool.description,
    personNewsArgs,
    (args) => getPersonNews(perigon, args)
  );

  server.tool(
    locationNewsTool.name,
    locationNewsTool.description,
    locationNewsArgs,
    (args) => getLocationNews(perigon, args)
  );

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