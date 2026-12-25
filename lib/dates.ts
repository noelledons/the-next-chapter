// Dates are kept as "YYYY-MM-DD" text, because a start date is a day on the
// calendar and not a moment in time. Everything here uses the local date parts
// (getFullYear, getMonth, getDate). toISOString() converts to UTC first, which
// can give yesterday or tomorrow depending on where the person is.

export const START_WINDOW_DAYS = 7;

export const toDateString = (date: Date): string => {
  const year = String(date.getFullYear()).padStart(4, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const toLocalDate = (dateString: string, daysLater = 0): Date => {
  const [year, month, day] = dateString.split("-").map(Number);
  // Date rolls over month and year ends for us: 32 January becomes 1 February.
  // Adding to the day, not adding 24 hours, keeps clock changes out of it.
  return new Date(year, month - 1, day + daysLater);
};

// Today and the next six days.
export const startWindow = (today: string): string[] => {
  return Array.from({ length: START_WINDOW_DAYS }, (_, daysLater) =>
    toDateString(toLocalDate(today, daysLater)),
  );
};

export const isInStartWindow = (date: string, today: string): boolean => {
  return startWindow(today).includes(date);
};

// The saved date if it can still be used, otherwise today.
export const resolveStartDate = (
  saved: string | null,
  today: string,
): string => {
  return saved !== null && isInStartWindow(saved, today) ? saved : today;
};

const format = (date: string, options: Intl.DateTimeFormatOptions): string => {
  return new Intl.DateTimeFormat("en-GB", options).format(toLocalDate(date));
};

// "Monday"
export const weekdayName = (date: string): string => {
  return format(date, { weekday: "long" });
};

// "4 Jan"
export const shortDate = (date: string): string => {
  return format(date, { day: "numeric", month: "short" });
};

// "Monday 4 January"
export const longDate = (date: string): string => {
  return `${weekdayName(date)} ${format(date, { day: "numeric", month: "long" })}`;
};
