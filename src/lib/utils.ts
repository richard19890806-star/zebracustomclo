import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15);
}

export const ZEBRA_COLORS = [
  "#FFFFFF", // White
  "#000000", // Black
  "#FFD100", // Zebra Yellow
  "#FF6B35", // Orange
  "#E53935", // Red
  "#8E24AA", // Purple
  "#1E88E5", // Blue
  "#43A047", // Green
  "#FDD835", // Yellow
  "#6D4C41", // Brown
  "#546E7A", // Gray Blue
  "#D4D4D4", // Light Gray
] as const;
