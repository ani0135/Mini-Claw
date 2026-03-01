import fs from "fs";
import path from "path";

export async function loadSkills() {
  const skills = {};
  const files = fs.readdirSync("./skills");

  for (const file of files) {
    if (file.endsWith(".js")) {
      const skillName = file.replace(".js", "");
      const module = await import(`../skills/${file}`);
      skills[skillName] = module;
    }
  }

  return skills;
}