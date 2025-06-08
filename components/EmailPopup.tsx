import { Dialog, Transition } from "@headlessui/react";
import { Fragment, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import posthog from "posthog-js";

export function EmailPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const searchParams = useSearchParams();
  const [hasOpenedThisSession, setHasOpenedThisSession] = useState(false);

  useEffect(() => {
    const fromEmail = searchParams?.get("email") === "true";

    if (fromEmail || hasOpenedThisSession || isOpen) {
      return;
    }

    const timer = setTimeout(() => {
      setIsOpen(true);
      setHasOpenedThisSession(true);
    }, 2500);

    // Add event listener to handle beforeunload instead of mouseleave
    const handleBeforeUnload = () => {
      clearTimeout(timer);
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [searchParams, hasOpenedThisSession, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    posthog.capture("email_popup_submitted", {
      email,
      variant: posthog.get_property("homepage_variant"),
    });
    e.preventDefault();
    setLoading(true);
    setError(null); // Reset error state

    try {
      const response = await fetch("/api/klaviyo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("userEmail", email);
        localStorage.setItem("hasSeenPopup", "true");
        setIsOpen(false);
      } else {
        setError(data.error || "Failed to subscribe. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Transition show={isOpen} as={Fragment}>
      <Dialog onClose={() => setIsOpen(false)} className="relative z-50">
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-[2px]"
          aria-hidden="true"
        />

        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="mx-auto max-w-md rounded-2xl bg-white/[0.02] p-8 border border-white/10 backdrop-blur-xl text-white relative">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-white/5 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-white/50 hover:text-white/80"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            <Dialog.Title className="text-2xl font-medium">
              Stay up to date with MRKT
            </Dialog.Title>
            <Dialog.Description className="mt-2 text-white/60 text-md">
              Join our newsletter to receive trading insights, market analysis,
              and early access to new features
            </Dialog.Description>

            <form onSubmit={handleSubmit} className="mt-6">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-2.5 rounded-lg bg-white/[0.03] border border-white/10 
                text-sm text-white placeholder:text-white/40 
                focus:outline-none focus:border-white/20 focus:ring-1 focus:ring-white/20 
                transition-colors"
                required
              />
              {error && <p className="mt-2 text-sm text-red-400/90">{error}</p>}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-4 py-2.5 px-6 rounded-lg font-medium text-sm transition-all 
                  bg-white/10 hover:bg-white/15 border border-white/10
                  text-white disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Subscribing..." : "Subscribe"}
              </button>
            </form>
          </Dialog.Panel>
        </div>
      </Dialog>
    </Transition>
  );
}
