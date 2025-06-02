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
  })

  const target = plan ? `${url}?plan=${plan}` : url
  window.location.href = target
}
