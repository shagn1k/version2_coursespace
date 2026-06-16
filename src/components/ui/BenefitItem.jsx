export default function BenefitItem({ icon, title, description }) {
  return (
    <div className="flex items-start gap-4">
      {/* Icon */}
      <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0">
        <span className="text-green-500 text-lg">{icon}</span>
      </div>
      {/* Text */}
      <div>
        <h4 className="text-sm font-semibold text-gray-800 mb-1">{title}</h4>
        <p className="text-xs text-gray-500 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
