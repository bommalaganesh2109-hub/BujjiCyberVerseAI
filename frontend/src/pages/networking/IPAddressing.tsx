import LessonCard from "../../components/LessonCard";

function IPAddressing() {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold text-cyan-400">
        🌐 IP Addressing
      </h1>

      <p className="mt-3 text-gray-400">
        Learn how IP addresses identify devices and help data travel across networks.
      </p>

      <div className="mt-8 space-y-4">

        <LessonCard
          title="IPv4 Address"
          description="IPv4 is a 32-bit address system used to identify devices on a network."
          protocols={["IPv4", "ICMP", "DHCP"]}
          example="Your laptop may receive an IPv4 address such as 192.168.1.10 from your home router."
        />

        <LessonCard
  title="Private IP Address"
  description="A private IP address is used inside a local network and is not directly reachable from the public Internet."
  protocols={["192.168.x.x", "10.x.x.x", "172.16.x.x - 172.31.x.x"]}
  example="Your home Wi-Fi router may assign your laptop a private IP such as 192.168.1.10."
/>

<LessonCard
  title="Public IP Address"
  description="A public IP address identifies a device or network on the Internet and can be reachable from outside the local network."
  protocols={["IPv4", "IPv6", "ISP"]}
  example="Your home router usually has a public IP address assigned by your Internet Service Provider, while your laptop uses a private IP inside the home network."
/>

<LessonCard
  title="IPv4 vs IPv6"
  description="IPv4 uses 32-bit addresses, while IPv6 uses 128-bit addresses and provides a much larger address space."
  protocols={["IPv4", "IPv6"]}
  example="IPv4 can look like 192.168.1.10, while an IPv6 address can look like 2001:db8::1."
/>

<LessonCard
  title="MAC Address vs IP Address"
  description="A MAC address identifies a network interface on the local network, while an IP address is used for logical addressing and communication between networks."
  protocols={["MAC", "IPv4", "IPv6", "Ethernet"]}
  example="Your laptop can have a MAC address such as 00:1A:2B:3C:4D:5E and a local IP address such as 192.168.1.10."
/>

<LessonCard
  title="IP Address Classes"
  description="IPv4 addresses were traditionally divided into Classes A, B, C, D, and E based on their address ranges and intended use."
  protocols={["Class A", "Class B", "Class C", "Class D", "Class E"]}
  example="A traditional Class C network uses addresses from 192.0.0.0 to 223.255.255.255, commonly associated with smaller networks."
/>

<LessonCard
  title="Subnet Mask"
  description="A subnet mask determines which part of an IPv4 address represents the network and which part represents the host."
  protocols={["255.255.255.0", "/24", "/16", "/8"]}
  example="For 192.168.1.10 with subnet mask 255.255.255.0, the network is 192.168.1.0 and the host is 10."
/>

<LessonCard
  title="CIDR Notation"
  description="CIDR notation represents an IP address together with the number of network bits using a slash followed by a prefix length."
  protocols={["/8", "/16", "/24", "/30"]}
  example="192.168.1.10/24 means the first 24 bits identify the network and the remaining 8 bits are available for hosts."
/>

<LessonCard
  title="Default Gateway"
  description="A default gateway is the device, usually a router, that forwards traffic from a local network to other networks."
  protocols={["Gateway", "Router", "IPv4", "IPv6"]}
  example="If your laptop has 192.168.1.10 and the router is 192.168.1.1, the router can act as the default gateway for Internet traffic."
/>

<LessonCard
  title="DHCP"
  description="DHCP automatically assigns IP addresses and other network configuration settings to devices on a network."
  protocols={["DHCP", "UDP", "Port 67", "Port 68"]}
  example="When your laptop connects to Wi-Fi, your router can automatically provide an IP address such as 192.168.1.10 using DHCP."
/>

<LessonCard
  title="DNS — Domain Name System"
  description="DNS translates human-readable domain names into IP addresses so devices can locate servers on a network."
  protocols={["DNS", "UDP", "TCP", "Port 53"]}
  example="When you type google.com in your browser, DNS can translate the domain name into an IP address so your device can connect to Google's server."
/>

<LessonCard
  title="ARP — Address Resolution Protocol"
  description="ARP maps an IPv4 address to the MAC address of a device on the local network."
  protocols={["ARP", "IPv4", "MAC", "Ethernet"]}
  example="If your laptop wants to send data to 192.168.1.20 on the same network, ARP can discover the MAC address associated with that IP."
/>

<LessonCard
  title="Subnetting Basics"
  description="Subnetting divides a larger network into smaller logical networks, improving network organization, address management, and security."
  protocols={["Subnet", "Network ID", "Host ID", "CIDR"]}
  example="A 192.168.1.0/24 network can be divided into smaller /26 subnets, creating multiple smaller networks instead of one large network."
/>

<LessonCard
  title="Network ID & Host ID"
  description="An IPv4 address contains a network portion that identifies the network and a host portion that identifies a specific device within that network."
  protocols={["Network ID", "Host ID", "Subnet Mask", "CIDR"]}
  example="For 192.168.1.10/24, 192.168.1 is the network portion and 10 identifies the host within that network."
/>

<LessonCard
  title="Subnetting Example: /24 to /26"
  description="A /24 network has 256 total addresses. Dividing it into /26 creates 4 smaller subnets, each containing 64 total addresses."
  protocols={["/24", "/26", "64 Addresses", "4 Subnets"]}
  example="192.168.1.0/24 can be divided into 192.168.1.0/26, 192.168.1.64/26, 192.168.1.128/26, and 192.168.1.192/26."
/>

<LessonCard
  title="Usable Host Addresses"
  description="In a typical IPv4 subnet, the network address and broadcast address cannot be assigned to normal devices. The remaining addresses are usable host addresses."
  protocols={["Network Address", "Broadcast Address", "Usable Hosts"]}
  example="A /26 subnet has 64 total addresses. 1 is reserved for the network address and 1 for the broadcast address, leaving 62 usable host addresses."
/>

<LessonCard
  title="Subnet Range"
  description="A subnet range shows the network address, usable host addresses, and broadcast address belonging to a subnet."
  protocols={["Network Address", "First Host", "Last Host", "Broadcast"]}
  example="For 192.168.1.0/26, the network address is 192.168.1.0, usable hosts range from 192.168.1.1 to 192.168.1.62, and the broadcast address is 192.168.1.63."
/>

<LessonCard
  title="Broadcast Address"
  description="A broadcast address is used to send data to all devices within a specific IPv4 subnet."
  protocols={["Broadcast", "IPv4", "Subnet", "255"]}
  example="For the subnet 192.168.1.0/26, the broadcast address is 192.168.1.63. A packet sent to this address can reach all hosts in that subnet."
/>

<LessonCard
  title="Subnetting Formula"
  description="The number of usable host addresses in an IPv4 subnet can be calculated using 2^h - 2, where h is the number of host bits."
  protocols={["Host Bits", "2^h - 2", "Network Bits", "CIDR"]}
  example="For a /26 network, 6 bits remain for hosts. 2^6 - 2 = 62 usable host addresses."
/>

<LessonCard
  title="Subnetting Practice: /30"
  description="A /30 subnet contains 4 total IPv4 addresses, with 2 usable host addresses after reserving the network and broadcast addresses."
  protocols={["/30", "4 Addresses", "2 Usable Hosts"]}
  example="For 192.168.10.0/30, the network address is 192.168.10.0, usable hosts are 192.168.10.1 and 192.168.10.2, and the broadcast address is 192.168.10.3."
/>

<LessonCard
  title="IPv6 Addressing"
  description="IPv6 uses 128-bit addresses and was designed to provide a much larger address space than IPv4."
  protocols={["IPv6", "128-bit", "Hexadecimal", "IPv6 Address"]}
  example="An IPv6 address can look like 2001:db8:85a3::8a2e:370:7334. IPv6 provides a huge number of unique addresses for modern networks."
/>

      </div>
    </div>
  );
}

export default IPAddressing;