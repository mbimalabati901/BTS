import { CommonModule } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { MusicState } from '../../../../core/services/music-state';
import { Music } from '../../../../core/services/music';
import { Album, Song } from '../../../../shared/models/music.model';
import { FormsModule } from '@angular/forms';
@Component({
  imports: [CommonModule,FormsModule],
  standalone: true,
  selector: 'app-favorites',
  styleUrl: './favorites.scss',
  templateUrl: './favorites.html',
})
export class Favorites implements OnInit {
  private music = inject(Music);
  musicState = inject(MusicState);
  albums: Album[] = [];
  isLoading = false;
  errorMessage = '';
  selectedSongId = signal<number | null>(null);
  ngOnInit(): void {
    this.loadAlbums();
  }
  loadAlbums(): void {
    this.isLoading = true;
    this.music.getAlbums().subscribe({
      next: (response) => {
        this.albums = response;
        console.log('Favorites Albums API:', response);
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Favorites API Error:', error);
        this.errorMessage = 'Unable to load favorite songs';
        this.isLoading = false;
      }
    });

  }
  favoriteSongs = computed(() => {
    const favoriteIds = this.musicState.favoriteIds();
    return this.albums.flatMap(album =>
      album.songs.filter(song =>
        favoriteIds.includes(song.id)
      )
    );
  });

  toggleFavorite(song: Song): void {
    this.musicState.toggleFavorite(song);
    if (this.selectedSongId() === song.id) {
      this.selectedSongId.set(null);
    }
  }

  playSong(song: Song): void {
    this.selectedSongId.set(song.id);
    console.log('Selected favorite song:', song.title);
  }

}
