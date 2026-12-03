import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  @Input() themeOptions: any[] = [];
  @Input() currentTheme = 'purple';
  @Input() appearanceMode = 'dark';
  @Input() searchText = '';

  @Output() themeChange = new EventEmitter<string>();
  @Output() appearanceToggle = new EventEmitter<void>();
  @Output() searchTextChange = new EventEmitter<string>();

  setTheme(theme: string): void {
    this.themeChange.emit(theme);
  }

  toggleAppearance(): void {
    this.appearanceToggle.emit();
  }

  updateSearch(value: string): void {
    this.searchTextChange.emit(value);
  }
}
