export default function DetailsLogement({ logement }) {
  return (
    <div className="max-w-3xl mx-auto">

      <img
        src={logement.image}
        alt={logement.nom}
        className="w-full rounded-lg"
      />

      <h1 className="text-3xl font-bold mt-4">
        {logement.nom}
      </h1>

      <p className="mt-4">
        {logement.description}
      </p>

      <p className="mt-2 text-green-600 font-bold">
        {logement.prix} DT / nuit
      </p>

      <p className="mt-2">
        Catégorie : {logement.categorie}
      </p>

      <button className="mt-6 bg-orange-500 text-white px-6 py-3 rounded">
        Réserver
      </button>

    </div>
  );
}