class Book {
  constructor(title, author) {
    this.title = title;
    this.author = author;
  }

  displayBook() {
    console.log(`Title: ${this.title}`);
    console.log(`Author: ${this.author}`);
  }
}

const book = new Book("The Alchemist", "Paulo Coelho");

book.displayBook();

// Title: The Alchemist
// Author: Paulo Coelho