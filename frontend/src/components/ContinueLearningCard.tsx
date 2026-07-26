type ContinueLearningCardProps = {
  title: string;
  progress: number;
};

function ContinueLearningCard({
  title,
  progress,
}: ContinueLearningCardProps) {
  return (
    <div className="mt-8 rounded-xl border border-cyan-500/30 bg-gray-900 p-6">
      <h2 className="text-2xl font-bold text-cyan-400">
        ▶ Continue Learning
      </h2>

      <p className="mt-4 text-lg font-semibold text-white">
        {title}
      </p>

      <div className="mt-4 h-3 w-full rounded-full bg-gray-700">
        <div
          className="h-3 rounded-full bg-cyan-400 transition-all duration-700"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="mt-2 text-sm text-gray-400">
        {progress}% Completed
      </p>
    </div>
  );
}

export default ContinueLearningCard;