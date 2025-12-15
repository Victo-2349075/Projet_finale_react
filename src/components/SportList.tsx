import { useEffect, useContext, useState, useMemo } from "react";
import { SportContext } from "../contexts/SportContext";
import { LoginContext } from "../contexts/LoginContext";
import type { ISportProduit } from "../models/sport.model";
import { fetchSports, fetchSportsByPays, fetchSportsByName } from "../services/fetchSports";
import SportItem from "./SportItem";

export default function SportList() {
  const { sports, setSports, setFormOuvert, setSportEdit } = useContext(SportContext);
  const { token } = useContext(LoginContext);
  const [filterPays, setFilterPays] = useState("");
  const [filterSport, setFilterSport] = useState("");
  const [allSports, setAllSports] = useState<ISportProduit[]>([]);

  useEffect(() => {
    fetchSports(token).then(data => {
      setSports(data);
      setAllSports(data);
    }).catch(console.error);
  }, [token]);

  const availableCountries = useMemo(() => {
    const countries = allSports.map(s => s.pays_principal);
    return Array.from(new Set(countries)).sort();
  }, [allSports]);

  const applyFilters = async () => {
    try {
      let results: ISportProduit[] = [];

      if (filterPays && filterSport) {
        const sportsByPays = await fetchSportsByPays(filterPays, token);
        results = sportsByPays.filter(s => 
          s.nom.toLowerCase().includes(filterSport.toLowerCase())
        );
      } else if (filterPays) {
        results = await fetchSportsByPays(filterPays, token);
      } else if (filterSport) {
        results = await fetchSportsByName(filterSport, token);
      } else {
        results = allSports;
      }

      setSports(results);
    } catch (error) {
      console.error("Erreur lors du filtrage:", error);
    }
  };

  useEffect(() => {
    applyFilters();
  }, [filterPays, filterSport]);

  const handleAjouter = () => {
    setSportEdit(null);
    setFormOuvert(true);
  };

  const handleReset = () => {
    setFilterPays("");
    setFilterSport("");
    setSports(allSports);
  };

  return (
    <div className="p-4 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">🏋️ Sports</h1>
          <button 
            onClick={handleAjouter} 
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg transition-colors"
          >
            Ajouter un sport
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">🔍 Filtres</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pays
              </label>
              <select
                value={filterPays}
                onChange={(e) => setFilterPays(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="">Tous les pays</option>
                {availableCountries.map((pays) => (
                  <option key={pays} value={pays}>
                    {pays}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom du sport
              </label>
              <input
                type="text"
                value={filterSport}
                onChange={(e) => setFilterSport(e.target.value)}
                placeholder="Rechercher un sport..."
                className="b-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            <div className="flex items-end">
              <button
                onClick={handleReset}
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium px-4 py-2 rounded-lg transition-colors"
              >
                Réinitialiser
              </button>
            </div>
          </div>
        </div>

        <div className="mb-4 text-sm text-gray-600">
          {sports.length} sport{sports.length > 1 ? 's' : ''} trouvé{sports.length > 1 ? 's' : ''}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {sports.length > 0 ? (
            sports.map((s: ISportProduit) => (
              <SportItem key={s._id} sport={s} />
            ))
          ) : (
            <div className="col-span-full text-center py-12 text-gray-500">
              Aucun sport trouvé avec ces critères
            </div>
          )}
        </div>
      </div>
    </div>
  );
}