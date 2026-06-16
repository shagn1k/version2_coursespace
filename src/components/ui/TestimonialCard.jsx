export default function TestimonialCard({ testimonial, isCompact }) {
  const { quote, name, role, avatar } = testimonial;

  return (
    <div className={`${isCompact ? 'p-3' : 'p-5'} bg-white rounded-xl shadow-sm border border-gray-100`}>
      <p className={`text-gray-600 leading-relaxed mb-4 ${isCompact ? 'text-xs' : 'text-sm'}`}>
        {quote}
      </p>
      <div className="flex items-center gap-3">
        <img
          src={avatar}
          alt={name}
          className={`${isCompact ? 'w-8 h-8' : 'w-10 h-10'} rounded-full object-cover`}
        />
        <div>
          <p className={`font-semibold text-gray-800 ${isCompact ? 'text-xs' : 'text-sm'}`}>{name}</p>
          <p className={`text-gray-400 ${isCompact ? 'text-xs' : 'text-xs'}`}>{role}</p>
        </div>
      </div>
    </div>
  );
}
