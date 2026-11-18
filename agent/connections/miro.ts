import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://mcp.miro.com/",
  description: "Access and create content on Miro boards.",
  auth: connect({ connector: "mcp.miro.com/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
