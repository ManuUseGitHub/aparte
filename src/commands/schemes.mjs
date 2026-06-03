import fs from "node:fs";
import path from "node:path";
import kleur from "kleur";
import { execSync } from "node:child_process";
import { askConfig, shouldLog, isSameVer } from "aparte-core";
import { colorUnzipOutput } from "../miscs.mjs";
import { reargv } from "reargv";
import { runCompose, runPrebuild } from "../nodeScripts.mjs";
const { options } = reargv();

const projectRoot = process.cwd();

export const createSchemes = async (__dirname, schemes) => {
	shouldLog(options, kleur.red("Running aparte"));

	const d = runPrebuild(__dirname, projectRoot);

	if (schemes.length) {
		shouldLog(options, kleur.blue("- - CREATING SCHEMES - -"));
		schemes.forEach((name) => {
			if (!fs.existsSync(path.join(projectRoot, ".aparte", name + ".yml"))) {
				fs.copyFileSync(
					"./new.yml",
					path.join(projectRoot, ".aparte", name + ".yml"),
				);
				shouldLog(options, kleur.green("+ ") + name);
			} else {
				shouldLog(options, kleur.red("Skipping existing scheme") + ": " + name);
			}
		});
		shouldLog(options, kleur.blue("- - END - -"));

		runCompose(__dirname, projectRoot, d);
	} else {
		shouldLog(
			options,
			kleur.yellow("(!) "),
			"Provide a list of schemes ... none was found",
		);
	}
};
