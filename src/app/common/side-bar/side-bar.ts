import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PlayersService } from '../../services/players.service';
import { PlayerCardComponent } from '../player-card/player-card.component';
import { Player } from '../../services/players.service';

@Component({
  selector: 'app-side-bar',
  imports: [CommonModule, FormsModule],
  templateUrl: './side-bar.html',
  styleUrl: './side-bar.css',
  host: {
    class: 'flex flex-row h-full w-full',
  },
})
export class SideBar {
  selectedView = signal<string>('dashboard');
  sidebarOpen = signal<boolean>(true);

  // Players signals
  allPlayers;
  topPlayers;
  loading;
  error;

  // Lista view signals
  numJugadores = signal<number>(5);
  numEquipos = signal<number>(0);
  selectedPlayers = signal<Player[]>([]);
  displayPlayers = signal<Player[]>([]);
  filterText = signal<string>('');
  extraPlayers = signal<Player[]>([]);
  showAddPlayerDialog = signal<boolean>(false);
  newPlayerName = signal<string>('');

  constructor(private playersService: PlayersService) {
    this.allPlayers = this.playersService.players;
    this.topPlayers = this.playersService.getPlayersByRating(85);
    this.loading = this.playersService.loading;
    this.error = this.playersService.error;
  }

  selectView(view: string) {
    this.selectedView.set(view);
  }

  toggleSidebar() {
    this.sidebarOpen.update(v => !v);
  }

  onNumJugadoresChange() {
    const num = this.numJugadores();
    if (num > 0) {
      this.displayPlayers.set(this.allPlayers().slice(0, num));
    }
  }

  togglePlayerSelection(player: Player) {
    const selected = this.selectedPlayers();
    const index = selected.findIndex(p => p.id === player.id);

    if (index > -1) {
      this.selectedPlayers.set(selected.filter((_, i) => i !== index));
    } else {
      this.selectedPlayers.set([...selected, player]);
    }
  }

  removeChip(player: Player) {
    const selected = this.selectedPlayers();
    this.selectedPlayers.set(selected.filter(p => p.id !== player.id));
  }

  isPlayerSelected(player: Player): boolean {
    return this.selectedPlayers().some(p => p.id === player.id);
  }

  getFilteredPlayers() {
    const filter = this.filterText().toLowerCase();
    const playersToFilter = [...this.displayPlayers(), ...this.extraPlayers()];

    if (!filter) {
      return playersToFilter;
    }

    return playersToFilter.filter(player => {
      const searchFields = [
        player.name,
        player.club,
        player.liga,
        player.nationality,
        player.favoritePosition,
        player.rating.toString()
      ].join(' ').toLowerCase();

      return searchFields.includes(filter);
    });
  }

  openAddPlayerDialog() {
    this.showAddPlayerDialog.set(true);
    this.newPlayerName.set('');
  }

  closeAddPlayerDialog() {
    this.showAddPlayerDialog.set(false);
    this.newPlayerName.set('');
  }

  addExtraPlayer() {
    let name = this.newPlayerName().trim();
    if (!name) {
      const count = this.extraPlayers().length + 1;
      name = `Jugador Extra ${count}`;
    }

    const newPlayer: Player = {
      id: Math.max(...this.allPlayers().map(p => p.id), ...this.extraPlayers().map(p => p.id)) + 1,
      name: name,
      rating: 75,
      age: 0,
      nationality: 'N/A',
      club: 'N/A',
      liga: 'N/A',
      stats: {
        pace: 75,
        shooting: 75,
        passing: 75,
        dribbling: 75,
        defense: 75,
        physical: 75
      },
      favoritePosition: 'CM',
      alternatePositions: []
    };

    this.extraPlayers.set([...this.extraPlayers(), newPlayer]);
    this.closeAddPlayerDialog();
  }

  // Sorteo view signals
  generatedTeams = signal<Player[][]>([]);
  teamStats = signal<any[]>([]);

  generateTeams() {
    const players = this.selectedPlayers();
    if (players.length === 0) {
      alert('Por favor selecciona jugadores primero');
      return;
    }

    const numTeams = this.numEquipos() > 0 ? this.numEquipos() : 2;
    const teams: Player[][] = Array(numTeams).fill(null).map(() => []);

    // Ordenar jugadores por rating descendente
    const sortedPlayers = [...players].sort((a, b) => b.rating - a.rating);

    // Distribuir jugadores de forma equilibrada
    sortedPlayers.forEach((player, index) => {
      teams[index % numTeams].push(player);
    });

    this.generatedTeams.set(teams);
    this.calculateTeamStats(teams);
  }

  calculateTeamStats(teams: Player[][]) {
    const stats = teams.map((team, index) => {
      const totalRating = team.reduce((sum, player) => sum + player.rating, 0);
      const avgRating = totalRating / team.length;
      const avgPace = team.reduce((sum, player) => sum + player.stats.pace, 0) / team.length;
      const avgShooting = team.reduce((sum, player) => sum + player.stats.shooting, 0) / team.length;
      const avgPassing = team.reduce((sum, player) => sum + player.stats.passing, 0) / team.length;
      const avgDribbling = team.reduce((sum, player) => sum + player.stats.dribbling, 0) / team.length;
      const avgDefense = team.reduce((sum, player) => sum + player.stats.defense, 0) / team.length;
      const avgPhysical = team.reduce((sum, player) => sum + player.stats.physical, 0) / team.length;

      return {
        teamNumber: index + 1,
        players: team.length,
        totalRating,
        avgRating: avgRating.toFixed(1),
        avgPace: avgPace.toFixed(1),
        avgShooting: avgShooting.toFixed(1),
        avgPassing: avgPassing.toFixed(1),
        avgDribbling: avgDribbling.toFixed(1),
        avgDefense: avgDefense.toFixed(1),
        avgPhysical: avgPhysical.toFixed(1)
      };
    });

    this.teamStats.set(stats);
  }
}
