type ProgressCardProps = {
  level: number;
  xp: number;
  maxXp: number;
  streak: number;
};

function ProgressCard({
  level,
  xp,
  maxXp,
  streak,
}: ProgressCardProps) {
  const percentage = (xp / maxXp) * 100;

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-xl p-6">
      <h2 className="text-2xl font-bold text-cyan-400">
        🚀 Your Progress
      </h2>

      <p className="mt-4 text-lg">
        Level <span className="font-bold">{level}</span>
      </p>

      <div className="w-full bg-gray-700 rounded-full h-4 mt-4">
        <div
          className="bg-cyan-400 h-4 rounded-full"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <p className="mt-3">
        XP : {xp} / {maxXp}
      </p>

      <p className="mt-2">
        🔥 Daily Streak : {streak} Days
      </p>
    </div>
  );
}

export default ProgressCard;