
import { useContext } from "react";
import { UserProgressContext } from "../context/UserProgressContext";

import Header from "../components/Header";
import DashboardCard from "../components/DashboardCard";
import ProgressCard from "../components/ProgressCard";
import AchievementCard from "../components/AchievementCard";
import DailyMissionCard from "../components/DailyMissionCard";
import { initialDailyMissions } from "../data/DailyMissions";

function Home() {

const context = useContext(UserProgressContext);

if (!context) {
  return <p>Loading...</p>;
}

const {
  progress,
  addXp,
} = context;

const { xp, level, streak } = progress;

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
      <h2 className="mt-10 mb-4 text-2xl font-bold text-cyan-400">
  🏆 Achievements
</h2>

<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
  <AchievementCard
    title="First 100 XP"
    unlocked={xp >= 100}
  />

  <AchievementCard
    title="Level 2"
    unlocked={level >= 2}
  />

  <AchievementCard
    title="Linux Beginner"
    unlocked={false}
  />
</div>

<h2 className="mt-10 mb-4 text-2xl font-bold text-cyan-400">
  📅 Daily Missions
</h2>

<div className="space-y-4">
  {initialDailyMissions.map((mission) => (
    <DailyMissionCard
      key={mission.id}
      title={mission.title}
      xp={mission.xp}
      completed={mission.completed}
      onComplete={() => addXp(mission.xp)}
    />
  ))}
</div>

    </>
  );
}

export default Home;