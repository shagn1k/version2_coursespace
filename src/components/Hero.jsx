import { Play } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="w-full bg-white">
      <div className="w-full max-w-[1600px] mx-auto px-8 lg:px-16 flex items-center justify-between py-16">
        {/* Left Column */}
        <div className="w-[45%]">
          {/* Headline */}
          <h1 className="text-5xl font-extrabold text-gray-900 leading-tight mb-6">
            <span className="text-green-500">Improve</span> your <br />
            Skill with <br />
            Different Way
          </h1>

          {/* Orange underline accent */}
          <div className="w-20 h-1 bg-amber-400 mb-6 rounded-full"></div>

          {/* Subtitle */}
          <p className="text-sm text-gray-500 leading-relaxed max-w-md mb-8">
            Let's take an online course to improve your skills in a different way, you can set your own study time according to
            your learning speed. So you can study comfortably and absorb the material easily.
          </p>

          {/* Buttons */}
          <div className="flex items-center gap-4">
            <a
              id="hero-get-started"
              href="#courses"
              className="bg-green-500 text-white text-sm font-semibold rounded-full px-7 py-3 hover:bg-green-600 transition-colors"
            >
              Get Started
            </a>
            <a
              id="hero-watch-video"
              href="#video"
              className="flex items-center gap-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-full px-6 py-3 hover:border-green-500 hover:text-green-500 transition-colors"
            >
              <span className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                <Play size={10} className="text-white fill-white ml-0.5" />
              </span>
              Watch Video
            </a>
          </div>
        </div>

        {/* Right Column — screenshot/hero image */}
        <div className="w-[55%] flex justify-end relative">
          {/* Main hero image — shows the platform screenshot */}
          <div className="relative w-full max-w-lg">
            {/* Star decoration */}
            <div className="absolute -top-6 left-1/3 text-green-400">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
              </svg>
            </div>

            {/* Platform UI card / screenshot mockup */}
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
              {/* Mini navbar */}
              <div className="bg-white border-b border-gray-100 px-4 py-2 flex items-center justify-between">
                <span className="text-xs font-bold">
                  <span className="text-gray-800">Course</span>
                  <span className="text-green-500">space</span>
                </span>
                <div className="flex gap-3">
                  {['Home', 'Courses', 'Testimonial', 'Mentor'].map((item) => (
                    <span key={item} className="text-[9px] text-gray-500">{item}</span>
                  ))}
                </div>
                <div className="flex gap-1">
                  <span className="text-[8px] border border-gray-300 rounded-full px-2 py-0.5">Login</span>
                  <span className="text-[8px] bg-green-500 text-white rounded-full px-2 py-0.5">Sign Up</span>
                </div>
              </div>

              {/* Hero content in card */}
              <div className="flex">
                <div className="p-4 flex-1">
                  <h2 className="text-xs font-bold text-gray-800 leading-tight mb-2">
                    Improve you'r Skill<br />with Different Way
                  </h2>
                  <div className="flex gap-1 mb-2">
                    <span className="text-[8px] bg-green-500 text-white rounded-full px-2 py-0.5">Get Started</span>
                    <span className="text-[8px] border border-gray-300 rounded-full px-2 py-0.5">Watch Video</span>
                  </div>
                  {/* Mini stats row */}
                  <div className="flex gap-3 mt-2">
                    <div className="text-center">
                      <p className="text-[9px] font-bold text-amber-500">10K+</p>
                      <p className="text-[7px] text-gray-400">Students</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[9px] font-bold text-amber-500">20+</p>
                      <p className="text-[7px] text-gray-400">Courses</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[9px] font-bold text-amber-500">10+</p>
                      <p className="text-[7px] text-gray-400">Mentors</p>
                    </div>
                  </div>
                </div>
                {/* Right image in card */}
                <div className="w-28 relative overflow-hidden">
                  <img
                    src="https://placehold.co/200x180/e8f5e9/22C55E?text=Student"
                    alt="Student learning"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Certificate floating card */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-3 flex items-center gap-3 border border-gray-100">
              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2">
                  <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-800">Certificate</p>
                <p className="text-[10px] text-gray-400">Earn on completion</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
