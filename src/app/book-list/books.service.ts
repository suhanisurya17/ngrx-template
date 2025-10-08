import { HttpClient } from '@angular/common/http'; //facilitating communication between angular application and backend server ove the http protocol (hyper text transper protocol)

import { Injectable } from '@angular/core'; //injectors ensure that the computers compiler will generate the necessary matedata to create the class's dependencies when the class is injected

import { Observable } from 'rxjs'; //observable represents a stream of values that can be observed over time and is a core concept within the reactive extensions for the js rxjs lib

import { map } from 'rxjs/operators';
import { Book } from './books.model';

//essentially this code bit is injecting HttpClient into an angular service
@Injectable({providedIn: 'root'})
export class GoogleBooksService {
  constructor(private http: HttpClient) {}


  //creating function to get the array of books
  getBooks(): Observable<Array<Book>> {
    return this.http
    .get<{ items: Book[] }> (
      'https://www.googleapis.com/books/v1/volumes?maxResults=5%orderBy=relevance&q=oliver%20sacks'
    )
    .pipe(map((books) => books.items || [] ));
  }
}