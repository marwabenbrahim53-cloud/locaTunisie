import { logements } from "../../data/logements";
import LogementCard from "../../components/LogementCard";

export default function Logements() {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {logements.map((logement) => (
        <LogementCard
          key={logement.id}
          logement={logement}
        />
      ))}
    </div>
  );
}