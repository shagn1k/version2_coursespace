import { ChevronLeft, ChevronRight } from 'lucide-react';
import { courses } from '../data/courses';
import CourseCard from './ui/CourseCard';

export default function PopularCourses() {
  return (
    <section id="courses" className="w-full bg-gray-50 py-20">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Section Header — top with title left, arrows right */}
        <div className="flex items-start justify-between mb-10">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-3xl font-bold text-gray-900">Most</h2>
              <span className="text-2xl">📋</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Popular</h2>
            <h2 className="text-3xl font-bold text-gray-900">Courses</h2>
          </div>

          {/* Top navigation */}
          <div className="flex items-center gap-2 mt-3">
            <div className="flex gap-1 mr-2">
              <span className="w-6 h-2 bg-green-500 rounded-full"></span>
              <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
              <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
              <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
            </div>
            <button
              id="courses-prev"
              className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-green-500 hover:text-green-500 transition-colors"
              aria-label="Previous courses"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              id="courses-next"
              className="w-9 h-9 rounded-full bg-green-500 flex items-center justify-center text-white hover:bg-green-600 transition-colors"
              aria-label="Next courses"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* 4-column grid: text card + 3 course cards */}
        <div className="grid grid-cols-4 gap-5">
          {/* First cell — "Most Popular Courses" text card */}
          <div className="bg-white rounded-xl p-6 flex flex-col justify-between shadow-sm border border-gray-100 min-h-[280px]">
            <div>
              <div className="flex items-center gap-1 mb-0.5">
                <span className="text-xl font-bold text-gray-900">Most</span>
                <span className="text-lg">📋</span>
              </div>
              <p className="text-xl font-bold text-gray-900">Popular</p>
              <p className="text-xl font-bold text-gray-900">Courses</p>
            </div>
            {/* Dots at bottom */}
            <div className="flex gap-1 pt-4">
              <span className="w-5 h-2 bg-green-500 rounded-full"></span>
              <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
              <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
              <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
            </div>
          </div>

          {/* Course Cards */}
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        {/* Bottom navigation row */}
        <div className="flex items-center justify-between mt-6">
          <div className="flex gap-1">
            <span className="w-5 h-2 bg-green-500 rounded-full"></span>
            <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
            <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
          </div>
          <div className="flex gap-2">
            <button
              id="courses-prev-bottom"
              className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-green-500 hover:text-green-500 transition-colors"
              aria-label="Previous courses"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              id="courses-next-bottom"
              className="w-9 h-9 rounded-full bg-green-500 flex items-center justify-center text-white hover:bg-green-600 transition-colors"
              aria-label="Next courses"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
