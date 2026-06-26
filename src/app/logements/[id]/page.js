import { logements } from "../../../data/logements";
import DetailsLogement from "../../../components/DetailsLogement";

export default async function Page({ params }) {

  const { id } = await params;

  const logement = logements.find(
    (l) => l.id === Number(id)
  );

  if (!logement) {
    return <h1>Logement introuvable</h1>;
  }

  return (
    <DetailsLogement logement={logement} />
  );
}