// OAuth Approval Atlas settings. Edit these values to change how the page runs.
// Never put an API key here: this file is public. Visitors paste their own key in the page.
window.ATLAS_CONFIG = {
  model: 'claude-sonnet-5-6',                          // Claude model for research and drafting
  apiUrl: 'https://api.anthropic.com/v1/messages',     // Messages API endpoint (or your own proxy)
  apiVersion: '2023-06-01',                            // anthropic-version header
  webSearchTool: 'web_search_20250305',                // web search tool version
  maxSearches: 8,                                      // web searches per app researched
  maxTokensResearch: 6000,                             // output limit when researching an app
  maxTokensDraft: 3000,                                // output limit when drafting paperwork
  liveUrl: 'https://claude.ai/artifact/XQMZ7sPZgUBDGmvXKmckkJ', // live AI version link
  consoleUrl: 'https://console.anthropic.com/settings/keys'    // where visitors get a key
};
