import { Link } from "react-router-dom";

const networkingTopics = [
  { title: "📘 OSI Model", path: "/networking/osi-model", description: "Understand the 7 layers of the OSI Model." },
  { title: "🌍 TCP/IP Model", path: "/networking/tcpip", description: "Learn how the Internet communicates." },
  { title: "🌐 IP Addressing", path: "/networking/ip-addressing", description: "IPv4, IPv6 and IP Classes." },
  { title: "🔌 Ports & Protocols", path: "/networking/ports-protocols", description: "Common ports used in Cyber Security." },
  { title: "🌎 DNS", path: "/networking/dns", description: "Domain Name System." },
  { title: "📡 DHCP", path: "/networking/dhcp", description: "Automatic IP Address Assignment." },
  { title: "🛣️ Routing", path: "/networking/routing", description: "Packet routing between networks." },
  { title: "🔀 Switching", path: "/networking/switching", description: "Layer 2 switching concepts." },
  { title: "🌐 NAT", path: "/networking/nat", description: "Network Address Translation." },
  { title: "🏢 VLAN", path: "/networking/vlan", description: "Virtual Local Area Networks." },
  { title: "🔒 VPN", path: "/networking/vpn", description: "Virtual Private Network." },
  { title: "🛡️ Firewalls", path: "/networking/firewalls", description: "Firewall concepts and filtering." },
  { title: "🖥️ Network Devices", path: "/networking/network-devices", description: "Routers, Switches, Hubs and more." },
  { title: "📦 Packet Flow", path: "/networking/packet-flow", description: "How packets travel across a network." },
  { title: "🧮 Subnetting", path: "/networking/subnetting", description: "Master subnet calculations." },
  { title: "🦈 Wireshark", path: "/networking/wireshark", description: "Packet analysis using Wireshark." },
  { title: "🧪 Packet Tracer Labs", path: "/networking/packet-tracer-labs", description: "Hands-on Cisco Packet Tracer labs." },
  { title: "🔐 Network Security", path: "/networking/network-security", description: "Secure network fundamentals." },
];

function Networking() {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold text-cyan-400">
        🌐 Networking Academy
      </h1>

      <p className="mt-3 text-gray-400">
        Learn Networking from Beginner to Professional for Cyber Security.
      </p>

      <div className="grid gap-6 mt-8 md:grid-cols-2 lg:grid-cols-3">
        {networkingTopics.map((topic) => (
          <Link
            key={topic.path}
            to={topic.path}
            className="block rounded-xl border border-gray-700 bg-gray-900 p-6 transition hover:border-cyan-400 hover:-translate-y-1"
          >
            <h2 className="text-xl font-bold text-cyan-400">
              {topic.title}
            </h2>

            <p className="mt-3 text-gray-400">
              {topic.description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Networking;