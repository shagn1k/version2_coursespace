import { Star } from 'lucide-react';

export default function CourseCard({ course }) {
  const { title, rating, reviews, price, image, level } = course;

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 flex flex-col">
      {/* Course Image */}
      <div className="relative">
        <img
          src={image}
          alt={title}
          className="w-full h-44 object-cover"
        />
        <span className="absolute top-3 left-3 bg-white text-green-600 text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
          {level}
        </span>
      </div>

      {/* Course Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-sm font-semibold text-gray-800 leading-snug mb-3">
          {title}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={13}
              className={i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200 fill-gray-200'}
            />
          ))}
          <span className="text-xs text-gray-500 ml-1">({reviews})</span>
        </div>

        {/* Price */}
        <div className="mt-auto flex items-center justify-between">
          <span className="text-sm font-bold text-gray-800">
            <span className="text-xs font-normal text-gray-500">Course/</span>
            <span className="text-green-600 font-bold"> ${price}</span>
          </span>
          <button
            id={`course-view-${course.id}`}
            className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white hover:bg-green-600 transition-colors"
            aria-label="View course"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
