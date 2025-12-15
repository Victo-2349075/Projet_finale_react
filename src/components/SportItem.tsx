import { useContext } from "react";
import type { ISportProduit } from "../models/sport.model";
import { SportContext } from "../contexts/SportContext";
import { LoginContext } from "../contexts/LoginContext";
import { deleteSport } from "../services/fetchSports";

export default function SportItem({ sport }: { sport: ISportProduit }) {
  const { setFormOuvert, setSportEdit, sports, setSports } = useContext(SportContext);
  const { token } = useContext(LoginContext);

  const handleEdit = () => {
    setSportEdit(sport);
    setFormOuvert(true);
  };

  const handleDelete = async () => {
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer ${sport.nom} ?`)) {
      try {
        await deleteSport(sport._id, token);
        setSports(sports.filter(s => s._id !== sport._id));
      } catch (error) {
        console.error("Erreur lors de la suppression:", error);
        alert("Erreur lors de la suppression du sport");
      }
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden">
      <div className="h-48 flex items-center justify-center bg-gray-100 p-4">
        <img src={sport.photo} alt={sport.nom} className="max-h-full max-w-full object-contain" />
      </div>
      <div className="p-4">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{sport.nom}</h3>
        <p className="text-sm text-gray-600 mb-3">{sport.pays_principal} • {sport.nombre_joueurs} joueur(s)</p>
        <div className="flex justify-between items-center gap-2">
          <button 
            onClick={handleEdit} 
            className="text-indigo-600 hover:underline text-sm font-medium"
          >
            Modifier
          </button>
          <button 
            onClick={handleDelete}
            className="text-red-600 hover:text-red-800 transition-colors"
            title="Supprimer"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-5 w-5" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" 
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}