const { readFileSync, readdirSync, writeFileSync } = require("fs");
const { join, parse } = require("path");
const { green } = require("kleur");

const { jsonToHash } = require("../../aparte-core/src/hash.mjs");
const {
	buildLeafRegistry,
	getNullOrEmptyLeafPathsWithVariants,
	addYamlConfigToTreeEvent,
	convertToRegistryType,
	writeEvents,
	writeBranches,
} = require("../../aparte-core/src/composition.mjs");

// Read stdin
const input = readFileSync(0, "utf8").trim();
const config = JSON.parse(input);

const CONFIG_DIR = config.configPath;
const OUT_DIR = config.outDir;
const branches = {};

try {
	const aparteCompositionPath = join(CONFIG_DIR, ".aparte");
	const eventTree = { ROOT: {} };

	addYamlConfigToTreeEvent(eventTree, join(__dirname), "../aparte.yml");

	readdirSync(aparteCompositionPath).forEach((f) => {
		addYamlConfigToTreeEvent(eventTree, aparteCompositionPath, f);
	});

	const doc = eventTree.ROOT;
	getNullOrEmptyLeafPathsWithVariants(doc, branches);
	const possibilities = buildLeafRegistry(doc);

	const output =
		writeBranches(Object.values(branches)) +
		writeEvents(Object.keys(possibilities));
	writeFileSync(join(OUT_DIR, "aparte.composites.ts"), output);

	writeFileSync(
		join(OUT_DIR, "aparte.registry.json"),
		JSON.stringify(possibilities),
	);
	writeFileSync(
		join(OUT_DIR, "aparte.registry.ts"),
		`${convertToRegistryType("EventRegistry", possibilities)}`,
	);

	const version = jsonToHash(possibilities);

	writeFileSync(join(CONFIG_DIR, ".aparte", "VERSION"), version);

	console.log(green("\nRegistry created") + ":" + `${version}`);
	console.log(possibilities);
} catch (e) {
	console.log(e);
}
