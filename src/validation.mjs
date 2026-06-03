import kleur from "kleur";
import path from "node:path";
import fs from "node:fs";
import { shouldLog } from "aparte-core";

export const validateNodeProject = (options,projectRoot) => {
	if (!fs.existsSync(path.join(projectRoot, "package.json"))) {
		shouldLog(
			options,
			kleur.red("/!\\ Missing package.json") +
				":\n" +
				"An aparté message can only live in a node project",
		);
		shouldLog(options, kleur.red("> "), "QUITTING");
		process.exit(1);
	}
};