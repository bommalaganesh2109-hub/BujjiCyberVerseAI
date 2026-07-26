import OSIModel from "../pages/networking/OSIModel";
import TCPIP from "../pages/networking/TCPIP";
import IPAddressing from "../pages/networking/IPAddressing";
import PortsProtocols from "../pages/networking/PortsProtocols";

import DNS from "../pages/networking/DNS";
import DHCP from "../pages/networking/DHCP";
import Routing from "../pages/networking/Routing";
import Switching from "../pages/networking/Switching";
import NAT from "../pages/networking/NAT";
import VLAN from "../pages/networking/VLAN";
import VPN from "../pages/networking/VPN";
import Firewalls from "../pages/networking/Firewalls";
import NetworkDevices from "../pages/networking/NetworkDevices";
import PacketFlow from "../pages/networking/PacketFlow";
import Subnetting from "../pages/networking/Subnetting";
import Wireshark from "../pages/networking/Wireshark";
import PacketTracerLabs from "../pages/networking/PacketTracerLabs";
import NetworkSecurity from "../pages/networking/NetworkSecurity";

export const networkingRoutes = [
  { path: "/networking/osi-model", element: <OSIModel /> },
  { path: "/networking/tcpip", element: <TCPIP /> },
  { path: "/networking/ip-addressing", element: <IPAddressing /> },
  { path: "/networking/ports-protocols", element: <PortsProtocols /> },

  { path: "/networking/dns", element: <DNS /> },
  { path: "/networking/dhcp", element: <DHCP /> },
  { path: "/networking/routing", element: <Routing /> },
  { path: "/networking/switching", element: <Switching /> },
  { path: "/networking/nat", element: <NAT /> },
  { path: "/networking/vlan", element: <VLAN /> },
  { path: "/networking/vpn", element: <VPN /> },
  { path: "/networking/firewalls", element: <Firewalls /> },
  { path: "/networking/network-devices", element: <NetworkDevices /> },
  { path: "/networking/packet-flow", element: <PacketFlow /> },
  { path: "/networking/subnetting", element: <Subnetting /> },
  { path: "/networking/wireshark", element: <Wireshark /> },
  { path: "/networking/packet-tracer-labs", element: <PacketTracerLabs /> },
  { path: "/networking/network-security", element: <NetworkSecurity /> },
];