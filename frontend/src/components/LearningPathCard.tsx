type LearningPathCardProps = {
  title: string;
  progress: number;
  color: string;
};

function LearningPathCard({
  title,
  progress,
  color,
}: LearningPathCardProps) {
  return (
    <div className="rounded-xl border border-gray-700 bg-gray-900 p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-400">
      <h3 className="text-xl font-bold text-white">
        {title}
      </h3>

      <div className="mt-4 h-3 w-full rounded-full bg-gray-700">
        <div
          className={`h-3 rounded-full ${color} transition-all duration-1000`}
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="mt-3 text-sm text-gray-400">
        {progress}% Completed
      </p>
    </div>
  );
}

export default LearningPathCard;