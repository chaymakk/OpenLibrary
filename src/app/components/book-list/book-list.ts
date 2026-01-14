import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BookService } from '../../services/book-service';
import { Book } from '../../interfaces/book';
import { SearchBar } from '../search-bar/search-bar';

@Component({
  selector: 'app-book-list',
  templateUrl: './book-list.html',  // fichier correct
  styleUrls: ['./book-list.css'],
  imports: [SearchBar],  // au pluriel
})
export class BookList implements OnInit {

  private originalBookList: Book[] = [];
  bookList: Book[] = []; // liste affichée

  bookService = inject(BookService);
  router = inject(Router);

  ngOnInit(): void {
    // Récupérer la liste initiale des livres
    this.bookService.getBooks().subscribe((books) => {
      this.originalBookList = books;
      this.bookList = [...this.originalBookList];
    });
  }

  /**
   * Filtrer la liste des livres selon le titre
   */
  filterBooks(searchTerm: string): void {
    if (!searchTerm || searchTerm.trim() === '') {
      this.bookList = [...this.originalBookList];
      return;
    }

    const upperCaseSearchTerm = searchTerm.toUpperCase().trim();

    this.bookList = this.originalBookList.filter((book) =>
      book.title.toUpperCase().includes(upperCaseSearchTerm)
    );
  }

  /**
   * Naviguer vers le détail d'un livre
   */
  navigateToBook(key: string) {
    if (!key) return;
    const id = key.split('/').pop() || '';
    this.router.navigate(['/book', id]);
  }

  /**
   * Optimisation Angular pour *ngFor
   */
  trackByBookKey(index: number, book: Book) {
    return book.key;
  }

  // Dans la classe BookList
  updateLocalList(results: any[]) {
    this.bookList = results;
  }
}
