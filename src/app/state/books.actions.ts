//doing all necessary imports
import { createActionGroup, props } from '@ngrx/store';
import { Book } from '../book-list/books.model'; //book component template from the book-list folder

export const BooksActions = createActionGroup({
  //this outlines the actions of adding and removing a book
  source: 'Books',
  events: {
    'Add Book': props<{ bookId: string }>(),
    'Remove Book': props<{ bookId: string }>(),
  },
});

export const BooksApiActions = createActionGroup({
  //this outlines the action of retrieving the list of books
  source: 'Books API',
  events: {
    'Retrieved Book List': props<{ books: ReadonlyArray<Book> }>(),
  },
});
