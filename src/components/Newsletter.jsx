export default function Newsletter() {
  return (
    <section className="w-full bg-gray-50 py-10 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
        {/* Orange rounded container */}
        <div className="bg-amber-400 rounded-3xl py-14 px-8 flex flex-col items-center text-center">
          <h2 className="text-2xl font-bold text-white mb-2">
            Subscribe to Our News Letter
          </h2>
          <p className="text-sm text-amber-100 mb-7">
            Subscribe to our newsletter to get the latest news and updates from us
          </p>

          {/* Email input + button */}
          <div className="flex items-center gap-0 w-full max-w-md bg-white rounded-full overflow-hidden shadow-sm p-1">
            <input
              id="newsletter-email"
              type="email"
              placeholder="Enter your email address..."
              className="flex-1 bg-transparent text-sm text-gray-600 pl-5 pr-3 py-2 outline-none placeholder-gray-400"
            />
            <button
              id="newsletter-subscribe"
              className="bg-green-500 text-white text-sm font-semibold rounded-full px-6 py-2.5 hover:bg-green-600 transition-colors flex-shrink-0"
            >
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
