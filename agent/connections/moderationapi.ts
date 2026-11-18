import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://api.moderationapi.com",
  description: "Detect content risks and manage moderation reviews and actions.",
  auth: connect("moderationapi/assistant-agent-moderationapi"),
});
