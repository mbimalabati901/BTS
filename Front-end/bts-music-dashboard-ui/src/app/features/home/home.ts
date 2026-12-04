import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';;
import { Album, Member } from '../../shared/models/music.model';
import { Music } from '../../core/services/music';
@Component({
  imports: [CommonModule],
  standalone: true,
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home implements OnInit {
 private music = inject(Music);
 private router = inject(Router);
  members: Member[] = [];
  albums: Album[] = [];
  isLoading = false;
  errorMessage = '';
  ngOnInit() {
    this.loadMembers();
    this.loadAlbums();
  }
  loadMembers(): void {
    this.music.getMembers().subscribe({
      next: (response) => {
        this.members = response;
      },
      error: (error) => {
        console.error('Members API Error:', error);
      }
    });
  }
  loadAlbums(): void {
    this.isLoading = true;
    this.music.getAlbums().subscribe({
     next: (response) => {
        this.albums = response;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Unable to load albums';
        this.isLoading = false;
      }

    });
  }
  get totalSongs(): number {
    return this.albums.reduce(
      (total, album) => total + album.songs.length,
      0
    );
  }
  exploreAlbums(): void {
    this.router.navigate(['/albums']);
  }
  openAlbum(album: Album): void {
    this.router.navigate(['/albums']);
  }

}
