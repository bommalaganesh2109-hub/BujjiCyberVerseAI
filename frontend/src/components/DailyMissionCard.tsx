type DailyMissionCardProps = {
  title: string;
  xp: number;
  completed: boolean;
  onComplete: () => void;
};

function DailyMissionCard({
  title,
  xp,
  completed,
  onComplete,
}: DailyMissionCardProps) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-gray-700 bg-gray-900 p-4">
      <div>
        <h3 className="font-semibold text-white">{title}</h3>
        <p className="text-sm text-cyan-400">+{xp} XP</p>
      </div>

      <button
        onClick={onComplete}
        disabled={completed}
        className={`rounded-lg px-4 py-2 font-semibold transition ${
          completed
            ? "bg-green-600 text-white"
            : "bg-cyan-500 text-white hover:bg-cyan-600"
        }`}
      >
        {completed ? "✅ Done" : "Complete"}
      </button>
    </div>
  );
}

export default DailyMissionCard;