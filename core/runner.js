import fs from "fs";
import { loadSkills } from "./loader.js";
import { withRetry } from "./retry.js";
import { log } from "./logger.js";

export async function runWorkflow(name) {
  log(`Running workflow: ${name}`);

  const workflow = JSON.parse(
    fs.readFileSync(`./workflows/${name}.json`)
  );

  const skills = await loadSkills();
  let context = {};

  for (const step of workflow.steps) {
    const skill = skills[step.skill];

    if (!skill) throw new Error(`Skill ${step.skill} not found`);

    log(`Executing ${step.skill}`);

    const result = await withRetry(() =>
      skill.run({ ...step.input, ...context })
    );

    context[step.output] = result;
  }

  log(`Workflow ${name} completed`);
}