import { CommonModule } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { MusicState } from '../../core/services/music-state';
import { Music } from '../../core/services/music';
import { Album, Song } from '../../shared/models/music.model';
@Component({
  imports: [CommonModule],
  standalone: true,
  selector: 'app-favorites',
  styleUrl: './favorites.scss',
  templateUrl: './favorites.html',
})
export class Favorites implements OnInit {
  
  // Inject services
  private music = inject(Music);

  musicState = inject(MusicState);

  // Albums received from Node.js API
  albums: Album[] = [];

  // Loading and error handling
  isLoading = false;
  errorMessage = '';

  // Currently selected song for visual feedback
  selectedSongId = signal<number | null>(null);

  // =====================================
  // INITIALIZE COMPONENT
  // =====================================

  ngOnInit(): void {
    this.loadAlbums();
  }

  // =====================================
  // GET ALBUMS FROM NODE.JS API
  // =====================================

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

  // =====================================
  // GET ALL FAVORITE SONGS
  // =====================================

  favoriteSongs = computed(() => {

    const favoriteIds = this.musicState.favoriteIds();

    return this.albums.flatMap(album =>
      album.songs.filter(song =>
        favoriteIds.includes(song.id)
      )
    );

  });

  // =====================================
  // REMOVE OR ADD FAVORITE
  // =====================================

  toggleFavorite(song: Song): void {

    this.musicState.toggleFavorite(song);

    if (this.selectedSongId() === song.id) {
      this.selectedSongId.set(null);
    }

  }

  // =====================================
  // SELECT A SONG
  // =====================================

  playSong(song: Song): void {

    this.selectedSongId.set(song.id);

    console.log('Selected favorite song:', song.title);

    // Connect to your shared audio player later.

  }

}
