import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterModule } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive,RouterModule],
  standalone: true,
  selector: 'app-sidebar',
  styleUrl: './sidebar.scss',
  templateUrl: './sidebar.html',
})
export class Sidebar {
   @Input() currentSection = 'Home';
  @Input() albums: any[] = [];
  @Input() selectedAlbum: any = null;
  @Output() sectionChange = new EventEmitter<string>();
  @Output() albumSelected = new EventEmitter<any>();
  showSection(section: string): void {
    this.sectionChange.emit(section);
  }
  selectAlbum(album: any): void {
    this.albumSelected.emit(album);
  }
}
