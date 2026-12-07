import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Album, Member, Song } from '../../shared/models/music.model';

@Injectable({
  providedIn: 'root',
})
export class Music {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/music';
  getMembers(): Observable<Member[]> {
    return this.http.get<any>(`${this.apiUrl}/members`).pipe(map((response) => response.data));
  }
  getAlbums(): Observable<Album[]> {
    return this.http.get<any>(`${this.apiUrl}/albums`).pipe(map((response) => response.data));
  }
  getAlbumById(id: number): Observable<Album> {
    return this.http.get<any>(`${this.apiUrl}/albums/${id}`).pipe(map((response) => response.data));
  }
  getSongs(): Observable<Song[]> {
    return this.http.get<any>(`${this.apiUrl}/songs`).pipe(map((response) => response.data));
  }
}
