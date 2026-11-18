import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://ai.todoist.net/mcp",
  description: "Create, complete, and organize tasks.",
  auth: connect({ connector: "ai.todoist.net/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
