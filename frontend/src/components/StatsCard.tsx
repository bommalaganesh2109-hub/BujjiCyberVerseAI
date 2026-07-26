type StatsCardProps = {
  icon: string;
  title: string;
  value: string | number;
};

function StatsCard({
  icon,
  title,
  value,
}: StatsCardProps) {
  return (
    <div className="rounded-xl border border-gray-700 bg-gray-900 p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-400">
      <div className="text-3xl">{icon}</div>

      <p className="mt-3 text-sm text-gray-400">
        {title}
      </p>

      <h3 className="mt-2 text-3xl font-bold text-white">
        {value}
      </h3>
    </div>
  );
}

export default StatsCard;