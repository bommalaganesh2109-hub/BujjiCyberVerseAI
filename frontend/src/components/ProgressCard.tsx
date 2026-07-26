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
  const currentXp = xp % maxXp;

  const percentage =
    currentXp === 0 && xp > 0
      ? 100
      : (currentXp / maxXp) * 100;

  return (
    <div className="rounded-xl border border-gray-700 bg-gray-900 p-6 transition duration-300 hover:border-cyan-400">
      <h2 className="text-2xl font-bold text-cyan-400">
        🚀 Your Progress
      </h2>

      <p className="mt-4 text-lg">
        Level <span className="font-bold">{level}</span>
      </p>

      <div className="mt-4 h-4 w-full rounded-full bg-gray-700">
        <div
          className="h-4 rounded-full bg-cyan-400 transition-all duration-1000 ease-in-out"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="mt-3">
        <p>
          XP : {currentXp} / {maxXp}
        </p>

        <p className="mt-1 text-sm text-gray-400">
          Total XP : {xp}
        </p>
      </div>

      <p className="mt-2">
        🔥 Daily Streak : {streak} Days
      </p>
    </div>
  );
}

export default ProgressCard;