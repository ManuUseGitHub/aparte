import fs from "node:fs";
import path from "node:path";
import kleur from "kleur";
import { execSync } from "node:child_process";
import { askConfig, shouldLog, isSameVer } from "aparte-core";
import { colorUnzipOutput } from "../miscs.mjs";
import { reargv } from "reargv";
import { runCompose, runPrebuild, runUnzip } from "../nodeScripts.mjs";
const { options } = reargv();

const projectRoot = process.cwd();

export const generate = async (__dirname) => {
	shouldLog(options, kleur.red("Running aparte"));

	if (!fs.existsSync(path.join(projectRoot, ".aparte"))) {
		shouldLog(options, kleur.red("Missing .aparte directory"));
		shouldLog(options, kleur.red("> "), "Creating it");
		fs.mkdirSync(path.join(projectRoot, ".aparte"));
	}

	if (!fs.existsSync(path.join(projectRoot, ".aparte", ".json"))) {
		shouldLog(options, kleur.red("Missing configuration file"));
		shouldLog(options, kleur.red("> "), "Creating it");
		await askConfig(options, projectRoot);
	}

	const sameVersion = isSameVer(projectRoot);
	shouldLog(options, kleur.red("Pulling the version") + ":");
	shouldLog(
		options,
		kleur.red("> "),
		sameVersion
			? kleur.blue("Same version ... nothing to do")
			: kleur.blue("Different version"),
	);

	const d = runPrebuild(__dirname,projectRoot);

	shouldLog(
		options,
		kleur.red("> "),
		kleur.cyan("Config in") + ":",
		path.join("ROOT", ".aparte/.json"),
	);

	if (!sameVersion) {
		shouldLog(options, kleur.green("\nGenerated dir") + ":", d);
		if (
			!fs.existsSync(path.join(projectRoot, d, "aparte.builder.ts")) ||
			!fs.existsSync(path.join(projectRoot, d, "aparte.decorators.ts"))
		) {
			shouldLog(options, kleur.red("Missing aparte core files"));
			shouldLog(options, kleur.red("> "), "Inflating them");

            // unzip into the generated directory
			colorUnzipOutput(runUnzip(__dirname,projectRoot,d));
		}

		runCompose(__dirname, projectRoot, d);
	} else {
		console.log(
			JSON.parse(
				fs.readFileSync(path.join(projectRoot, d, "aparte.registry.json"), {
					encoding: "utf8",
				}),
			),
		);
	}
};
