import { type ClassValue, clsx } from "clsx"
import posthog from "posthog-js"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function redirectToAuth({
  cta,
  plan,
  url = "https://app.mrktedge.ai/auth",
}: {
  cta: string
  plan?: "monthly" | "annual"
  url?: string
}) {
  const anonymousId = posthog.get_distinct_id()

  if (anonymousId) {
    localStorage.setItem("ph_anonymous_id", anonymousId)
  }

  posthog.capture("cta_clicked", {
    cta,
    plan,
    variant: posthog.get_property("homepage_variant"),
  })

  // Build query params
  const params = new URLSearchParams()
  if (plan) params.set("plan", plan)
  if (anonymousId) params.set("ph_id", anonymousId)

  window.location.href = `${url}?${params.toString()}`
}

export function timeAgoFromDate(dateString: string) {
  const now = new Date();
  const past = new Date(dateString);
  const msDiff = now.getTime() - past.getTime();

  if (isNaN(past.getTime())) {
    return "Invalid date";
  }

  const days = Math.floor(msDiff / (1000 * 60 * 60 * 24));
  const weeks = Math.floor(days / 7);
  const months = Math.floor(days / 30.44); // average days in a month
  const remainingDays = days % 7;

  if (months >= 1) {
    return months === 1 ? "1 month ago" : `${months} months ago`;
  }

  if (weeks >= 1) {
    if (remainingDays > 0) {
      return `${weeks} week${weeks > 1 ? "s" : ""} and ${remainingDays} day${remainingDays > 1 ? "s" : ""} ago`;
    }
    return `${weeks} week${weeks > 1 ? "s" : ""} ago`;
  }

  if (days >= 1) {
    return days === 1 ? "1 day ago" : `${days} days ago`;
  }

  return "Today";
}

export function clipText(text: string, maxLength = 250) {
  if (text.length <= maxLength) return text;

  const clipped = text.slice(0, maxLength);
  const lastSpace = clipped.lastIndexOf(" ");

  return clipped.slice(0, lastSpace) + "...";
}
