import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://app.webtwizz.com/mcp",
  description: "Build, change, and publish websites and web apps with AI.",
  auth: connect({ connector: "app.webtwizz.com/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
