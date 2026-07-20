import Header from "../components/Header";
import DashboardCard from "../components/DashboardCard";
import ProgressCard from "../components/ProgressCard";

function Home() {
  return (
    <>
      <Header />

      <ProgressCard
  level={1}
  xp={120}
  maxXp={500}
  streak={3}
/>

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