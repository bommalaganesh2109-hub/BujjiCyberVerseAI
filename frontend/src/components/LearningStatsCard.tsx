type LearningStatsCardProps = {
  lessons: number;
  quizzes: number;
  achievements: number;
};

function LearningStatsCard({
  lessons,
  quizzes,
  achievements,
}: LearningStatsCardProps) {
  return (
    <div className="mt-8 rounded-xl border border-gray-700 bg-gray-900 p-6">
      <h2 className="text-2xl font-bold text-cyan-400">
        📊 Learning Statistics
      </h2>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-lg bg-gray-800 p-5 text-center">
          <p className="text-gray-400">Lessons</p>
          <h3 className="mt-2 text-4xl font-bold text-cyan-400">
            {lessons}
          </h3>
        </div>

        <div className="rounded-lg bg-gray-800 p-5 text-center">
          <p className="text-gray-400">Quizzes</p>
          <h3 className="mt-2 text-4xl font-bold text-green-400">
            {quizzes}
          </h3>
        </div>

        <div className="rounded-lg bg-gray-800 p-5 text-center">
          <p className="text-gray-400">Achievements</p>
          <h3 className="mt-2 text-4xl font-bold text-yellow-400">
            {achievements}
          </h3>
        </div>
      </div>
    </div>
  );
}

export default LearningStatsCard;