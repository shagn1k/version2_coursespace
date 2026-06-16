import { ChevronRight } from 'lucide-react';
import { testimonials } from '../data/testimonials';

export default function Testimonials() {
  const t = testimonials[0];

  return (
    <section id="testimonials" className="w-full bg-white py-20">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="flex items-center gap-16">
          {/* Left — content */}
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-gray-900 leading-tight mb-1">
              Testimonial What our
            </h2>
            <h2 className="text-3xl font-bold leading-tight mb-2">
              <span className="text-green-500">Students</span> Say
            </h2>
            <div className="w-12 h-1 bg-amber-400 rounded-full mb-4"></div>
            <p className="text-sm font-semibold text-gray-700 mb-5">Detailed learning materials</p>

            <p className="text-sm text-gray-500 leading-relaxed mb-8 max-w-md">
              {t.quote}
            </p>

            {/* Student info */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-gray-800">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.role}</p>
                </div>
              </div>

              {/* Navigation button */}
              <button
                id="testimonial-next"
                className="w-9 h-9 rounded-full bg-green-500 flex items-center justify-center text-white hover:bg-green-600 transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Right — illustration / mockup card */}
          <div className="w-[45%] flex-shrink-0 flex items-center justify-center">
            <div className="relative">
              {/* Main card mockup */}
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-5 w-64">
                <h3 className="text-xs font-bold text-gray-800 mb-1">Testimonial What our</h3>
                <h3 className="text-xs font-bold text-gray-800 mb-3">
                  <span className="text-green-500">Students</span> Learning
                </h3>

                {/* Testimonial mini card */}
                <div className="bg-gray-50 rounded-xl p-3 mb-3">
                  <p className="text-[9px] text-gray-500 leading-relaxed mb-2">
                    Classes that provides detailed material in terms of making UI/UX Design...
                  </p>
                  <div className="flex gap-1">
                    <span className="w-4 h-4 rounded-full bg-green-200 text-[6px] flex items-center justify-center">•</span>
                    <span className="w-4 h-4 rounded-full bg-green-100 text-[6px] flex items-center justify-center">•</span>
                  </div>
                </div>

                {/* Progress dots */}
                <div className="flex gap-1 justify-center">
                  <span className="w-4 h-1.5 bg-green-500 rounded-full"></span>
                  <span className="w-1.5 h-1.5 bg-gray-300 rounded-full"></span>
                  <span className="w-1.5 h-1.5 bg-gray-300 rounded-full"></span>
                </div>
              </div>

              {/* Student avatar floating */}
              <div className="absolute -bottom-6 -right-6">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-lg bg-amber-100">
                  <img
                    src="https://placehold.co/96x96/fde68a/92400e?text=👨‍🎓"
                    alt="Student testimonial"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
