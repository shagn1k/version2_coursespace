import BenefitItem from './ui/BenefitItem';

const benefits = [
  {
    icon: '🖥️',
    title: 'Easy Accessible',
    description: 'Materials are easy to access and can be downloaded.',
  },
  {
    icon: '💰',
    title: 'More Affordable Cost',
    description: 'Have affordable prices with attractive discounts.',
  },
  {
    icon: '⏰',
    title: 'Flexible Study Time',
    description: 'You can determine your study time at any time.',
  },
  {
    icon: '👤',
    title: 'Consultation With Mentor',
    description: 'If you have difficulty in the learning process, just ask a mentor.',
  },
];

export default function LearningBenefits() {
  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="flex items-center gap-16">
          {/* Left — illustration image */}
          <div className="w-[45%] flex-shrink-0">
            <div className="relative">
              {/* Outer rounded rectangle (pale amber/orange) */}
              <div className="bg-amber-50 rounded-3xl p-8 flex items-center justify-center">
                {/* Inner card mockup */}
                <div className="bg-white rounded-2xl shadow-lg p-4 w-64">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-10 h-10 rounded-full bg-green-100 overflow-hidden">
                      <img
                        src="https://placehold.co/40x40/d1fae5/22C55E?text=S"
                        alt="Student"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-800">Make you'r Learning</p>
                      <p className="text-xs text-gray-500">Enjoyable</p>
                    </div>
                  </div>
                  {/* mini benefit items */}
                  {['Easy Accessible', 'Flexible Study', 'Affordable Cost'].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 py-1.5 border-b border-gray-50 last:border-0">
                      <div className="w-5 h-5 rounded bg-green-100 flex items-center justify-center flex-shrink-0">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="3">
                          <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                      <span className="text-[10px] text-gray-600">{item}</span>
                    </div>
                  ))}
                </div>

                {/* Student image in the background circle */}
                <div className="absolute -right-4 top-1/2 -translate-y-1/2">
                  <div className="w-28 h-28 rounded-full bg-amber-200 overflow-hidden border-4 border-white shadow-lg">
                    <img
                      src="https://placehold.co/112x112/fde68a/92400e?text=👩‍🎓"
                      alt="Student"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right — text content */}
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-gray-900 leading-tight mb-2">
              Make you'r <span className="text-green-500">Learning</span>
            </h2>
            <h2 className="text-3xl font-bold text-gray-900 leading-tight mb-3">
              Enjoyable
            </h2>
            <div className="w-12 h-1 bg-amber-400 rounded-full mb-5"></div>
            <p className="text-sm text-gray-500 leading-relaxed mb-8 max-w-md">
              Set the way of learning according to your wishes with some of the benefits that you get from us, so you can enjoy the reasons that we provide.
            </p>

            {/* Benefits grid — 2x2 */}
            <div className="grid grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <BenefitItem
                  key={index}
                  icon={benefit.icon}
                  title={benefit.title}
                  description={benefit.description}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
