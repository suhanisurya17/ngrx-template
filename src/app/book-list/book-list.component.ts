import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Book } from './books.model';

@Component ({
  selector: 'app-book-list',
  templateUrl: './book-list.component.html',
  styleUrls: ['.book-collection.component.css'],
})

//
export class BookListComponent {
  @Input() books: ReadonlyArray<Book> = [];
  @Output() add = new EventEmitter<string>();
}