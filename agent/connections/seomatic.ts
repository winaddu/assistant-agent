import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://app.seomatic.ai/api/mcp",
  description: "Audit sites, research keywords and backlinks, track AI visibility, and fix SEO issues.",
  auth: connect({ connector: "app.seomatic.ai/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
