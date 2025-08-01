# 📚 Book Reviews Renderer

This is a simple JavaScript application that parses JSON data about books and reviews, then displays the reviews associated with each book in the browser.

---

## 📝 Problem Statement

Your task is to implement two functions in the [`src/app/app.js`](src/app/app.js) file:

---

### 1. `parseBooksData(books, reviews)`

- **Purpose:**  
  Parses two input arrays (`books` and `reviews`) and returns an array of `BookWithReviews` objects.

- **Details:**
  - `books` contains objects with `id` and `title`
  - `reviews` contains objects with `bookId`, `author`, and `content`
  - Each `BookWithReviews` object should contain:
    - `id` (from book)
    - `title` (from book)
    - `reviews` (filtered reviews matched by `bookId`)

- **Class Reference:**  
  `BookWithReviews` is defined in [`src/app/model.js`](src/app/model.js)

- **Data Files:**  
  Sample data is provided in:
  - [`src/app/dataset/books.json`](src/app/dataset/books.json)
  - [`src/app/dataset/reviews.json`](src/app/dataset/reviews.json)

---

### 2. `displayBooksWithReviews(parentNode, booksWithReviews)`

- **Purpose:**  
  Dynamically renders the parsed book review data into a given `parentNode` in the DOM.

- **Details:**  
  The output DOM structure should look like:

```html
<ol>
  <li>
    <span>Some book title</span>
    <ul>
      <li>Great book! by John</li>
      <li>Worth reading. by Alice</li>
    </ul>
  </li>
  <li>
    <span>Another book title</span>
    <ul>
      <li>Waste of time :( by Joe</li>
    </ul>
  </li>
  <li>
    <span>Best book title ever</span>
  </li>
</ol>
