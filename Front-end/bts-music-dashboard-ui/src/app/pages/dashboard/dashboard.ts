import { CommonModule } from '@angular/common';
import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Album, Song } from '../../models/music.model';
import { Music } from '../../services/music';
import { Sidebar } from '../../components/sidebar/sidebar';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';


@Component({
  imports: [CommonModule, FormsModule,Sidebar, Header, Footer],
  standalone: true,
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  currentTheme = 'purple';
  appearanceMode: 'dark' | 'light' = 'dark';
  themeOptions = [
    { id: 'purple', name: 'Purple', color: '#a855e9' },
    { id: 'ocean', name: 'Ocean', color: '#0ea5e9' },
    { id: 'rose', name: 'Rose', color: '#ec4899' },
    { id: 'green', name: 'Green', color: '#10b981' },
  ];
  setTheme(theme: string): void {
    this.currentTheme = theme;
  }
  toggleAppearance(): void {
    this.appearanceMode = this.appearanceMode === 'dark' ? 'light' : 'dark';

    console.log('Current mode:', this.appearanceMode);
  }
  //private Music = inject(this.Music);
  private music = inject(Music);
  @ViewChild('audioPlayer')
  audioPlayer!: ElementRef<HTMLAudioElement>;

  members = this.music.getMembers();
  albums = this.music.getAlbums();

  selectedAlbum: Album | null = this.albums[0];

  currentSong: Song | null = null;

  isPlaying = false;

  searchText = '';

  favorites: number[] = [];

  currentSection = 'Home';

  get totalSongs(): number {
    return this.albums.reduce((total, album) => total + album.songs.length, 0);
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
  }

  async playSong(song: Song): Promise<void> {
    this.currentSong = song;

    const audio = this.audioPlayer.nativeElement;

    audio.src = song.audioUrl;
    audio.load();

    try {
      await audio.play();
      this.isPlaying = true;
    } catch (error) {
      this.isPlaying = false;
      console.error('Unable to play audio:', error);
    }
  }

  togglePlay(): void {
    const audio = this.audioPlayer.nativeElement;

    if (!this.currentSong) {
      if (this.selectedAlbum?.songs.length) {
        void this.playSong(this.selectedAlbum.songs[0]);
      }
      return;
    }

    if (audio.paused) {
      audio
        .play()
        .then(() => (this.isPlaying = true))
        .catch((error) => {
          console.error('Playback error:', error);
          this.isPlaying = false;
        });
    } else {
      audio.pause();
      this.isPlaying = false;
    }
  }

  nextSong(): void {
    if (!this.selectedAlbum || !this.currentSong) return;

    const songs = this.selectedAlbum.songs;

    const index = songs.findIndex((song) => song.id === this.currentSong?.id);

    const nextIndex = (index + 1) % songs.length;

    void this.playSong(songs[nextIndex]);
  }

  previousSong(): void {
    if (!this.selectedAlbum || !this.currentSong) return;

    const songs = this.selectedAlbum.songs;

    const index = songs.findIndex((song) => song.id === this.currentSong?.id);

    const previousIndex = (index - 1 + songs.length) % songs.length;

    void this.playSong(songs[previousIndex]);
  }

  onSongEnded(): void {
    this.nextSong();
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

  showSection(section: string): void {
    this.currentSection = section;
  }

  get favoriteSongs(): Song[] {
    return this.albums.flatMap((album) =>
      album.songs.filter((song) => this.favorites.includes(song.id)),
    );
  }
  onAlbumSelected(album: any): void {
  this.selectAlbum(album);
  this.showSection('Albums');
}
}
