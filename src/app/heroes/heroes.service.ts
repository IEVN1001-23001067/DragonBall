import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HeroesService {
  private apiUrl = 'https://dragonball-api.com/api/characters?limit=20';

  constructor(private http: HttpClient) {}

  getHeroes(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }
}