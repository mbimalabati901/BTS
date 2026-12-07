import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Album, Member } from '../../../../shared/models/music.model';
import { Music } from '../../../../core/services/music';
import { forkJoin } from 'rxjs';
import { FormsModule } from '@angular/forms';
@Component({
  imports: [CommonModule, FormsModule, RouterModule],
  standalone: true,
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home implements OnInit {
  private music = inject(Music);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);
  members: Member[] = [];
  albums: Album[] = [];
  isLoading = false;
  errorMessage = '';
  ngOnInit(): void {
    this.loadDashboardData();
  }
  ngOnDestroy(): void {
    console.log('HOME COMPONENT: ngOnDestroy called');
  }
  loadDashboardData(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.cdr.markForCheck();
    forkJoin({
      members: this.music.getMembers(),
      albums: this.music.getAlbums(),
    }).subscribe({
      next: (response) => {
        this.members = response.members;
        this.albums = response.albums;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('HOME API ERROR:', error);
        this.errorMessage = 'Unable to load dashboard data';
        this.isLoading = false;
        this.cdr.markForCheck();
      },
    });
  }
  get totalSongs(): number {
    return this.albums.reduce((total, album) => total + album.songs.length, 0);
  }
  exploreAlbums(): void {
    this.router.navigate(['/albums']);
  }
  openAlbum(album: Album): void {
    this.router.navigate(['/albums']);
  }
}
