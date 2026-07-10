export interface Song {
  _id: string;
  title: string;
  lyrics: string;
  isPinned: boolean;
  order: number;
  viewCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface SongListItem {
  _id: string;
  title: string;
  isPinned: boolean;
  order: number;
  viewCount: number;
  createdAt: string;
}

export interface SongsResponse {
  songs: SongListItem[];
  total: number;
  page: number;
  pages: number;
}

export interface GalleryItem {
  _id: string;
  imageUrl: string;
  title?: string;
  description?: string;
  order: number;
  createdAt: string;
}

export interface Admin {
  id: string;
  username: string;
  role: string;
}

export interface AuthResponse {
  token: string;
  admin: Admin;
}
