import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RoomList } from './features/rooms/pages/room-list/room-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RoomList],
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('hotel-dashboard');
}
