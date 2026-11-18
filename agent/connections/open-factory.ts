import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://open-factory.com/api/v1",
  description: "Get lead times, prices, and tariffs for factory and datacenter equipment.",
  auth: connect("open-factory/assistant-agent-open-factory"),
});
