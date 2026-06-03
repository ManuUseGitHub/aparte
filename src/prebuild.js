const fs = require("fs");
const path = require("path");

// Read stdin
const projectRoot = fs.readFileSync(0, "utf8").trim();
const config = JSON.parse(
	fs.readFileSync(path.join(projectRoot, ".aparte/.json"), {
		encoding: "utf8",
	}),
);
const dir = config.dir;

if (!fs.existsSync(path.join(projectRoot, dir))) {
	fs.mkdirSync(path.join(projectRoot, dir), { recursive: true });
}

console.log(dir);