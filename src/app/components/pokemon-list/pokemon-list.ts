import { Component, OnInit, signal, computed } from '@angular/core';
import { PokemonCard } from '../pokemon-card/pokemon-card';
import { PokemonService } from '../../services/pokemon';
import { PokemonCardData } from '../../models/pokemon.model';
import { FormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';

@Component({
  selector: 'app-pokemon-list',
  standalone: true,
  imports: [PokemonCard, FormsModule],
  templateUrl: './pokemon-list.html',
  styleUrl: './pokemon-list.css'
})
export class PokemonList implements OnInit {
  pokemonList = signal<PokemonCardData[]>([]);
  loading = signal(true);
  error = signal(false);
  searchTerm = signal('');

  private searchSubject = new Subject<string>();

  filteredList = computed(() =>
    this.pokemonList().filter(p =>
      p.name.toLowerCase().includes(this.searchTerm().toLowerCase())
    )
  );

  constructor(private pokemonService: PokemonService) {}

  ngOnInit(): void {
    this.pokemonService.getPokemonList(20).subscribe({
      next: (data) => {
        this.pokemonList.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      }
    });

    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(term => this.searchTerm.set(term));
  }

  onSearchInput(value: string): void {
    this.searchSubject.next(value);
  }
}