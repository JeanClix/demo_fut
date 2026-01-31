import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Player } from '../../services/players.service';

@Component({
  selector: 'app-player-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:scale-105 w-full max-w-sm">
      <!-- Header with Rating -->
      <div class="bg-gradient-to-r from-yellow-500 to-orange-500 px-4 py-3 flex justify-between items-center">
        <div class="flex items-center gap-2">
          <span class="text-xl font-bold text-white">★</span>
          <span class="text-2xl font-bold text-white">{{ player.rating }}</span>
        </div>
        <span class="bg-black/50 px-3 py-1 rounded text-sm text-white font-bold">{{ player.favoritePosition }}</span>
      </div>

      <!-- Player Info -->
      <div class="p-4 text-white">
        <h3 class="text-xl font-bold mb-1">{{ player.name }}</h3>
        <div class="text-xs text-gray-400 space-y-1 mb-3">
          <p>{{ player.nationality }} · {{ player.club }}</p>
          <p>Age: {{ player.age }}</p>
        </div>

        <!-- Stats Grid -->
        <div class="grid grid-cols-3 gap-2 mb-3 bg-black/30 p-3 rounded">
          <div class="text-center">
            <div class="text-xl font-bold text-blue-400">{{ player.stats.pace }}</div>
            <div class="text-xs text-gray-400">PAC</div>
          </div>
          <div class="text-center">
            <div class="text-xl font-bold text-green-400">{{ player.stats.shooting }}</div>
            <div class="text-xs text-gray-400">SHO</div>
          </div>
          <div class="text-center">
            <div class="text-xl font-bold text-purple-400">{{ player.stats.passing }}</div>
            <div class="text-xs text-gray-400">PAS</div>
          </div>
          <div class="text-center">
            <div class="text-xl font-bold text-pink-400">{{ player.stats.dribbling }}</div>
            <div class="text-xs text-gray-400">DRI</div>
          </div>
          <div class="text-center">
            <div class="text-xl font-bold text-red-400">{{ player.stats.defense }}</div>
            <div class="text-xs text-gray-400">DEF</div>
          </div>
          <div class="text-center">
            <div class="text-xl font-bold text-yellow-400">{{ player.stats.physical }}</div>
            <div class="text-xs text-gray-400">PHY</div>
          </div>
        </div>

        <!-- Alternate Positions -->
        @if (player.alternatePositions.length > 0) {
          <div class="text-xs text-gray-300 bg-black/40 p-2 rounded">
            <p class="font-bold mb-1">Posiciones alternativas:</p>
            <div class="flex flex-wrap gap-1">
              @for (alt of player.alternatePositions; track alt.position) {
                <span class="bg-blue-600/60 px-2 py-1 rounded">{{ alt.position }} ({{ alt.chemistry }})</span>
              }
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: []
})
export class PlayerCardComponent {
  @Input() player!: Player;
}
