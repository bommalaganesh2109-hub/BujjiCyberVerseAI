type AchievementCardProps = {
  title: string;
  unlocked: boolean;
};

function AchievementCard({
  title,
  unlocked,
}: AchievementCardProps) {

  return (
    <div
      className={`rounded-xl border p-5 transition ${
        unlocked
          ? "border-yellow-400 bg-yellow-500/10"
          : "border-gray-700 bg-gray-900"
      }`}
    >
      <h2 className="text-lg font-bold">
        {unlocked ? "🏆" : "🔒"} {title}
      </h2>

      <p className="mt-2 text-gray-400">
        {unlocked ? "Unlocked" : "Locked"}
      </p>
    </div>
  );
}

export default AchievementCard;