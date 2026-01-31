import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { SideBar } from "./common/side-bar/side-bar";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SideBar, HttpClientModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
  host: {
    class: 'h-screen w-screen block',
  }
})
export class App {
  protected readonly title = signal('fut-5');
}
