import { Component } from '@angular/core';

@Component({
  selector: 'app-inbox',
  standalone: true,
  template: `
    <div class="p-8">
      <h1 class="text-3xl font-bold mb-6">Inbox</h1>
      <div class="space-y-3">
        <div class="bg-white border rounded-lg p-4">
          <h3 class="font-bold">Message 1</h3>
          <p class="text-gray-600 text-sm">From: user@example.com</p>
          <p class="text-sm mt-2">Lorem ipsum dolor sit amet...</p>
        </div>
        <div class="bg-white border rounded-lg p-4">
          <h3 class="font-bold">Message 2</h3>
          <p class="text-gray-600 text-sm">From: another@example.com</p>
          <p class="text-sm mt-2">Consectetur adipiscing elit...</p>
        </div>
        <div class="bg-white border rounded-lg p-4">
          <h3 class="font-bold">Message 3</h3>
          <p class="text-gray-600 text-sm">From: contact@example.com</p>
          <p class="text-sm mt-2">Sed do eiusmod tempor...</p>
        </div>
      </div>
    </div>
  `,
})
export class InboxView {}
