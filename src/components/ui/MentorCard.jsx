export default function MentorCard({ mentor }) {
  const { name, role, company, companyLogo, image, bgColor } = mentor;

  return (
    <div className="bg-white rounded-xl p-5 flex flex-col items-center text-center shadow-sm border border-gray-100">
      {/* Circular image on yellow circle bg */}
      <div
        className="relative w-32 h-32 rounded-full mb-4 flex items-center justify-center overflow-hidden"
        style={{ backgroundColor: bgColor || '#F59E0B' }}
      >
        <img
          src={image}
          alt={name}
          className="w-28 h-28 rounded-full object-cover"
        />
      </div>

      {/* Name */}
      <h3 className="text-sm font-bold text-gray-800 mb-1">{name}</h3>

      {/* Role */}
      <p className="text-xs text-gray-500 mb-3">{role}</p>

      {/* Description */}
      <p className="text-xs text-gray-400 mb-4 leading-relaxed">
        {`Expert ${role} with years of experience teaching students worldwide through practical projects.`}
      </p>

      {/* Company logo */}
      <div className="mt-auto">
        <img
          src={companyLogo}
          alt={company}
          className="h-5 object-contain"
        />
      </div>
    </div>
  );
}
