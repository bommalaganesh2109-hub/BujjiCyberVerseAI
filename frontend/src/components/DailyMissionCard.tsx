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
  disabled={completed}
  onClick={onComplete}
  className={`rounded-lg px-4 py-2 font-bold text-white ${
    completed
      ? "bg-green-600 cursor-not-allowed"
      : "bg-cyan-500 hover:bg-cyan-600"
  }`}
>
  {completed ? "Completed" : "Complete"}
</button>
    </div>
  );
}

export default DailyMissionCard;