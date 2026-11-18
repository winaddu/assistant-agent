import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://www.asteragents.com/mcp-server",
  description: "Call your organization's Aster agents, search knowledge bases, and query data stores.",
  auth: connect({ connector: "www.asteragents.com/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
