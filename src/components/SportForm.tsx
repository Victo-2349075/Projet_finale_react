import { useContext, useState, useEffect } from "react";
import { SportContext } from "../contexts/SportContext";
import { LoginContext } from "../contexts/LoginContext";
import type { ISportProduit } from "../models/sport.model";
import { addSport, updateSport } from "../services/fetchSports";

export default function SportForm() {
  const { formOuvert, setFormOuvert, sportEdit, setSports, sports } = useContext(SportContext);
  const { token } = useContext(LoginContext);

  const [formData, setFormData] = useState<Partial<ISportProduit>>({
    _id: "",
    nom: "",
    pays_principal: "",
    nombre_joueurs: 1,
    categorie: "",
    olympique: false,
    championnat_populaire: false,
    disciplines: [],
    date_creation: "",
    photo: ""
  });

  const [error, setError] = useState("");

  useEffect(() => {
    if (sportEdit) setFormData(sportEdit);
  }, [sportEdit]);

  if (!formOuvert) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : name === "nombre_joueurs"
          ? Number(value)
          : name === "disciplines"
          ? value.split(",").map(d => d.trim())
          : value
    }));
  };

  const handleSubmit = async () => {
    if (
      !formData.nom ||
      !formData.pays_principal ||
      !formData.categorie ||
      !formData.nombre_joueurs ||
      !formData.photo ||
      !formData.date_creation ||
      !formData.disciplines?.length
    ) {
      setError("Tous les champs obligatoires doivent être remplis");
      return;
    }

    setError("");

    if (sportEdit && formData._id) {
      await updateSport(formData as ISportProduit, token);
      setSports(sports.map(s => (s._id === formData._id ? formData as ISportProduit : s)));
    } else {
      const newSport = await addSport(formData as ISportProduit, token);
      setSports([...sports, newSport]);
    }

    setFormOuvert(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-center justify-center">
      <div className="bg-blue rounded-lg p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">
          {sportEdit ? "Modifier un sport" : "Ajouter un sport"}
        </h2>

        {error && <p className="text-red-600 mb-2">{error}</p>}

        <input name="nom" value={formData.nom} onChange={handleChange} placeholder="Nom" className="b-full mb-2 p-2 border rounded" />
        <input name="pays_principal" value={formData.pays_principal} onChange={handleChange} placeholder="Pays principal" className="b-full mb-2 p-2 border rounded" />
        <input type="number" name="nombre_joueurs" value={formData.nombre_joueurs} onChange={handleChange} placeholder="Nombre de joueurs" className="b-full mb-2 p-2 border rounded" />
        <input name="categorie" value={formData.categorie} onChange={handleChange} placeholder="Catégorie" className="b-full mb-2 p-2 border rounded" />
        <input name="disciplines" value={formData.disciplines?.join(",")} onChange={handleChange} placeholder="Disciplines (séparées par des virgules)" className="b-full mb-2 p-2 border rounded" />
        <input name="date_creation" value={formData.date_creation} onChange={handleChange} placeholder="Date de création (YYYY-MM-DD)" className="b-full mb-2 p-2 border rounded" />
        <label className="flex items-center gap-2 mb-2">
          <input type="checkbox" name="olympique" checked={formData.olympique} onChange={handleChange} />
          Olympique
        </label>
        <label className="flex items-center gap-2 mb-2">
          <input type="checkbox" name="championnat_populaire" checked={formData.championnat_populaire} onChange={handleChange} />
          Championnat populaire
        </label>
        <input name="photo" value={formData.photo} onChange={handleChange} placeholder="URL photo" className="b-full mb-2 p-2 border rounded" />

        <div className="flex justify-end gap-2 mt-4">
          <button onClick={() => setFormOuvert(false)} className="px-4 py-2 bg-gray-300 rounded">Annuler</button>
          <button onClick={handleSubmit} className="px-4 py-2 bg-blue-600 text-white rounded">{sportEdit ? "Modifier" : "Ajouter"}</button>
        </div>
      </div>
    </div>
  );
}