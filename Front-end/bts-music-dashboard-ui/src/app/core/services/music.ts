
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Album, Member, Song } from '../../shared/models/music.model';

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

@Injectable({
  providedIn: 'root'
})
export class Music {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:3000/api/music';

  getMembers(): Observable<Member[]> {
    return this.http
      .get<ApiResponse<Member[]>>(`${this.apiUrl}/members`)
      .pipe(
        map(response => response.data)
      );
  }

  getAlbums(): Observable<Album[]> {
    return this.http
      .get<ApiResponse<Album[]>>(`${this.apiUrl}/albums`)
      .pipe(
        map(response => response.data)
      );
  }

  getAlbumById(id: number): Observable<Album> {
    return this.http
      .get<ApiResponse<Album>>(`${this.apiUrl}/albums/${id}`)
      .pipe(
        map(response => response.data)
      );
  }

  getSongs(): Observable<Song[]> {
    return this.http
      .get<ApiResponse<Song[]>>(`${this.apiUrl}/songs`)
      .pipe(
        map(response => response.data)
      );
  }
}
