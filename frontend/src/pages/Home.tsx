
import { useContext } from "react";
import { UserProgressContext } from "../context/UserProgressContext";

import Header from "../components/Header";
import DashboardCard from "../components/DashboardCard";
import ProgressCard from "../components/ProgressCard";



function Home() {

const progress = useContext(UserProgressContext);

if (!progress) {
  return <p>Loading...</p>;
}

const { xp, level, streak, addXp } = progress;

  return (
    <>
      <Header />

      <ProgressCard
  level={level}
  xp={xp}
  maxXp={500}
  streak={streak}
/>

<button
  onClick={() => addXp(100)}
  className="mt-4 mb-6 rounded-lg bg-cyan-500 px-4 py-2 font-semibold text-white hover:bg-cyan-600"
>
  +100 XP
</button>

      <div className="grid gap-6 mt-8 md:grid-cols-2 lg:grid-cols-3">
        <DashboardCard
          title="🎯 Today's Mission"
          description="Complete React Basics"
        />

        <DashboardCard
          title="🐧 Kali Linux Academy"
          description="Learn Linux from Beginner to Professional"
        />

        <DashboardCard
          title="🛡️ SOC Analyst"
          description="Blue Team Learning Path"
        />

        <DashboardCard
          title="🇬🇧 English Academy"
          description="Improve Technical English"
        />

        <DashboardCard
          title="💼 Jobs & Internships"
          description="Latest Cyber Security Opportunities"
        />
      </div>
    </>
  );
}

export default Home;