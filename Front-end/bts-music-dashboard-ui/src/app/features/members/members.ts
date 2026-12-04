import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Music } from '../../core/services/music';
import { Member } from '../../shared/models/music.model';
import { Router } from '@angular/router';
@Component({
  selector: 'app-members',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './members.html',
  styleUrl: './members.scss',
})
export class Members implements OnInit {
  private music = inject(Music);
  private router = inject(Router);
  members: Member[] = [];
  isLoading = false;
  errorMessage = '';
  constructor() {}
  ngOnInit(): void {
    this.loadMembers();
  }
  loadMembers(): void {
    this.isLoading = true;
    this.music.getMembers().subscribe({
      next: (response: Member[]) => {
        this.members = response;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Unable to load BTS members';
        this.isLoading = false;
      },
    });
  }
}
