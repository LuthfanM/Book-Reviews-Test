import { BookWithReviews } from "./model.js";

/**
 * Parses passed books and reviews arrays to create an array of BookWithReviews object. Each row from books input array
 * should have a corresponding row in resulting array. For example, for following input data:
 *    books = [ { "id" : 101, "title" : "Some book title" } ]
 *    reviews = [ { "bookId" : 101, "author" : "John", "content" : "Great book!" } ];
 * It should return following result:
 *    result = [ { id: 101, title: "Some book title", reviews : [ { author: "John", content: "Great book!" }] } ];
 *
 * @param books - an array of input books, see 'src/app/dataset/books.json' for sample data.
 * @param reviews - an array of input reviews, see 'src/app/dataset/reviews.json' for sample data.
 * @returns {Array} - an array of BookWithReviews objects
 */
export function parseBooksData(books, reviews) {
  return books.map((book) => {
    const bookWithReviews = new BookWithReviews(book.id, book.title);

    reviews
      .filter((review) => review.bookId === book.id)
      .forEach((review) => {
        bookWithReviews.addReview(review.author, review.content);
      });

    return bookWithReviews;
  });
}

/**
 * Displays data from passed `books` array. For example, if books argument would have following value:
 *    books = [ { id: 101, title: "Some book title", reviews : [ { author: "John", content: "Great book!" }] } ];
 * then, following structure should be created under the parentNode:
 * <ol>
 *    <li>
 *      <span>Some book title</span>
 *      <ul>
 *        <li>Great book! by John</li>
 *      </ul>
 *    </li>
 * </ol>
 * @param parentNode - parent node for all books
 * @param booksWithReviews - an array of BookWithReviews objects.
 */
export function displayBooksWithReviews(parentNode, booksWithReviews) {
  if (!booksWithReviews || booksWithReviews.length === 0) {
    return;
  }

  const ol = document.createElement("ol");

  booksWithReviews.forEach((book) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.innerText = book.title;
    li.appendChild(span);

    if (book.reviews.length > 0) {
      const ul = document.createElement("ul");
      book.reviews.forEach((review) => {
        const reviewLi = document.createElement("li");
        reviewLi.innerText = `${review.content} by ${review.author}`;
        ul.appendChild(reviewLi);
      });
      li.appendChild(ul);
    }

    ol.appendChild(li);
  });

  parentNode.appendChild(ol);
}
