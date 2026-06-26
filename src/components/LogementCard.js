import Link from "next/link";

export default function LogementCard({ logement }) {
  return (
    <div className="border rounded-lg overflow-hidden shadow-md bg-white">

      <img
        src={logement.image}
        alt={logement.nom}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">

        <h2 className="text-xl font-bold mb-2">
          {logement.nom}
        </h2>

        <p className="text-gray-600 mb-2">
          {logement.description}
        </p>

        <p className="text-green-600 font-bold mb-4">
          {logement.prix} DT / nuit
        </p>

        <Link
          href={`/logements/${logement.id}`}
          className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
        >
          Voir détails
        </Link>

      </div>
    </div>
  );
}