import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { BookService } from '../../services/book-service';
import { Book } from '../../interfaces/book';

@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './book-details.html',
  styleUrls: ['./book-details.css']
})
export class BookDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private bookService = inject(BookService);

  book: Book | any = null;
  bookId: string | null = null;
  isLoading: boolean = true;

  ngOnInit(): void {
    // 1. Récupérer l'ID dans l'URL
    this.bookId = this.route.snapshot.paramMap.get('id');

    if (this.bookId) {
      // 2. Appeler le service pour avoir les détails
      this.bookService.getBookById(this.bookId).subscribe({
        next: (data) => {
          this.book = data;
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Erreur lors du chargement du livre', err);
          this.isLoading = false;
        }
      });
    }
  }

  // Fonction utilitaire pour extraire la description car l'API est changeante
  getDescription(): string {
    if (!this.book?.description) return "Aucune description disponible.";
    if (typeof this.book.description === 'string') return this.book.description;
    return this.book.description.value || "Aucune description disponible.";
  }
}