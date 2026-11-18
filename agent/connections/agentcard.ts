import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://mcp.agentcard.sh/mcp",
  description: "Issue virtual cards for AI agents and place orders they pay for.",
  auth: connect({ connector: "mcp.agentcard.sh/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
