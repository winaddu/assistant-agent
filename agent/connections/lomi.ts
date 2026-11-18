import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://mcp.lomi.africa",
  description: "Accept payments and send payouts in francophone West Africa.",
  auth: connect({ connector: "mcp.lomi.africa/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
