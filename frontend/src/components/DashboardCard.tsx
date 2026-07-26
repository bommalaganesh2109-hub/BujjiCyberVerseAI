type DashboardCardProps = {
  title: string;
  description: string;
};

function DashboardCard({
  title,
  description,
}: DashboardCardProps) {
  return (
    <div className="rounded-xl border border-gray-700 bg-gray-900 p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400">
      <h3 className="text-xl font-bold text-cyan-400">
        {title}
      </h3>

      <p className="mt-3 text-gray-400">
        {description}
      </p>
    </div>
  );
}

export default DashboardCard;