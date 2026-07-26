function QuickActionsCard() {
  return (
    <div className="rounded-xl border border-gray-700 bg-gray-900 p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-400">
      <h2 className="text-2xl font-bold text-cyan-400">
        ⚡ Quick Actions
      </h2>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <button className="rounded-lg bg-cyan-500 p-3 font-bold text-white transition duration-300 hover:scale-105 hover:bg-cyan-600">
          Continue Course
        </button>

        <button className="rounded-lg bg-green-500 p-3 font-bold text-white transition duration-300 hover:scale-105 hover:bg-green-600">
          Take Quiz
        </button>

        <button className="rounded-lg bg-purple-500 p-3 font-bold text-white transition duration-300 hover:scale-105 hover:bg-purple-600">
          Open Labs
        </button>

        <button className="rounded-lg bg-yellow-500 p-3 font-bold text-white transition duration-300 hover:scale-105 hover:bg-yellow-600">
          View Jobs
        </button>
      </div>
    </div>
  );
}

export default QuickActionsCard;