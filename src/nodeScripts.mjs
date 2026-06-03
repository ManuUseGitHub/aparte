import { execSync } from "node:child_process";
import path from "node:path";
import fs from "node:fs";

export const runUnzip = (__dirname, projectRoot, d) => {
	return execSync(`unzip -o template.zip -d ${path.join(projectRoot, d)}`, {
		cwd: __dirname + "/..",
		encoding: "utf8",
	}).trim();
};

export const runPrebuild = (__dirname, projectRoot) => {
	return execSync("node src/prebuild.js", {
		cwd: __dirname + "/..",
		input: projectRoot,
		encoding: "utf8",
	}).trim();
};

export const runRemoveVersion = (__dirname, projectRoot) => {
	const versionPath = path.join(projectRoot, ".aparte", "VERSION");
	if (fs.existsSync(versionPath)) {
		execSync("rm " + path.join(projectRoot, ".aparte", "VERSION"), {
			cwd: __dirname + "/..",
		});
	}
};

export const runCompose = (__dirname, projectRoot, d) => {
	execSync("node src/compose.js", {
		cwd: __dirname + "/..",
		input: JSON.stringify({
			configPath: projectRoot,
			outDir: path.join(projectRoot, d),
		}),
		stdio: ["pipe", "inherit", "inherit"],
	});
};
