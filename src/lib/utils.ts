import { differenceInCalendarDays } from "date-fns"
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// The pickup and the return day are both charged, so both count.
export const getRentalDays = (startDate: string, endDate: string): number =>
  differenceInCalendarDays(endDate, startDate) + 1;

// Prices arrive as numbers from the car endpoints and as numeric strings from the bookings.
export const formatPrice = (price: number | string): string => `$${Number(price).toFixed(2)}`;

export function getBookingStatus(startDate: string, endDate: string): string {
  const today = new Date();
  const start = new Date(startDate);
  const end = new Date(endDate);

  if (start > today) {
    return "upcoming";
  } else if (end < today) {
    return "past";
  } else {
    return "current";
  }
}
