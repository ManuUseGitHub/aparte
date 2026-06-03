import kleur from "kleur";
export const colorUnzipOutput = (output) => {
	const lines = output.split("\n");

	for (const line of lines) {
		const m = /^(?<indent>\s*)(?<intro>\w+):\s*(?:(?<value>.+\.\w+)|.+)/.exec(
			line,
		);
		if (m) {
			console.log(
				`${m.groups["indent"]}${kleur.blue(m.groups["intro"])}: ${kleur.yellow(m.groups["value"])}`,
			);
		}
	}
};
