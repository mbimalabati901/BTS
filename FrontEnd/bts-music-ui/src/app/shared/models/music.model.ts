export interface Song {
  id: number;
  title: string;
  duration: string;
  audioUrl: string;
  albumId: number;
  albumName: string;
}
export interface Album {
  id: number;
  name: string;
  year: number;
  cover: string;
  songs: Song[];
}
export interface Member {
  name: string;
  role: string;
  image: string;
}