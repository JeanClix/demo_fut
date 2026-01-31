import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: `
    <div class="p-8">
      <h1 class="text-3xl font-bold mb-6">Dashboard</h1>
      <div class="grid grid-cols-3 gap-4">
        <div class="bg-blue-100 p-6 rounded-lg">
          <p class="text-sm text-gray-600">Metric 1</p>
          <p class="text-2xl font-bold">1,234</p>
        </div>
        <div class="bg-green-100 p-6 rounded-lg">
          <p class="text-sm text-gray-600">Metric 2</p>
          <p class="text-2xl font-bold">5,678</p>
        </div>
        <div class="bg-purple-100 p-6 rounded-lg">
          <p class="text-sm text-gray-600">Metric 3</p>
          <p class="text-2xl font-bold">9,012</p>
        </div>
      </div>
    </div>
  `,
})
export class DashboardView {}
