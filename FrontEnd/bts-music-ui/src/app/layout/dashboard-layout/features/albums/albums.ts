import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';

import { Album, Song } from '../../../../shared/models/music.model';
import { FormsModule } from '@angular/forms';
import { Music } from '../../../../core/services/music';

@Component({
  imports: [CommonModule, FormsModule],
  standalone: true,
  selector: 'app-albums',
  styleUrl: './albums.scss',
  templateUrl: './albums.html',
})
export class Albums implements OnInit, OnDestroy {
  private music = inject(Music);
  private cdr = inject(ChangeDetectorRef);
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

  ngOnDestroy(): void {
    console.log('ALBUMS: ngOnDestroy called');
  }

  loadAlbums(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.music.getAlbums().subscribe({
      next: (response) => {
        this.albums = response;
        this.selectedAlbum = this.albums[0] ?? null;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('ALBUMS API ERROR:', error);
        this.errorMessage = 'Unable to load albums';
        this.isLoading = false;
        this.cdr.markForCheck();
      },
    });
  }
  get filteredAlbums(): Album[] {
    const search = this.searchText.toLowerCase().trim();
    if (!search) {
      return this.albums;
    }
    return this.albums.filter(
      (album) =>
        album.name.toLowerCase().includes(search) ||
        album.songs.some((song) => song.title.toLowerCase().includes(search)),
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
      this.favorites = this.favorites.filter((id) => id !== song.id);
    } else {
      this.favorites = [...this.favorites, song.id];
    }
  }
  isFavorite(song: Song): boolean {
    return this.favorites.includes(song.id);
  }
}
