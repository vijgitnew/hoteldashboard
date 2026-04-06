import { Component } from '@angular/core';
import { Room } from '../../../../core/services/room';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-room-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './room-list.html',
  styleUrl: './room-list.css',
})
export class RoomList {
 rooms: any[] = [];

  newRoom = {
    roomNumber: '',
    type: '',
    price: ''
  };

  constructor(private roomService: Room) {}

  ngOnInit() {
    this.loadRooms();
  }

  loadRooms() {
    this.roomService.getRooms().subscribe((data: any) => {
      this.rooms = data;
    });
  }

  addRoom() {
    this.roomService.addRoom(this.newRoom).subscribe(() => {
      this.loadRooms();
    });
  }

  deleteRoom(id: string) {
    this.roomService.deleteRoom(id).subscribe(() => {
      this.loadRooms();
    });
  }

}
