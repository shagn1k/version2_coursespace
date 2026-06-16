export default function Hero() {
  return (
    <section
      id="home"
      className="w-full bg-white overflow-hidden relative"
      style={{ minHeight: '520px' }}
    >
      {/* Decorative diagonal lines — right side background */}
      <svg
        className="absolute right-0 top-0 h-full pointer-events-none"
        style={{ width: '55%' }}
        viewBox="0 0 600 520"
        fill="none"
        preserveAspectRatio="xMaxYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <line x1="520" y1="0" x2="700" y2="520" stroke="#f5ead6" strokeWidth="40" />
        <line x1="580" y1="0" x2="760" y2="520" stroke="#f5ead6" strokeWidth="40" />
        <line x1="460" y1="0" x2="640" y2="520" stroke="#fdf6ec" strokeWidth="28" />
      </svg>

      <div className="w-full max-w-[1440px] mx-auto px-10 lg:px-20 flex items-center justify-between gap-8 pt-14 pb-12 relative z-10">

        {/* ── LEFT COLUMN ── */}
        <div className="w-[50%] flex flex-col justify-center">

          {/* Headline */}
          <div className="relative mb-1">
            {/* Green plant/sprout decoration — top right of headline */}
            <svg
              className="absolute -top-6 right-[28%] w-8 h-8"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              
            </svg>

            <h1 className="text-[56px] font-extrabold leading-[1.1] tracking-tight text-[#1a2e1a]">
              {/* Line 1 */}
              <span className="block">
                <span className="relative inline-block text-[#1B5E42]">
                  Improve
                  {/* Curved orange underline only beneath "Improve" */}
                  <svg
                    className="absolute -bottom-2 left-0 w-full"
                    viewBox="0 0 120 8"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M2 5 Q30 1 60 4 Q90 7 118 3"
                      stroke="#F59E0B"
                      strokeWidth="3"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                </span>
                {' '}you'r Skill
              </span>
              {/* Line 2 */}
              <span className="block">with Different Way</span>
            </h1>
          </div>

          {/* Subtitle */}
          <p className="text-[#6b7280] text-[15px] leading-relaxed mt-8 mb-8 max-w-[380px]">
            Let's take an online course to improve your skills in a different way,
            you can set your own study time according to your learning speed. So
            you can study comfortably and absorb the material easily.
          </p>

          {/* CTA buttons */}
          <div className="flex items-center gap-4 mb-10">
            <button
              id="hero-get-started"
              className="px-8 py-3.5 bg-[#1B5E42] text-white font-semibold text-[15px] rounded-full hover:bg-[#164d37] transition-colors duration-200"
            >
              Get Started
            </button>
            <button
              id="hero-watch-video"
              className="flex items-center gap-2.5 px-7 py-3.5 border border-[#d1d5db] text-[#374151] font-medium text-[15px] rounded-full hover:bg-gray-50 transition-colors duration-200"
            >
              {/* Dark teal circle play icon */}
              <span className="w-6 h-6 bg-[#1B5E42] rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-2.5 h-2.5 fill-white" viewBox="0 0 8 10">
                  <path d="M0 0l8 5-8 5V0z" />
                </svg>
              </span>
              Watch Video
            </button>
          </div>

          {/* Certificate card + star decoration */}
          <div className="flex items-center gap-4">
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 px-4 py-3 flex items-center gap-3">
              {/* Certificate icon thumbnail */}
              <div className="w-10 h-10 bg-[#e8f5ee] rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-[#1B5E42]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                  />
                </svg>
              </div>
              <div>
                <p className="text-sm font-bold text-[#2D8C5E] leading-tight">Certificate</p>
                <p className="text-xs text-[#6b7280] leading-snug mt-0.5">There are certificates for all<br />courses.</p>
              </div>
            </div>

            {/* Gold starburst decoration */}
            <svg className="w-8 h-8 flex-shrink-0" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 2l1.8 12.2L30 16l-12.2 1.8L16 30l-1.8-12.2L2 16l12.2-1.8z" fill="#F59E0B" opacity="0.9" />
            </svg>
          </div>

        </div>

        {/* ── RIGHT COLUMN ── */}
<div className="w-[50%] flex justify-center items-center relative min-h-[520px]">

  {/* Background Glow */}
  <div className="absolute w-[520px] h-[520px] rounded-full bg-green-100 blur-3xl opacity-30"></div>

  {/* Main Dashboard */}
  <div className="relative bg-white rounded-3xl shadow-xl border border-gray-100 p-8 w-[420px] z-20">

    <h3 className="text-xl font-bold text-gray-800 mb-6">
      Platform Impact
    </h3>

    <div className="grid grid-cols-2 gap-4">

      <div className="bg-green-50 rounded-2xl p-4">
        <h2 className="text-3xl font-bold text-[#1B5E42]">50K+</h2>
        <p className="text-sm text-gray-500">Students</p>
      </div>

      <div className="bg-green-50 rounded-2xl p-4">
        <h2 className="text-3xl font-bold text-[#1B5E42]">4.9</h2>
        <p className="text-sm text-gray-500">Rating</p>
      </div>

      <div className="bg-green-50 rounded-2xl p-4">
        <h2 className="text-3xl font-bold text-[#1B5E42]">120+</h2>
        <p className="text-sm text-gray-500">Courses</p>
      </div>

      <div className="bg-green-50 rounded-2xl p-4">
        <h2 className="text-3xl font-bold text-[#1B5E42]">98%</h2>
        <p className="text-sm text-gray-500">Completion</p>
      </div>

    </div>

  </div>

  {/* Review Card 1 */}
  <div className="absolute top-0 right-4 bg-white rounded-2xl shadow-lg p-4 w-60 rotate-3">

    <div className="text-yellow-400 text-lg mb-2">★★★★★</div>

    <p className="text-sm text-gray-600">
      "Amazing mentors! I landed my internship after completing the React Bootcamp."
    </p>

    <p className="mt-3 font-semibold text-sm">
      Sarah Johnson
    </p>

  </div>

  {/* Review Card 2 */}
  <div className="absolute bottom-8 left-0 bg-white rounded-2xl shadow-lg p-4 w-60 -rotate-3">

    <div className="text-yellow-400 text-lg mb-2">★★★★★</div>

    <p className="text-sm text-gray-600">
      "The live classes are interactive and easy to follow. Highly recommended!"
    </p>

    <p className="mt-3 font-semibold text-sm">
      Michael Chen
    </p>

  </div>

  {/* Floating Badge */}
  <div className="absolute top-40 left-2 bg-white rounded-xl shadow-lg px-5 py-3">

    <p className="text-xl font-bold text-[#1B5E42]">
      🏆 Top Rated
    </p>

    <p className="text-xs text-gray-500">
      Learning Platform
    </p>

  </div>

</div>
</div>
    </section>
  );
}
