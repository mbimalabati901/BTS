import { Component, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { Sidebar } from '../../shared/components/sidebar/sidebar';
import { Header } from '../../shared/components/header/header';
import { Footer } from '../../shared/components/footer/footer';
import { filter } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  imports: [RouterOutlet,Sidebar,Header,Footer,CommonModule],
  standalone: true,
  selector: 'app-dashboard-layout',
  styleUrl: './dashboard-layout.scss',
  templateUrl: './dashboard-layout.html',
})
export class DashboardLayout {
  private router = inject(Router);
    constructor() {
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd)
      )
      .subscribe(event => {
      });

  }
  currentTheme = 'purple';
  appearanceMode: 'dark' | 'light' = 'dark';
  searchText = '';
  themeOptions = [
    {
      id: 'purple',
      name: 'Purple',
      color: '#a855e9'
    },
    {
      id: 'ocean',
      name: 'Ocean',
      color: '#0ea5e9'
    },
    {
      id: 'rose',
      name: 'Rose',
      color: '#ec4899'
    },
    {
      id: 'green',
      name: 'Green',
      color: '#10b981'
    }
  ];
  setTheme(themeId: string): void {
    this.currentTheme = themeId;
  }
  toggleAppearance(): void {
    this.appearanceMode =
      this.appearanceMode === 'dark'
        ? 'light'
        : 'dark';
  }
  updateSearch(value: string): void {
    this.searchText = value;
  }
  onPrevious(): void {
    console.log('Previous song');
  }
  onNext(): void {
    console.log('Next song');
  }

  onPlayToggle(): void {
    console.log('Play / Pause');
  }

  onSongEnded(): void {
    console.log('Song ended');
  }
}
