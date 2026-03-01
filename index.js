import { runWorkflow } from "./core/runner.js";
import cron from "node-cron";

const workflowName = process.argv[2];

if (workflowName) {
  runWorkflow(workflowName);
} else {
  console.log("Usage: node index.js <workflow-name>");
}

// Example cron schedule
cron.schedule("0 8 * * *", () => {
  runWorkflow("daily-summary");
});