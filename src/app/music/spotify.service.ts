import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface SpotifyTrack {
  spotifyId: string;
  song: string;
  singer: string;
  artistId: string | null;
  albumCover: string | null;
  spotifyUrl: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class SpotifyService {
  private apiUrl = 'http://localhost:5000/api/spotify';

  constructor(private http: HttpClient) {}

  // Busca músicas pelo nome na API do Spotify
  search(query: string): Observable<SpotifyTrack[]> {
    return this.http.get<SpotifyTrack[]>(`${this.apiUrl}/search`, {
      params: { q: query }
    });
  }

  // Busca o gênero do artista principal de uma música
  getArtistGenre(artistId: string): Observable<{ genre: string }> {
    return this.http.get<{ genre: string }>(`${this.apiUrl}/artist/${artistId}/genre`);
  }
}
