import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { courses } from '../data/courses';
import CourseCard from './ui/CourseCard';

export default function PopularCourses() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const visibleCount = 3;

  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex < courses.length - visibleCount;

  const handlePrev = () => {
    if (canGoPrev) setCurrentIndex((prev) => prev - 1);
  };

  const handleNext = () => {
    if (canGoNext) setCurrentIndex((prev) => prev + 1);
  };

  return (
    <section id="courses" className="w-full bg-gray-50 py-20">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">

        {/* Section Header */}
        <div className="flex items-start justify-between mb-10">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-3xl font-bold text-gray-900">Most</h2>
              <span className="text-2xl">📋</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Popular</h2>
            <h2 className="text-3xl font-bold text-gray-900">Courses</h2>
          </div>

          {/* Arrow navigation */}
          <div className="flex items-center gap-2 mt-3">
            <button
              id="courses-prev"
              onClick={handlePrev}
              disabled={!canGoPrev}
              aria-label="Previous courses"
              className={`p-2 rounded-full border transition-colors ${
                canGoPrev
                  ? 'border-gray-300 text-gray-700 hover:bg-gray-100'
                  : 'border-gray-200 text-gray-300 cursor-not-allowed'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              id="courses-next"
              onClick={handleNext}
              disabled={!canGoNext}
              aria-label="Next courses"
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

        {/* Sliding cards container */}
        <div className="overflow-hidden w-full">
          <div
            className="flex transition-transform duration-300 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * (100 / visibleCount)}%)` }}
          >
            {courses.map((course, i) => (
              <div key={i} className="w-1/3 flex-shrink-0 px-3">
                <CourseCard course={course} />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom pagination dots */}
        <div className="flex items-center justify-center gap-1.5 mt-8">
          {Array.from({ length: courses.length - visibleCount + 1 }).map((_, i) => (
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

      </div>
    </section>
  );
}
