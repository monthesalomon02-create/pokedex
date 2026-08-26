import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PokemonCardData } from '../../models/pokemon.model';

@Component({
  selector: 'app-pokemon-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './pokemon-card.html',
  styleUrl: './pokemon-card.css'
})
export class PokemonCard {
  @Input({ required: true }) pokemon!: PokemonCardData;
}