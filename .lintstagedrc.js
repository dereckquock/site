const path = require('path');

const buildEslintCommand = (filenames) =>
	`eslint --fix ${filenames
		.map((f) => path.relative(process.cwd(), f))
		.join(' ')}`;

module.exports = {
	'*.{js,jsx,ts,tsx}': [buildEslintCommand, () => 'tsc --noEmit'],
	'*.{md,mdx}': buildEslintCommand,
	'**/*': 'prettier --ignore-unknown --write',
};
