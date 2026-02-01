import React, { useState } from "react";
import generateRecurrencePattern, {
	validateTimeInput,
	convert12To24,
} from "../utils/generateRecurrencePattern";

/*

Create Recurrence Pattern Description Module that has the following functionalities

1 .Renders recurrence pattern select field

2 .Shows daily pattern description with the selected time

Example:
Input:
Pattern: Daily
Time: 10:30 AM
Output: Runs every day at 10:30.

3. Displays weekly pattern description with selected days and time

Example:
Input:
Pattern: Weekly
Days Selected: Monday, Friday
Time: 08:30 AM
Output: Runs every week on Monday, Friday at 08:30.

4. Falls back to a generic weekly description when no days are selected

Example:
Input:
Pattern: Weekly
Days Selected: 'None'
Time: 06:30 PM
Output: Runs every week at 18:30.

5. Shows monthly pattern description with selected date and time

Example:
Input:
Pattern: Monthly
Date Selected: 15
Time: 09:00 AM
Output: Runs every month on the 15th day at 09:00.

6. Handles ordinal suffixes correctly (e.g., 1st, 2nd, 3rd, 11th, etc.)

NOTE: You are free to implement the task in any other way as well but shouldn't be hardcoded.

*/

const RecurrencePatternGenerator = () => {
	const [patternType, setPatternType] = useState("daily");
	const [time, setTime] = useState("");
	const [timeInput, setTimeInput] = useState("10:30");

	const [selectedDays, setSelectedDays] = useState([]);
	const [selectedDate, setSelectedDate] = useState(1);

	const DAYS = [
		"Sunday",
		"Monday",
		"Tuesday",
		"Wednesday",
		"Thursday",
		"Friday",
		"Saturday",
	];

	const DAYS_SORT_ORDER = {
		Sunday: 0,
		Monday: 1,
		Tuesday: 2,
		Wednesday: 3,
		Thursday: 4,
		Friday: 5,
		Saturday: 6,
	};

	const handlePatternChange = (e) => {
		setPatternType(e.target.value);
		setTime("10:30");
		setTimeInput("10:30");
		setSelectedDate(1);
		setSelectedDays([]);
	};

	const handleTimeChange = (e) => {
		const inputTime = e.target.value;

		const {
			valid,
			format,
			time: validatedTime,
		} = validateTimeInput(inputTime.trim());

		if (valid) {
			const formattedTime =
				format === "12hr"
					? convert12To24(validatedTime)
					: validatedTime;

			setTime(formattedTime);
		} else {
			setTime("");
		}

		setTimeInput(inputTime);
	};

	const handleDayChange = (e) => {
		const day = e.target.value;
		if (e.target.checked) {
			setSelectedDays((prev) => [...prev, day]);
		} else {
			setSelectedDays((prev) => prev.filter((d) => d !== day));
		}
	};

	const handleDateChange = (e) => {
		const v = parseInt(e.target.value, 10);
		if (!Number.isNaN(v)) setSelectedDate(Math.min(Math.max(v, 1), 31));
		else setSelectedDate("");
	};

	const generateDescription = () => {
		const pattern = generateRecurrencePattern({
			pattern: patternType.toLocaleUpperCase(),
			time,
			daysOfWeek: [...selectedDays]
				.sort((a, b) => DAYS_SORT_ORDER[a] - DAYS_SORT_ORDER[b])
				.map((x) => x.toLocaleUpperCase()),
			dayOfMonth: selectedDate,
		});

		return pattern.description;
	};

	const getOrdinalSuffix = (day) => {
		if (day > 3 && day < 21) return "th";
		switch (day % 10) {
			case 1:
				return "st";
			case 2:
				return "nd";
			case 3:
				return "rd";
			default:
				return "th";
		}
	};

	return (
		<div className="recurrence-form">
			<div className="form-group">
				<label htmlFor="pattern">Recurrence Pattern</label>
				<select
					id="pattern"
					value={patternType}
					onChange={handlePatternChange}
				>
					<option value="daily">Daily</option>
					<option value="weekly">Weekly</option>
					<option value="monthly">Monthly</option>
				</select>
			</div>

			<div className="form-group">
				<label htmlFor="time">Time</label>
				<input
					type="text"
					id="time"
					className="time-input"
					placeholder="Enter time in HH:MM or HH:MM [AM/PM]"
					value={timeInput}
					onChange={handleTimeChange}
				/>
			</div>

			{patternType === "weekly" && (
				<div className="form-group">
					<label>Days</label>
					<div className="days-checkboxes">
						{DAYS.map((day) => (
							<label
								className="day-checkbox"
								key={day}
								style={{
									display: "inline-block",
									marginInlineEnd: "8px",
								}}
							>
								<input
									type="checkbox"
									value={day}
									checked={selectedDays.includes(day)}
									onChange={handleDayChange}
								/>{" "}
								{day}
							</label>
						))}
					</div>
				</div>
			)}

			{patternType === "monthly" && (
				<div className="form-group">
					<label htmlFor="date">Date</label>
					<input
						type="number"
						id="date"
						min="1"
						max="31"
						value={selectedDate}
						onChange={handleDateChange}
						className="date-input"
					/>

					{/* <p className="example">
						Example: Runs every month on the {selectedDate}
						{getOrdinalSuffix(selectedDate)} day.
					</p> */}
				</div>
			)}

			<div className="description">
				<h3>Generated Description:</h3>
				<p>{generateDescription()}</p>
			</div>
		</div>
	);
};

export default RecurrencePatternGenerator;
