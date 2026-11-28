export default function (date1: Date, date2: Date) {
  // Ensure start is the earlier date and end is the later date
  const [start, end] = date1 < date2 ? [date1, date2] : [date2, date1];

  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();

  // If the end day is earlier in the month than the start day, a full month hasn't passed
  if (end.getDate() < start.getDate()) {
    months--;
  }

  // Adjust if months became negative
  if (months < 0) {
    years--;
    months += 12;
  }

  return { years, months };
}