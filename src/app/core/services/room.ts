import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root',
})
export class Room {
apiUrl = 'http://localhost:5000/api/rooms';

  constructor(private http: HttpClient) {}

  getRooms() {
    return this.http.get(this.apiUrl);
  }

  addRoom(data: any) {
    return this.http.post(this.apiUrl, data);
  }

  deleteRoom(id: string) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

}
