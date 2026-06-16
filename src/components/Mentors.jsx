import { ChevronLeft, ChevronRight } from 'lucide-react';
import { mentors } from '../data/mentors';
import MentorCard from './ui/MentorCard';

export default function Mentors() {
  return (
    <section id="mentors" className="w-full bg-gray-50 py-20">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Card wrapper */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          {/* Section Header */}
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Our Expert Mentors</h2>

          {/* Mentor Cards */}
          <div className="grid grid-cols-3 gap-6 mb-8">
            {mentors.map((mentor) => (
              <MentorCard key={mentor.id} mentor={mentor} />
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <div className="flex gap-1">
              <span className="w-5 h-2 bg-green-500 rounded-full"></span>
              <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
              <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
            </div>
            <div className="flex gap-2">
              <button
                id="mentors-prev"
                className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-green-500 hover:text-green-500 transition-colors"
                aria-label="Previous mentors"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                id="mentors-next"
                className="w-9 h-9 rounded-full bg-green-500 flex items-center justify-center text-white hover:bg-green-600 transition-colors"
                aria-label="Next mentors"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
