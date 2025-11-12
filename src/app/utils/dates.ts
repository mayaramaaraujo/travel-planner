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

export const formatDateTime = (startTime: string | Date, endTime: string | Date) => {
  const start = typeof startTime === "string" ? new Date(startTime) : startTime;
  const end = typeof endTime === "string" ? new Date(endTime) : endTime;

  return `${format(start, "dd/MM/yyyy HH:mm")} - ${format(end, "dd/MM/yyyy HH:mm")}`;
};
