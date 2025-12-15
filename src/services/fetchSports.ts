import axios from "axios";
import type { ISport } from "../models/sport.model";

const API_BASE = "http://localhost:3000/api/sports";

// Helper pour obtenir les headers avec le token
const getHeaders = (token?: string) => {
  if (token) {
    return {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
  }
  
  return {};
};

// Récupérer tous les sports
export async function fetchSports(token?: string): Promise<ISport[]> {
  const resp = await axios.get<{ sports: ISport[] }>(
    `${API_BASE}/all`,
    getHeaders(token)
  );
  return resp.data.sports;
}

// Filtrer par pays
export async function fetchSportsByPays(pays: string, token?: string): Promise<ISport[]> {
  const resp = await axios.get<{ sports: ISport[] }>(
    `${API_BASE}/filtre/pays?pays=${encodeURIComponent(pays)}`,
    getHeaders(token)
  );
  return resp.data.sports;
}

// Filtrer par nom de sport
export async function fetchSportsByName(sport: string, token?: string): Promise<ISport[]> {
  const resp = await axios.get<{ sports: ISport[] }>(
    `${API_BASE}/filtre/sports?sport=${encodeURIComponent(sport)}`,
    getHeaders(token)
  );
  return resp.data.sports;
}

// Ajouter un sport
export const addSport = async (sport: ISport, token?: string) => {
  const res = await axios.post(
    `${API_BASE}/add`,
    { sport },
    getHeaders(token)
  );
  return res.data.sport;
};

// Mettre à jour un sport
export const updateSport = async (sport: ISport, token?: string) => {
  const res = await axios.put(
    `${API_BASE}/update`,
    { sport },
    getHeaders(token)
  );
  return res.data.sport;
};

// Supprimer un sport
export const deleteSport = async (id: string, token?: string) => {
  await axios.delete(
    `${API_BASE}/delete/${id}`,
    getHeaders(token)
  );
};