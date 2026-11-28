import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { IHeroes } from '../heroes';
import { HeroesService } from '../heroes.service';

@Component({
  selector: 'app-heroes-list',
  standalone: false,
  templateUrl: './heroes-list.html',
})
export class HeroesList implements OnInit {
  imageWidth: number = 40;
  imageMargin: number = 10;
  muestraImage: boolean = true;
  listfilter: string = '';
  heroes: IHeroes[] = [];

  constructor(
    private heroesService: HeroesService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.heroesService.getHeroes().subscribe({
      next: (response) => {
        this.heroes = response.items;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error al cargar los personajes:', err),
    });
  }

  showImage(): void {
    this.muestraImage = !this.muestraImage;
  }
}