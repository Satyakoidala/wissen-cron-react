import React, { useState, useMemo } from "react";
import parseCronExpression from "../utils/parseCronExpression";

/*

Create Cron Expression Parsing Module that has the following functionalities.

1. Renders cron expression input field

2. Parses and displays individual cron fields accurately

Example:
Input: '0 15 12 1 JAN MON'
Output:
Seconds: 0 (active)
Minutes: 15 (active)
Hours: 12 (active)
Days: 1 (active)
Month: JAN (active)
Day of Week: MON (active)

3. Handles default values appropriately when * is used

Example:
Input: '* * * * * *'
Output:
Seconds: *
Minutes: *
Hours: *
Days: *
Month: *
Day of Week: *

4. Resets all fields gracefully when an invalid cron expression is detected (e.g., incorrect number of parts)

Example:
Input: '0 15 12 1 JAN'
Output:
Seconds: *
Minutes: *
Hours: *
Days: *
Month: *
Day of Week: *

5. Trims extra spaces and still parses the expression correctly

Example:
Input: '    0    15   12    1    JAN    MON   '
Output:
Seconds: 0 (active)
Minutes: 15 (active)
Hours: 12 (active)
Days: 1 (active)
Month: JAN (active)
Day of Week: MON (active)

NOTE: You are free to implement the task in any other way as well but shouldn't be hardcoded.

*/

const INPUT_VALUES = [
	{
		label: "Seconds:",
		keyName: "seconds",
	},
	{
		label: "Minutes:",
		keyName: "minutes",
	},
	{
		label: "Hours:",
		keyName: "hours",
	},
	{
		label: "Days:",
		keyName: "dayOfMonth",
	},
	{
		label: "Month:",
		keyName: "month",
	},
	{
		label: "Day of Week:",
		keyName: "dayOfWeek",
	},
];

const CronExpressionEvaluator = () => {
	const [input, setInput] = useState("");

	const cronInput = useMemo(() => {
		return parseCronExpression(input);
	}, [input]);

	const handleInputChange = (e) => {
		const input = e.target.value;

		setInput(input);
	};

	return (
		<div className="cron-evaluator">
			<div className="cron-inputs">
				<label htmlFor="cronInput">Cron Expression</label>
				<input
					type="text"
					id="cronInput"
					value={input}
					onChange={handleInputChange}
					placeholder="e.g., 0 */5 * * * *"
				/>
			</div>

			<div className="cron-fields-preview">
				<h4>Parsed Fields</h4>

				{INPUT_VALUES.map((field) => {
					const value = cronInput[field.keyName]
						? `${cronInput[field.keyName]} (active)`
						: "*";
					return (
						<div key={field.keyName} className="cron-field">
							<strong>{field.label}</strong> {value}
						</div>
					);
				})}
			</div>
		</div>
	);
};

export default CronExpressionEvaluator;
