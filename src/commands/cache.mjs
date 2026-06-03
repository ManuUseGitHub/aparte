import fs from "node:fs";
import path from "node:path";
import kleur from "kleur";
import { execSync } from "node:child_process";
import { askConfig, shouldLog, isSameVer } from "aparte-core";
import { colorUnzipOutput } from "../miscs.mjs";
import { reargv } from "reargv";
import {
	runCompose,
	runPrebuild,
	runRemoveVersion,
	runUnzip,
} from "../nodeScripts.mjs";
import { validateNodeProject } from "../validation.mjs";
const { options } = reargv();

const projectRoot = process.cwd();

export const cache = async (__dirname, options) => {
	shouldLog(options, kleur.red("Running aparte"));

	if (options.i) {
		const sameVersion = isSameVer(projectRoot);
		shouldLog(options, kleur.red("Pulling the version") + ":");
		shouldLog(
			options,
			kleur.red("> "),
			sameVersion
				? kleur.blue("Same version")
				: kleur.yellow("Different version"),
		);

		if (sameVersion) {
			runRemoveVersion(__dirname, projectRoot);
		} else {
			runRemoveVersion(__dirname, projectRoot);
			console.log("done ...");
		}
	}
};
