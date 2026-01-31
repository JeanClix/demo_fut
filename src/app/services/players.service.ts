import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface AlternatePosition {
  position: string;
  chemistry: number;
}

export interface PlayerStats {
  pace: number;
  shooting: number;
  passing: number;
  dribbling: number;
  defense: number;
  physical: number;
}

export interface Player {
  id: number;
  name: string;
  rating: number;
  age: number;
  nationality: string;
  club: string;
  liga: string;
  stats: PlayerStats;
  favoritePosition: string;
  alternatePositions: AlternatePosition[];
}

export interface PlayersResponse {
  players: Player[];
}

@Injectable({
  providedIn: 'root'
})
export class PlayersService {
  private playersData = signal<Player[]>([]);
  private loadingState = signal(false);
  private errorState = signal<string | null>(null);

  // Public signals (readonly)
  readonly players = this.playersData.asReadonly();
  readonly loading = this.loadingState.asReadonly();
  readonly error = this.errorState.asReadonly();

  private mockPlayers: Player[] = [
    {
      id: 1,
      name: "Cristiano Ronaldo",
      rating: 94,
      age: 39,
      nationality: "Portugal",
      club: "Al Nassr",
      liga: "Saudi Pro League",
      stats: { pace: 89, shooting: 93, passing: 82, dribbling: 87, defense: 35, physical: 79 },
      favoritePosition: "ST",
      alternatePositions: [
        { position: "LW", chemistry: 95 },
        { position: "RW", chemistry: 95 },
        { position: "CF", chemistry: 90 }
      ]
    },
    {
      id: 2,
      name: "Lionel Messi",
      rating: 93,
      age: 36,
      nationality: "Argentina",
      club: "Inter Miami",
      liga: "MLS",
      stats: { pace: 85, shooting: 92, passing: 91, dribbling: 95, defense: 38, physical: 65 },
      favoritePosition: "RW",
      alternatePositions: [
        { position: "LW", chemistry: 92 },
        { position: "CAM", chemistry: 88 },
        { position: "ST", chemistry: 85 }
      ]
    },
    {
      id: 3,
      name: "Kylian Mbappé",
      rating: 91,
      age: 25,
      nationality: "France",
      club: "Paris Saint-Germain",
      liga: "Ligue 1",
      stats: { pace: 97, shooting: 89, passing: 80, dribbling: 91, defense: 38, physical: 78 },
      favoritePosition: "ST",
      alternatePositions: [
        { position: "LW", chemistry: 93 },
        { position: "RW", chemistry: 93 },
        { position: "CF", chemistry: 88 }
      ]
    },
    {
      id: 4,
      name: "Erling Haaland",
      rating: 90,
      age: 23,
      nationality: "Norway",
      club: "Manchester City",
      liga: "Premier League",
      stats: { pace: 94, shooting: 94, passing: 68, dribbling: 80, defense: 45, physical: 89 },
      favoritePosition: "ST",
      alternatePositions: [
        { position: "CF", chemistry: 92 },
        { position: "LW", chemistry: 82 },
        { position: "RW", chemistry: 82 }
      ]
    },
    {
      id: 5,
      name: "Kevin De Bruyne",
      rating: 89,
      age: 32,
      nationality: "Belgium",
      club: "Manchester City",
      liga: "Premier League",
      stats: { pace: 76, shooting: 86, passing: 93, dribbling: 87, defense: 61, physical: 76 },
      favoritePosition: "CAM",
      alternatePositions: [
        { position: "CM", chemistry: 95 },
        { position: "RW", chemistry: 88 },
        { position: "LW", chemistry: 88 }
      ]
    },
    {
      id: 6,
      name: "Vinícius Júnior",
      rating: 88,
      age: 23,
      nationality: "Brazil",
      club: "Real Madrid",
      liga: "La Liga",
      stats: { pace: 96, shooting: 82, passing: 79, dribbling: 91, defense: 40, physical: 80 },
      favoritePosition: "LW",
      alternatePositions: [
        { position: "RW", chemistry: 90 },
        { position: "LM", chemistry: 92 },
        { position: "ST", chemistry: 85 }
      ]
    },
    {
      id: 7,
      name: "Gianluigi Donnarumma",
      rating: 86,
      age: 25,
      nationality: "Italy",
      club: "Paris Saint-Germain",
      liga: "Ligue 1",
      stats: { pace: 45, shooting: 40, passing: 55, dribbling: 43, defense: 69, physical: 89 },
      favoritePosition: "GK",
      alternatePositions: []
    },
    {
      id: 8,
      name: "Sergio Ramos",
      rating: 85,
      age: 37,
      nationality: "Spain",
      club: "Sevilla",
      liga: "La Liga",
      stats: { pace: 72, shooting: 65, passing: 76, dribbling: 65, defense: 91, physical: 85 },
      favoritePosition: "CB",
      alternatePositions: [
        { position: "RB", chemistry: 88 },
        { position: "LB", chemistry: 78 }
      ]
    },
    {
      id: 9,
      name: "Rodri",
      rating: 87,
      age: 27,
      nationality: "Spain",
      club: "Manchester City",
      liga: "Premier League",
      stats: { pace: 68, shooting: 71, passing: 89, dribbling: 83, defense: 86, physical: 81 },
      favoritePosition: "CM",
      alternatePositions: [
        { position: "CAM", chemistry: 87 },
        { position: "CDM", chemistry: 92 },
        { position: "CB", chemistry: 78 }
      ]
    },
    {
      id: 10,
      name: "Jude Bellingham",
      rating: 84,
      age: 20,
      nationality: "England",
      club: "Real Madrid",
      liga: "La Liga",
      stats: { pace: 86, shooting: 76, passing: 80, dribbling: 80, defense: 75, physical: 87 },
      favoritePosition: "CM",
      alternatePositions: [
        { position: "CAM", chemistry: 82 },
        { position: "CDM", chemistry: 85 },
        { position: "LM", chemistry: 78 }
      ]
    }
  ];

  constructor(private http: HttpClient) {
    this.loadPlayers();
  }

  private loadPlayers() {
    this.loadingState.set(true);
    // Cargar desde archivo
    this.http.get<PlayersResponse>('players.json').subscribe({
      next: (response) => {
        this.playersData.set(response.players);
        this.loadingState.set(false);
      },
      error: (err) => {
        console.error('Error cargando JSON, usando datos mock:', err);
        this.playersData.set(this.mockPlayers);
        this.loadingState.set(false);
      }
    });
  }

  getPlayerById(id: number) {
    return computed(() => this.playersData().find(p => p.id === id));
  }

  getPlayersByRating(minRating: number) {
    return computed(() => this.playersData().filter(p => p.rating >= minRating));
  }

  getPlayersByPosition(position: string) {
    return computed(() =>
      this.playersData().filter(p =>
        p.favoritePosition === position ||
        p.alternatePositions.some(ap => ap.position === position)
      )
    );
  }

  getPlayersByClub(club: string) {
    return computed(() => this.playersData().filter(p => p.club === club));
  }

  getPlayersByNationality(nationality: string) {
    return computed(() => this.playersData().filter(p => p.nationality === nationality));
  }
}
