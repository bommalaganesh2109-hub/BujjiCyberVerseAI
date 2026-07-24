import { Link } from "react-router-dom";
import { useContext } from "react";
import { UserProgressContext } from "../context/UserProgressContext";

function Sidebar() {
  const progress = useContext(UserProgressContext);

if (!progress) {
  return null;
}

const { level, xp } = progress;
  return (
    <aside className="w-72 bg-gray-900 border-r border-gray-800 p-6">
      <h2 className="text-2xl font-bold text-cyan-400">
        🛡️ Bujji
        <div className="mt-4 rounded-lg bg-gray-800 p-3">
  <p className="text-yellow-400 font-semibold">⭐ Level {level}</p>
  <p className="text-cyan-400">🔥 {xp} XP</p>
</div>
      </h2>

      <p className="text-gray-400 text-sm mt-2">
        CyberVerse AI
      </p>

      <nav className="mt-10 space-y-4">

        <Link to="/" className="block w-full text-left hover:text-cyan-400">
          🏠 Dashboard
        </Link>

        <Link to="/kali-linux" className="block w-full text-left hover:text-cyan-400">
          🐧 Kali Linux
        </Link>

        <Link to="/networking" className="block w-full text-left hover:text-cyan-400">
          🌐 Networking
        </Link>

        <Link to="/soc" className="block w-full text-left hover:text-cyan-400">
          🛡️ SOC Analyst
        </Link>

        <Link to="/python" className="block w-full text-left hover:text-cyan-400">
          🐍 Python
        </Link>

        <Link to="/english" className="block w-full text-left hover:text-cyan-400">
          🇬🇧 English
        </Link>

        <Link to="/labs" className="block w-full text-left hover:text-cyan-400">
          🧪 Labs
        </Link>

        <Link to="/jobs" className="block w-full text-left hover:text-cyan-400">
          💼 Jobs
        </Link>

      </nav>
    </aside>
  );
}

export default Sidebar;