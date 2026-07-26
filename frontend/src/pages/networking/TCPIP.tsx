import LessonCard from "../../components/LessonCard";

function TCPIP() {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold text-cyan-400">
        🌐 TCP/IP Model
      </h1>

      <p className="mt-3 text-gray-400">
        Learn how devices communicate across networks using the TCP/IP Model.
      </p>

      <div className="mt-8">          
    <LessonCard
    title="4️⃣ Application Layer"
    description="Provides network services directly to applications such as web browsers, email, and file transfer."
    protocols={["HTTP", "HTTPS", "DNS", "FTP", "SMTP"]}
    example="When you open a website in your browser, the Application Layer uses protocols such as HTTP or HTTPS to communicate with the web server."
  />

<LessonCard
  title="3️⃣ Transport Layer"
  description="Provides end-to-end communication and controls how data is delivered between applications."
  protocols={["TCP", "UDP"]}
  example="When you open a website, the Transport Layer uses TCP or UDP to deliver data between your device and the destination server."
/>

<LessonCard
  title="2️⃣ Internet Layer"
  description="Responsible for logical addressing and routing packets between different networks."
  protocols={["IPv4", "IPv6", "ICMP", "IPsec"]}
  example="When your computer sends data to a server on another network, the Internet Layer uses IP addresses to determine where the packets should go."
/>

<LessonCard
  title="1️⃣ Network Access Layer"
  description="Responsible for delivering data over the local network using physical and data-link technologies."
  protocols={["Ethernet", "Wi-Fi", "ARP", "PPP"]}
  example="When your laptop sends data through Wi-Fi or an Ethernet cable, the Network Access Layer handles the local network transmission."
/>

</div>

    </div>
  );
}

export default TCPIP;