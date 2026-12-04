import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Album, Song } from '../../shared/models/music.model';
import { FormsModule } from '@angular/forms';
import { Music } from '../../core/services/music';
@Component({
  imports: [CommonModule,FormsModule],
  standalone: true,
  selector: 'app-albums',
  styleUrl: './albums.scss',
  templateUrl: './albums.html',
})
export class Albums implements OnInit {
  private music = inject(Music);
  albums: Album[] = [];
  selectedAlbum: Album | null = null;
  currentSong: Song | null = null;
  isPlaying = false;
  searchText = '';
  favorites: number[] = [];
  isLoading = false;
  errorMessage = '';
  ngOnInit(): void {
    this.loadAlbums();
  }
  loadAlbums(): void {
    this.isLoading = true;
    this.music.getAlbums().subscribe({
      next: (response) => {
        this.albums = response;
        this.selectedAlbum = this.albums[0] ?? null;
        this.isLoading = false;
      },

      error: (error) => {
        this.errorMessage = 'Unable to load albums';
        this.isLoading = false;
      }
    });

  }
  get filteredAlbums(): Album[] {
    const search = this.searchText.toLowerCase().trim();
    if (!search) {
      return this.albums;
    }
    return this.albums.filter(album =>
      album.name.toLowerCase().includes(search) ||
      album.songs.some(song =>
        song.title.toLowerCase().includes(search)
      )

    );

  }

  selectAlbum(album: Album): void {
    this.selectedAlbum = album;
    this.currentSong = null;
    this.isPlaying = false;
  }
  playSong(song: Song): void {
    if (this.currentSong?.id === song.id) {
      this.isPlaying = !this.isPlaying;
      return;
    }
    this.currentSong = song;
    this.isPlaying = true;
  }
  toggleFavorite(song: Song): void {
    if (this.favorites.includes(song.id)) {
      this.favorites = this.favorites.filter(
        id => id !== song.id
      );

    } else {

      this.favorites = [
        ...this.favorites,
        song.id
      ];

    }

  }
  isFavorite(song: Song): boolean {
    return this.favorites.includes(song.id);
  }
}
