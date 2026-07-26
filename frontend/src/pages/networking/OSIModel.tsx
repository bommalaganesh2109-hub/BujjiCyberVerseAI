import LessonCard from "../../components/LessonCard";
import QuizCard from "../../components/QuizCard";

function OSIModel() {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold text-cyan-400">
        📘 OSI Model
      </h1>

      <p className="mt-3 text-gray-400">
        Learn the seven layers of the OSI Model step by step.
      </p>

      <div className="mt-8 space-y-4">

  <LessonCard
  title="7️⃣ Application Layer"
  description="This layer is used by applications like Web Browsers, Email and FTP."
  protocols={["HTTP", "HTTPS", "FTP", "SMTP", "DNS"]}
  example="When you open google.com in your browser, the Application Layer sends an HTTP/HTTPS request to the web server."
/>

  <LessonCard
  title="6️⃣ Presentation Layer"
  description="Responsible for Encryption, Compression and Data Formatting."
  protocols={["SSL/TLS", "JPEG", "PNG", "MPEG"]}
  example="When HTTPS encrypts data before sending it across the network, the Presentation Layer helps with data encryption and formatting."
/>

  <LessonCard
  title="5️⃣ Session Layer"
  description="Establishes, manages and terminates communication sessions."
  protocols={["NetBIOS", "RPC", "PPTP"]}
  example="When a user logs into an online service, the Session Layer helps establish and maintain the communication session between the devices."
/>

<LessonCard
  title="4️⃣ Transport Layer"
  description="Provides reliable communication between devices and controls how data is delivered."
  protocols={["TCP", "UDP"]}
  example="When you watch a video or open a website, the Transport Layer helps divide data into smaller segments and delivers them between devices."
/>

<LessonCard
  title="3️⃣ Network Layer"
  description="Responsible for logical addressing and routing packets between different networks."
  protocols={["IPv4", "IPv6", "ICMP", "IPsec"]}
  example="When you send data to a website, the Network Layer uses IP addresses to determine where the packets should travel."
/>

<LessonCard
  title="2️⃣ Data Link Layer"
  description="Responsible for node-to-node delivery, MAC addressing, and detecting errors in data frames."
  protocols={["Ethernet", "Wi-Fi", "ARP", "PPP"]}
  example="When your laptop communicates with a device on the same local network, the Data Link Layer uses MAC addresses to identify the devices."
/>

<LessonCard
  title="1️⃣ Physical Layer"
  description="Responsible for transmitting raw bits through physical media such as cables, fiber, and radio signals."
  protocols={["Ethernet", "Fiber Optic", "Wi-Fi", "Bluetooth"]}
  example="When you connect your laptop using an Ethernet cable, the Physical Layer carries the actual electrical signals representing the data."
/>

</div>

<div className="mt-10">
  <QuizCard
    question="Which OSI Layer is responsible for routing packets between different networks?"
    options={[
      "Application Layer",
      "Transport Layer",
      "Network Layer",
      "Physical Layer",
    ]}

   correctAnswer="Network Layer"

  />
</div>

    </div>
  );
}

export default OSIModel;