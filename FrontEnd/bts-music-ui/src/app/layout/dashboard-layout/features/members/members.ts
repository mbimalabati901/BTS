
import { CommonModule } from '@angular/common';
import {
  Component,
  inject,
  OnInit,
  OnDestroy,
  ChangeDetectorRef
} from '@angular/core';

import { Music } from '../../../../core/services/music';
import { Member } from '../../../../shared/models/music.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-members',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './members.html',
  styleUrl: './members.scss',
})
export class Members implements OnInit, OnDestroy {
  private music = inject(Music);
  private cdr = inject(ChangeDetectorRef);
  members: Member[] = [];
  isLoading = false;
  errorMessage = '';
  ngOnInit(): void {
    this.loadMembers();
  }
  ngOnDestroy(): void {
    console.log('MEMBERS: ngOnDestroy called');
  }

  loadMembers(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.music.getMembers().subscribe({
      next: (response) => {
        this.members = response;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('MEMBERS API ERROR:', error);
        this.errorMessage = 'Unable to load BTS members';
        this.isLoading = false;
        this.cdr.markForCheck();
      }

    });

  }
}
