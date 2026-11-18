import { defineAgent } from "eve";

export default defineAgent({
  "model": "callstack/apex",
  "reasoning": "medium",
  "compaction": {
    "threshold": 0.7
  }
});
