const fmtSpecialMinutes = {
  15: "quarter",
  30: "half",
};

const fmtNumbers = {
  1: "one",
  2: "two",
  3: "three",
  4: "four",
  5: "five",
  6: "six",
  7: "seven",
  8: "eight",
  9: "nine",
  10: "ten",
  11: "eleven",
  12: "twelve",
  13: "thirteen",
  14: "fourteen",
  15: "fifteen",
  16: "sixteen",
  17: "seventeen",
  18: "eighteen",
  19: "nineteen",
  20: "twenty",
};

// expecting time to be a string in the format like '8:15' or '12:30'
function convertTimeToWords(time) {
  if (time === "0:00") {
    return "midnight";
  }

  if (time === "12:00") {
    return "midday";
  }

  const [hoursStr, minutesStr] = time.split(":");

  const hours = parseInt(hoursStr);
  const minutes = parseInt(minutesStr);

  if ((hours !== 0 || hours !== 12) && minutes === 0) {
    return `${fmtNumbers[hours]} o'clock`;
  }

  let isSpecialMinutes = minutes === 15 || minutes === 30;

  if (minutes > 0 && isSpecialMinutes) {
    return `${fmtSpecialMinutes[minutes]} past ${fmtNumbers[hours]}`;
  }

  if (minutes < 30) {
    return `${fmtNumbers[minutes]} past ${fmtNumbers[hours]}`;
  }

  const minutesLeft = 60 - minutes;
  const nextHours = hours + 1;
  isSpecialMinutes = parseInt(minutesLeft) === 15;

  if (isSpecialMinutes) {
    return `${fmtSpecialMinutes[15]} to ${fmtNumbers[nextHours]}`;
  }

  const minutesParts = `${minutesLeft}`.split("");

  if (minutesParts.length > 1) {
    return [
      fmtNumbers[parseInt(minutesParts[0]) * 10],
      fmtNumbers[parseInt(minutesParts[1])] || "",
      `to ${fmtNumbers[nextHours]}`,
    ]
      .filter((it) => !!it)
      .join(" ");
  }

  return `${fmtNumbers[minutesLeft]} to ${fmtNumbers[nextHours]}`;
}

module.exports = { convertTimeToWords };
