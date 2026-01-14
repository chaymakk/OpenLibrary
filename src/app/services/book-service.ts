import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Book } from '../interfaces/book';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  public selectedBook: string = '';

  constructor(private http: HttpClient) {}

  // Récupère tous les livres d'informatique
  getBooks(): Observable<Book[]> {
    return this.http.get('https://openlibrary.org/subjects/computers.json').pipe(
      map((response: any) => response.works || [])
    );
  }

  // Récupère un livre par son ID
  getBookById(id: string): Observable<Book> {
    return this.http.get(`https://openlibrary.org/works/${id}.json`).pipe(
      map((response: any) => response)
    );
  }

  // Recherche par titre
  searchByTitle(title: string): Observable<any> {
    return this.http.get(`https://openlibrary.org/search.json?title=${title}`);
  }

  // Recherche par année de première publication
  searchByYear(year: number): Observable<any> {
    return this.http.get(`https://openlibrary.org/search.json?first_publish_year=${year}`);
  }
}
