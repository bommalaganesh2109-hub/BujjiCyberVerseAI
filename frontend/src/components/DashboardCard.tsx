type DashboardCardProps = {
  title: string;
  description: string;
};

function DashboardCard({ title, description }: DashboardCardProps) {
  return (
    <div className="rounded-xl bg-gray-900 border border-gray-700 p-6 hover:border-cyan-400 transition">
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="mt-3 text-gray-300">{description}</p>
    </div>
  );
}

export default DashboardCard;