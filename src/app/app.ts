import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeadBar } from "./components/head-bar/head-bar";
import { SearchBar } from "./components/search-bar/search-bar";
import { BookList } from "./components/book-list/book-list";

@Component({
  selector: 'app-root',
  imports: [ HeadBar,RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('open-library-app');
}
