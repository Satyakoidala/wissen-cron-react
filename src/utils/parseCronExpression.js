const MONTHS = [
	"JAN",
	"FEB",
	"MAR",
	"APR",
	"MAY",
	"JUN",
	"JUL",
	"AUG",
	"SEP",
	"OCT",
	"NOV",
	"DEC",
];
const DAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

const FIELD_RULES = [
	{ key: "seconds", min: 0, max: 59 },
	{ key: "minutes", min: 0, max: 59 },
	{ key: "hours", min: 0, max: 23 },
	{ key: "dayOfMonth", min: 1, max: 31 },
	{ key: "month", min: 1, max: 12, aliases: MONTHS },
	{ key: "dayOfWeek", min: 0, max: 6, aliases: DAYS },
];

function isValidValue(value, rule) {
	if (isNumeric(value)) {
		const num = Number(value);
		return num >= rule.min && num <= rule.max;
	}

	if (rule.aliases) {
		return rule.aliases.includes(value.toUpperCase());
	}

	return false;
}

function resolveValue(value, rule) {
	if (isNumeric(value)) return Number(value);
	return rule.aliases.indexOf(value.toUpperCase());
}

function isNumeric(val) {
	return /^[0-9]+$/.test(val);
}

function isValidNumber(val, min, max) {
	if (!isNumeric(val)) return false;
	const num = Number(val);
	return num >= min && num <= max;
}

function validateField(field, rule) {
	return field.split(",").every((segment) => validateSegment(segment, rule));
}

function validateSegment(segment, rule) {
	const [base, step] = segment.split("/");

	// step validation
	if (step && !isValidNumber(step, 1, rule.max)) return false;

	// wildcard
	if (base === "*") return true;

	// range
	if (base.includes("-")) {
		const [start, end] = base.split("-");
		if (!isValidValue(start, rule) || !isValidValue(end, rule))
			return false;
		return resolveValue(start, rule) <= resolveValue(end, rule);
	}

	// single value
	return isValidValue(base, rule);
}

export default function parseCronExpression(input) {
	if (!input || typeof input !== "string") return {};

	const parts = input.trim().split(/\s+/);
	if (parts.length !== 6) return {};

	const result = {};

	for (let i = 0; i < 6; i++) {
		const field = parts[i];
		const rule = FIELD_RULES[i];

		if (!validateField(field, rule)) {
			return {};
		}

		result[rule.key] = field;
	}

	return result;
}
