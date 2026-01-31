import { Component } from '@angular/core';

@Component({
  selector: 'app-kanban',
  standalone: true,
  template: `
    <div class="p-8">
      <h1 class="text-3xl font-bold mb-6">Kanban</h1>
      <div class="grid grid-cols-3 gap-4">
        <div class="bg-white border rounded-lg p-4">
          <h3 class="font-bold mb-4">To Do</h3>
          <div class="space-y-2">
            <div class="bg-gray-100 p-3 rounded">Task 1</div>
            <div class="bg-gray-100 p-3 rounded">Task 2</div>
          </div>
        </div>
        <div class="bg-white border rounded-lg p-4">
          <h3 class="font-bold mb-4">In Progress</h3>
          <div class="space-y-2">
            <div class="bg-yellow-100 p-3 rounded">Task 3</div>
          </div>
        </div>
        <div class="bg-white border rounded-lg p-4">
          <h3 class="font-bold mb-4">Done</h3>
          <div class="space-y-2">
            <div class="bg-green-100 p-3 rounded">Task 4</div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class KanbanView {}
