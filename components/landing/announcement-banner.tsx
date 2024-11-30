export function AnnouncementBanner() {
  return (
    <div className="fixed top-0 w-full z-[60] bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-600">
      <div className="mx-auto max-w-7xl py-3 px-3 sm:px-6 lg:px-8">
        <div className="text-center sm:px-16">
          <p className="font-medium text-white">
            <span className="inline-flex items-center">
              <span className="animate-pulse mr-2">🚀</span>
              MRKT AI Beta is now live!
              <button
                onClick={() => window.open("https://app.mrktedge.ai", "_blank")}
                className="ml-4 bg-white/20 hover:bg-white/30 transition-colors rounded-full px-4 py-1 text-sm font-semibold backdrop-blur-sm"
              >
                Try it now →
              </button>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
