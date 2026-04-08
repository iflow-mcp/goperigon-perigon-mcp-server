import { tool } from "ai";
import { TOOL_DEFINITIONS } from "./tools";
import { Perigon } from "../lib/perigon";
// Convert MCP CallToolResult to AI SDK tool result (string)
export function convertMCPResult(mcpResult) {
    if (mcpResult.content?.[0]?.type === "text") {
        return mcpResult.content[0].text;
    }
    return "No results";
}
export function createAISDKTools(apiKey) {
    const perigon = new Perigon(apiKey);
    const tools = {};
    for (const [toolName, definition] of Object.entries(TOOL_DEFINITIONS)) {
        tools[toolName] = tool({
            description: definition.description,
            parameters: definition.parameters,
            execute: async (params) => {
                const mcpTool = definition.createHandler(perigon);
                const result = await mcpTool(params);
                return convertMCPResult(result);
            },
        });
    }
    return tools;
}
