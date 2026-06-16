import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { mentors } from '../data/mentors';
import MentorCard from './ui/MentorCard';

export default function Mentors() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const visibleCount = 3;

  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex < mentors.length - visibleCount;

  const handlePrev = () => {
    if (canGoPrev) setCurrentIndex((prev) => prev - 1);
  };

  const handleNext = () => {
    if (canGoNext) setCurrentIndex((prev) => prev + 1);
  };

  return (
    <section id="mentors" className="w-full bg-gray-50 py-20">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">

        {/* Card wrapper */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">

          {/* Section Header */}
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Our Expert Mentors</h2>

          {/* Sliding cards container */}
          <div className="overflow-hidden w-full mb-8">
            <div
              className="flex transition-transform duration-300 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * (100 / visibleCount)}%)` }}
            >
              {mentors.map((mentor, i) => (
                <div key={i} className="w-1/3 flex-shrink-0 px-3">
                  <MentorCard mentor={mentor} />
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            {/* Pagination dots */}
            <div className="flex gap-1.5">
              {Array.from({ length: mentors.length - visibleCount + 1 }).map((_, i) => (
                <span
                  key={i}
                  className={`rounded-full transition-all duration-300 ${
                    i === currentIndex
                      ? 'w-5 h-2 bg-green-500'
                      : 'w-2 h-2 bg-gray-300'
                  }`}
                />
              ))}
            </div>

            {/* Arrow buttons */}
            <div className="flex gap-2">
              <button
                id="mentors-prev"
                onClick={handlePrev}
                disabled={!canGoPrev}
                aria-label="Previous mentors"
                className={`p-2 rounded-full border transition-colors ${
                  canGoPrev
                    ? 'border-gray-300 text-gray-700 hover:bg-gray-100'
                    : 'border-gray-200 text-gray-300 cursor-not-allowed'
                }`}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                id="mentors-next"
                onClick={handleNext}
                disabled={!canGoNext}
                aria-label="Next mentors"
                className={`p-2 rounded-full border transition-colors ${
                  canGoNext
                    ? 'border-green-500 text-green-500 hover:bg-green-50'
                    : 'border-gray-200 text-gray-300 cursor-not-allowed'
                }`}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
