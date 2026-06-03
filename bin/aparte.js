#!/usr/bin/env node
const { generate } = require("../src/commands/generate.mjs");
const { getActivity } = require("aparte-core");
const { createSchemes } = require("../src/commands/schemes.mjs");
const { reargv } = require("reargv");
const { validateNodeProject } = require("../src/validation.mjs");
const { cache } = require("../src/commands/cache.mjs");
const argvs = reargv();
const { options } = argvs;
const fs = require("node:fs")
const path = require("node:path");
const { title } = require("node:process");

validateNodeProject(options, process.cwd());

const activity = getActivity(argvs);

const asciiLogo = fs.readFileSync(path.join(__dirname,"..","title.txt"),{
	encoding:"utf-8"
}).trim()

console.log(asciiLogo);

switch (activity.on) {
	case "schemes":
		if (options.c) {
			createSchemes(__dirname, activity.data);
		}
		break;
	case "gen":
		generate(__dirname);
		break;
	case "cache":
		cache(__dirname, options);
		break;
	default:
		console.log("unsupported action");
		break;
}