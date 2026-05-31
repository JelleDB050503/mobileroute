// ============================================================
//  Locatie
// ============================================================
export interface GeoLocatie {
  lat: number;
lon: number;
}

// ============================================================
//  Literair punt
// ============================================================
export type PuntCategorie =
| 'roman'
| 'poëzie'
| 'toneel'
| 'essay'
| 'historisch';

export interface LiterairPunt {
id: string;
naam: string;
auteur: string;
beschrijving: string;
citaat: string;
adres: string;
locatie: GeoLocatie;
afbeeldingUrl: string;
categorie: PuntCategorie;
jaar: number;
}

// ============================================================
//  Gebruiker (Firebase Auth + Firestore profiel)
// ============================================================
export interface GebruikerProfiel {
uid: string;
naam: string;
email: string;
aangemeldOp: string;
}

// ============================================================
//  Bezoek (log per gebruiker per punt)
// ============================================================
export interface Bezoek {
id?: string;
gebruikerId: string;
puntId: string;
timestamp: string;
fotoUrl?: string;
}

// ============================================================
//  Redux state shapes
// ============================================================
export interface FavorietenState {
items: LiterairPunt[];
}

export interface BezochtState {
puntIds: string[];
}

export interface ThemaState { // ← nieuw
isDonker: boolean;
}

export interface RootState {
favorieten: FavorietenState;
bezocht: BezochtState;
thema: ThemaState; // ← nieuw
}

// ============================================================
//  Navigatie param-lijsten
// ============================================================
export type AuthStackParamList = {
Login: undefined;
Register: undefined;
};

export type PuntenStackParamList = {
PuntenLijst: undefined;
PuntDetail: { puntId: string };
Route: { puntId: string };
Camera: { puntId: string };
};

export type MainTabParamList = {
Kaart: undefined;
Punten: undefined;
Favorieten: undefined;
Instellingen: undefined;
};

export type InstellingenDrawerParamList = {
Profiel: undefined;
Voortgang: undefined;
OverDeApp: undefined;
};