import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  standalone: true,
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
   @Input() themeOptions: {
    id: string;
    name: string;
    color: string;
  }[] = [];
  @Input() currentTheme = 'purple';
  @Input() appearanceMode: 'dark' | 'light' = 'dark';
  @Input() searchText = '';
  @Output() themeChange = new EventEmitter<string>();
  @Output() appearanceToggle = new EventEmitter<void>();
  @Output() searchTextChange = new EventEmitter<string>();
  setTheme(themeId: string): void {
    this.themeChange.emit(themeId);
  }
  toggleAppearance(): void {
    this.appearanceToggle.emit();
  }
  updateSearch(value: string): void {
    this.searchTextChange.emit(value);
  }
}
