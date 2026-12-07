import { CommonModule } from '@angular/common';
import { Component, ElementRef, EventEmitter, Input, Output, ViewChild } from '@angular/core';

@Component({
  imports: [CommonModule],
  standalone: true,
  selector: 'app-footer',
  styleUrl: './footer.scss',
  templateUrl: './footer.html',
})
export class Footer {
  @Input() currentSong: any = null;
  @Input() isPlaying = false;
  @Output() previous = new EventEmitter<void>();
  @Output() next = new EventEmitter<void>();
  @Output() playToggle = new EventEmitter<void>();
  @Output() songEnded = new EventEmitter<void>();
}
