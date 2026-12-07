import { Service, signal } from '@angular/core';
import { Song } from '../../../../../../FrontEnd/bts-music-ui/src/app/shared/models/music.model';
@Service()
export class MusicState {
  favoriteIds = signal<number[]>([]);
  toggleFavorite(song: Song): void {
    this.favoriteIds.update((ids) => {
      if (ids.includes(song.id)) {
        return ids.filter((id) => id !== song.id);
      }
      return [...ids, song.id];
    });
  }
  isFavorite(song: Song): boolean {
    return this.favoriteIds().includes(song.id);
  }
}
