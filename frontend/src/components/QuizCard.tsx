import { useState } from "react";

type QuizCardProps = {
  question: string;
  options: string[];
  correctAnswer: string;

};

function QuizCard({
  question,
  options,
  correctAnswer,
}: QuizCardProps) {

const [selectedAnswer, setSelectedAnswer] = useState("");

  return (
    <div className="rounded-xl border border-gray-700 bg-gray-900 p-6">
      <h2 className="text-xl font-bold text-cyan-400">
        📝 Quiz
      </h2>

      <p className="mt-4 text-white font-semibold">
        {question}
      </p>

      <div className="mt-5 space-y-3">
        {options.map((option) => (
        <button
            key={option}
            className={`w-full rounded-lg border p-3 text-left transition
${
  selectedAnswer === ""
    ? "border-gray-700 bg-gray-800 hover:border-cyan-400 hover:bg-cyan-500/10"
    : option === correctAnswer
    ? "border-green-500 bg-green-500/20 text-green-300"
    : option === selectedAnswer
    ? "border-red-500 bg-red-500/20 text-red-300"
    : "border-gray-700 bg-gray-800"
}`}

onClick={() => {
  if (selectedAnswer === "") {
    setSelectedAnswer(option);
  }
}}
          >
            {option}
        </button>

      
        ))}
     </div>
        <p className="mt-1 text-xs text-gray-500">
  Click an option to answer.
</p>

       {selectedAnswer && (
  <div className="mt-4">
    <p className="font-semibold text-white">
      Selected Answer: {selectedAnswer}
    </p>

    <p
      className={
        selectedAnswer === correctAnswer
          ? "mt-2 text-green-400 font-bold"
          : "mt-2 text-red-400 font-bold"
      }
    >

     {selectedAnswer && (
  <button
    onClick={() => setSelectedAnswer("")}
    className="mt-5 rounded-lg bg-cyan-500 px-4 py-2 font-semibold text-black hover:bg-cyan-400 transition"
  >
    🔄 Try Again
  </button>
)}

      {selectedAnswer === correctAnswer
        ? "✅ Correct Answer!"
        : "❌ Wrong Answer!"}
    </p>
  </div>
)}

    </div>
  );
}

export default QuizCard;