import { stats } from '../data/stats';

export default function Stats() {
  return (
    <section className="w-full bg-white border-t border-b border-gray-100 py-10">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-center divide-x divide-gray-200">
          {stats.map((stat, index) => (
            <div key={index} className="flex-1 flex flex-col items-center px-8 py-4">
              <span className="text-4xl font-extrabold text-amber-500 mb-1">{stat.value}</span>
              <span className="text-sm text-gray-500 font-medium">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
