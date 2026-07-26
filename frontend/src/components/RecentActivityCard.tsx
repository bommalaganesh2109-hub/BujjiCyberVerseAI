type Props = {
  activities: string[];
};

function RecentActivityCard({ activities }: Props) {
  return (
    <div className="mt-8 rounded-xl border border-gray-700 bg-gray-900 p-6">
      <h2 className="text-2xl font-bold text-cyan-400">
        🕒 Recent Activity
      </h2>

      <div className="mt-5 space-y-3">
        {activities.map((activity) => (
          <div
            key={activity}
            className="rounded-lg bg-gray-800 p-3"
          >
            ✅ {activity}
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentActivityCard;