import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { PokemonListResponse, PokemonCardData, PokemonDetailData } from '../models/pokemon.model';

@Injectable({ providedIn: 'root' })
export class PokemonService {
  private baseUrl = 'https://pokeapi.co/api/v2/pokemon';
  private spriteUrl = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';

  constructor(private http: HttpClient) {}

  getPokemonList(limit = 20): Observable<PokemonCardData[]> {
    return this.http.get<PokemonListResponse>(`${this.baseUrl}?limit=${limit}`).pipe(
      map(response =>
        response.results.map(item => {
          const id = this.extractIdFromUrl(item.url);
          return {
            id,
            name: item.name,
            imageUrl: `${this.spriteUrl}/${id}.png`
          };
        })
      )
    );
  }

  getPokemonDetail(idOrName: string): Observable<PokemonDetailData> {
    return this.http.get<PokemonDetailData>(`${this.baseUrl}/${idOrName}`);
  }

  private extractIdFromUrl(url: string): number {
    const segments = url.split('/').filter(Boolean);
    return Number(segments[segments.length - 1]);
  }
}