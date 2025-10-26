import { differenceInDays, format, isSameDay } from "date-fns";

export const formatDuration = (startDate: string | Date, endDate: string | Date) => {
  const start = typeof startDate === "string" ? new Date(startDate) : startDate;
  const end = typeof endDate === "string" ? new Date(endDate) : endDate;

  return `${isSameDay(start, end) ? 1 : differenceInDays(end, start)} ${
    differenceInDays(end, start) > 1 ? " days" : " day"
  }`;
};

export const formatDateRange = (startDate: string | Date, endDate: string | Date) => {
  const start = typeof startDate === "string" ? new Date(startDate) : startDate;
  const end = typeof endDate === "string" ? new Date(endDate) : endDate;

  return `${format(start, "dd/MM/yyyy")} - ${format(end, "dd/MM/yyyy")}`;
};
