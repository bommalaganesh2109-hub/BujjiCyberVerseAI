
import { useContext } from "react";
import { UserProgressContext } from "../context/UserProgressContext";

import Header from "../components/Header";
import DashboardCard from "../components/DashboardCard";
import ProgressCard from "../components/ProgressCard";
import AchievementCard from "../components/AchievementCard";
import DailyMissionCard from "../components/DailyMissionCard";
import { initialDailyMissions } from "../data/DailyMissions";
import StatsCard from "../components/StatsCard";
import ContinueLearningCard from "../components/ContinueLearningCard";
import LearningStatsCard from "../components/LearningStatsCard";
import LearningPathCard from "../components/LearningPathCard";
import { learningPaths } from "../data/learningPaths";
import QuickActionsCard from "../components/QuickActionsCard";
import RecentActivityCard from "../components/RecentActivityCard";
import { recentActivities } from "../data/recentActivities";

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

      
<div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">

  <StatsCard
    icon="⭐"
    title="Current Level"
    value={level}
  />

  <StatsCard
    icon="⚡"
    title="Total XP"
    value={xp}
  />

  <StatsCard
    icon="🔥"
    title="Daily Streak"
    value={`${streak} Days`}
  />

  <StatsCard
    icon="🎯"
    title="Daily Goal"
    value="5 Lessons"
  />

</div>

<ContinueLearningCard
  title="Networking Fundamentals"
  progress={35}
/>

<h2 className="mt-8 mb-4 text-2xl font-bold text-cyan-400">
  📚 Learning Paths
</h2>

<div className="grid gap-4 md:grid-cols-2">
  {learningPaths.map((path) => (
    <LearningPathCard
      key={path.id}
      title={path.title}
      progress={path.progress}
      color={path.color}
    />
  ))}
</div>

      <ProgressCard
  level={level}
  xp={xp}
  maxXp={500}
  streak={streak}
/>

<QuickActionsCard />


      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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

     <RecentActivityCard
  activities={recentActivities}
/>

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

<LearningStatsCard
  lessons={3}
  quizzes={2}
  achievements={2}
/>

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