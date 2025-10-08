export interface Book {
  id: string;
  volumeInfo: {
    title: string;
    authors: Array<string>;
  };
}

export interface Book { //main interface
  id: string; //id is a string type
  volumeInfo: {
    title: string; //title is a string type
    authors: Array<string>; //authors is an array that is a string type
  }
}