export interface ISport {
  _id: string;
  id: string;
  nom: string;
  pays_principal: string;
  nombre_joueurs: number;
  olympique: boolean;
  categorie: string;
  disciplines: [];
  date_creation: string;
  championnat_populaire: boolean;
  photo: string;
}

// Interface pour affichage
export interface ISportProduit extends ISport {}
