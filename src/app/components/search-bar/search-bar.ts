import { Component, Output, EventEmitter, inject } from '@angular/core';
import { BookService } from '../../services/book-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './search-bar.html',
  styleUrls: ['./search-bar.css']
})
export class SearchBar {
  private bookService = inject(BookService);

  // L'événement qui va envoyer les livres trouvés au composant BookList
  @Output() searchResults = new EventEmitter<any[]>();

  selectBook(title: string) {
  if (!title.trim()) return;

  this.bookService.searchByTitle(title).subscribe({
    next: (data) => {
      const docs = data.docs || [];
      
      // On transforme les données pour que cover_i devienne cover_id
      const formattedResults = docs.map((book: any) => ({
        ...book,
        cover_id: book.cover_i // On force l'utilisation du nom cover_id
      }));

      this.searchResults.emit(formattedResults);
    },
    error: (err) => console.error('Erreur:', err)
  });
}
}