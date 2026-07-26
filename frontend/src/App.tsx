import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Sidebar from "./components/Sidebar";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import KaliLinux from "./pages/KaliLinux";
import Networking from "./pages/Networking";
import SOC from "./pages/SOC";
import Python from "./pages/Python";
import English from "./pages/English";
import Labs from "./pages/Labs";
import Jobs from "./pages/Jobs";
import OSIModel from "./pages/networking/OSIModel";
import TCPIP from "./pages/networking/TCPIP";
import IPAddressing from "./pages/networking/IPAddressing";
import PortsProtocols from "./pages/networking/PortsProtocols";

function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Sidebar />

        <div className="flex-1 p-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/kali-linux" element={<KaliLinux />} />
            <Route path="/networking" element={<Networking />} />
            <Route path="/networking/osi-model" element={<OSIModel />} />
            <Route path="/networking/tcp-ip" element={<TCPIP />} />
            <Route path="/networking/ip-addressing" element={<IPAddressing />} />
            <Route path="/networking/ports-protocols" element={<PortsProtocols />} />
            <Route path="/soc" element={<SOC />} />
            <Route path="/python" element={<Python />} />
            <Route path="/english" element={<English />} />
            <Route path="/labs" element={<Labs />} />
            <Route path="/jobs" element={<Jobs />} />
          </Routes>
        </div>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;