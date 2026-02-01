export function parseTime(time) {
	const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(time);
	if (!match) return [null, null];
	return [Number(match[1]), Number(match[2])];
}

export function formatTime(h, m) {
	return `${pad(h)}:${pad(m)}`;
}

export function validateTimeInput(input) {
	// 24-hour format: HH:MM
	const time24HrRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;
	if (time24HrRegex.test(input)) {
		return { valid: true, format: "24hr", time: input };
	}

	// 12-hour format: HH:MM AM/PM or H:MM AM/PM
	const time12HrRegex = /^(0?[1-9]|1[0-2]):([0-5]\d)\s?(AM|PM|am|pm)$/;
	if (time12HrRegex.test(input)) {
		return { valid: true, format: "12hr", time: input };
	}

	return { valid: false, format: null, time: null };
}

export function convert12To24(time12hr) {
	const regex = /^(0?[1-9]|1[0-2]):([0-5]\d)\s?(AM|PM|am|pm)$/;
	const match = regex.exec(time12hr);

	if (!match) return null;

	let [, hours, minutes, period] = match;
	hours = Number(hours);
	minutes = match[2];

	period = period.toUpperCase();

	if (period === "AM") {
		if (hours === 12) hours = 0;
	} else if (period === "PM") {
		if (hours !== 12) hours += 12;
	}

	return `${pad(hours)}:${minutes}`;
}

function formatDays(days) {
	const map = {
		SUNDAY: "Sunday",
		MONDAY: "Monday",
		TUESDAY: "Tuesday",
		WEDNESDAY: "Wednesday",
		THURSDAY: "Thursday",
		FRIDAY: "Friday",
		SATURDAY: "Saturday",
	};

	if (days.length === 1) return map[days[0]];

	const everyDayButLast = days.slice(0, days.length - 1);

	return (
		everyDayButLast.map((d) => map[d]).join(", ") +
		" and " +
		map[days[days.length - 1]]
	);
}

export function ordinal(n) {
	if (n > 3 && n < 21) return `${n}th`;
	switch (n % 10) {
		case 1:
			return `${n}st`;
		case 2:
			return `${n}nd`;
		case 3:
			return `${n}rd`;
		default:
			return `${n}th`;
	}
}

function pad(n) {
	return n.toString().padStart(2, "0");
}

function buildMonthly(hours, minutes, dayOfMonth) {
	if (typeof dayOfMonth !== "number" || dayOfMonth < 1 || dayOfMonth > 31)
		return {};

	return {
		cron: `0 ${minutes} ${hours} ${dayOfMonth} * *`,
		description: `Runs every month on the ${ordinal(dayOfMonth)} at ${formatTime(hours, minutes)}`,
	};
}

function buildWeekly(hours, minutes, daysOfWeek) {
	if (!Array.isArray(daysOfWeek) || daysOfWeek.length === 0) return {};

	const validDays = daysOfWeek.filter((d) =>
		[
			"SUNDAY",
			"MONDAY",
			"TUESDAY",
			"WEDNESDAY",
			"THURSDAY",
			"FRIDAY",
			"SATURDAY",
		].includes(d),
	);
	if (validDays.length === 0) return {};

	return {
		cron: `0 ${minutes} ${hours} * * ${validDays.join(",")}`,
		description: `Runs every week on ${formatDays(validDays)} at ${formatTime(hours, minutes)}`,
	};
}

function buildDaily(hours, minutes) {
	return {
		cron: `0 ${minutes} ${hours} * * *`,
		description: `Runs every day at ${formatTime(hours, minutes)}`,
	};
}

export default function generateRecurrencePattern(input) {
	if (!input || typeof input !== "object") return {};

	const { pattern, time, daysOfWeek, dayOfMonth } = input;
	if (!pattern || !time) return {};

	const [hours, minutes] = parseTime(time);
	if (hours === null || minutes === null) return {};

	switch (pattern) {
		case "DAILY":
			return buildDaily(hours, minutes);

		case "WEEKLY":
			return buildWeekly(hours, minutes, daysOfWeek);

		case "MONTHLY":
			return buildMonthly(hours, minutes, dayOfMonth);

		default:
			return {};
	}
}
