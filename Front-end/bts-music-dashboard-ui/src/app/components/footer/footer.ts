import { Component, ElementRef, EventEmitter, Input, Output, ViewChild } from '@angular/core';

@Component({
  imports: [],
  standalone: true,
  selector: 'app-footer',
  styleUrl: './footer.scss',
  templateUrl: './footer.html',
})
export class Footer {
    @Input() currentSong: any = null;
  @Input() selectedAlbum: any = null;
  @Input() isPlaying = false;

  @Output() previous = new EventEmitter<void>();
  @Output() next = new EventEmitter<void>();
  @Output() playToggle = new EventEmitter<void>();
  @Output() songEnded = new EventEmitter<void>();

  @ViewChild('audioPlayer')
  audioPlayer!: ElementRef<HTMLAudioElement>;

  previousSong(): void {
    this.previous.emit();
  }

  nextSong(): void {
    this.next.emit();
  }

  togglePlay(): void {
    this.playToggle.emit();
  }

  onSongEnded(): void {
    this.songEnded.emit();
  }
}
