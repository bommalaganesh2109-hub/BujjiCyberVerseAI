import LessonCard from "../../components/LessonCard";
import { portsProtocolsData } from "../../data/PortsProtocolsData";
function PortsProtocols() {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold text-cyan-400">
        🔌 Ports & Protocols
      </h1>

      <p className="mt-3 text-gray-400">
        Learn the most common networking ports and protocols used in Cyber Security.
      </p>

      <div className="mt-8 space-y-4">
  {portsProtocolsData.map((lesson) => (
    <LessonCard
      key={lesson.title}
      title={lesson.title}
      description={lesson.description}
      protocols={lesson.protocols}
      example={lesson.example}
    />
  ))}
</div>
    </div>
  );
}

export default PortsProtocols;