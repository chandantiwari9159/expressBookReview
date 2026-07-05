const express = require('express');
let books = require("../booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();
const axios = require('axios');

public_users.post("/register", (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  if (!username || !password) {
    return res.status(400).json({message: "Username and password are required"});
  }

  if (users.some(user => user.username === username)) {
    return res.status(409).json({message: "User already exists!"});
  }

  users.push({username, password});
  return res.status(200).json({message: "User successfully registered. Now you can login"});
});

// Task 10: Get the book list available in the shop (async/await + axios pattern)
public_users.get('/', async function (req, res) {
  const getAllBooks = () => {
    return new Promise((resolve, reject) => {
      resolve(books);
    });
  };

  try {
    const result = await getAllBooks();
    return res.status(200).send(JSON.stringify(result, null, 4));
  } catch (error) {
    return res.status(500).json({message: "Error retrieving books"});
  }
});

// Task 11: Get book details based on ISBN (Promise callback pattern)
public_users.get('/isbn/:isbn', function (req, res) {
  const isbn = req.params.isbn;

  const getBookByISBN = new Promise((resolve, reject) => {
    const book = books[isbn];
    if (book) {
      resolve(book);
    } else {
      reject("Book not found for ISBN " + isbn);
    }
  });

  getBookByISBN
    .then(book => res.status(200).json(book))
    .catch(err => res.status(404).json({message: err}));
});

// Task 12: Get book details based on author (async/await pattern)
public_users.get('/author/:author', async function (req, res) {
  const author = req.params.author;

  const getBooksByAuthor = () => {
    return new Promise((resolve, reject) => {
      const result = Object.keys(books)
        .filter(key => books[key].author === author)
        .map(key => ({isbn: key, ...books[key]}));

      if (result.length > 0) {
        resolve(result);
      } else {
        reject("No books found for author: " + author);
      }
    });
  };

  try {
    const result = await getBooksByAuthor();
    return res.status(200).json(result);
  } catch (error) {
    return res.status(404).json({message: error});
  }
});

// Task 13: Get book details based on title (Promise callback pattern)
public_users.get('/title/:title', function (req, res) {
  const title = req.params.title;

  const getBooksByTitle = new Promise((resolve, reject) => {
    const result = Object.keys(books)
      .filter(key => books[key].title === title)
      .map(key => ({isbn: key, ...books[key]}));

    if (result.length > 0) {
      resolve(result);
    } else {
      reject("No books found with title: " + title);
    }
  });

  getBooksByTitle
    .then(result => res.status(200).json(result))
    .catch(err => res.status(404).json({message: err}));
});

// Get book review
public_users.get('/review/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  const book = books[isbn];

  if (book) {
    return res.status(200).json(book.reviews);
  } else {
    return res.status(404).json({message: "Book not found"});
  }
});

module.exports.general = public_users;
