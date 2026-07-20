import Header from "../components/Header";
import DashboardCard from "../components/DashboardCard";
import Sidebar from "../components/Sidebar";
import MainLayout from "../layouts/MainLayout";

function Dashboard() {
  return (
    <MainLayout>
      <Sidebar />

      <div className="flex-1 p-8">
        <Header />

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
      </div>
    </MainLayout>
  );
}

export default Dashboard;