type LessonCardProps = {
  title: string;
  description: string;
  protocols?: string[];
  example?: string;
};

function LessonCard({
  title,
  description,
  protocols = [],
  example,
}: LessonCardProps) {
  return (

    <div className="rounded-xl border border-gray-700 bg-gray-900 p-5 hover:border-cyan-400 transition">

      <h2 className="text-xl font-bold text-cyan-400">
        {title}
      </h2>

      <p className="mt-2 text-gray-400">
        {description}
      </p>

      {protocols.length > 0 && (
        <>
          <p className="mt-4 font-semibold text-white">
            Common Protocols
          </p>

          <div className="mt-2 flex flex-wrap gap-2">
            {protocols.map((protocol) => (
              <span
                key={protocol}
                className="rounded-full bg-cyan-500/20 px-3 py-1 text-cyan-300"
              >
                {protocol}
              </span>
            ))}
          </div>
        </>
      )}

      {example && (
  <div className="mt-4 rounded-lg border border-cyan-500/30 bg-cyan-500/10 p-4">
    <p className="font-semibold text-cyan-300">
      💡 Real World Example
    </p>

    <p className="mt-2 text-gray-300">
      {example}
    </p>
  </div>
)}


    </div>
  );
}

export default LessonCard;