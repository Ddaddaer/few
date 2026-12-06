const express = require('express');
const bookCopyController = require('./controller/bookCopyController');
const bookCopyModel = require('./model/bookCopyModel');
const bookController = require('./controller/bookController');
const bookModel = require('./model/bookModel')
const authorController = require('./controller/authorController');
const authorModel = require('./model/authorModel');

const app = express();
app.use(express.json());



app.get('/', (req, res) => {
  res.send('Welcome to the Book Category API');
});

app.get('/categories', (req, res) => {
  res.json([
    { id: 1, name: 'Fiction' },
    { id: 2, name: 'Non-Fiction' },
    { id: 3, name: 'Biography' },
  ]);
});

app.get('/about', (req, res) => {
  res.send('My name is Darius. I have waited four month for a single unit in a video game to release. I am somehow patient.');
});


app.get('/books/:isbn/copies/:copyNo', bookCopyController.getCopy);
app.put('/books/:isbn/copies/:copyNo', bookCopyController.updateRate);
app.delete('/books/:isbn/copies/:copyNo', bookCopyController.deleteCopy);
app.put('/books/:isbn/copies/:copyNo/rent', bookCopyController.rentCopy);
app.put('/books/:isbn/copies/:copyNo/return', bookCopyController.returnCopy);
app.get('/books', bookController.getAllBooks);
app.post('/books', bookController.createBook);
app.get('/books/:isbn', bookController.getBookByIsbn);
app.get('/authors', authorController.getAllAuthors);
app.get('/authors/:id', authorController.getAuthorById);
app.post('/authors', authorController.createAuthor);
app.put('/authors/:id', authorController.updateAuthor);
app.delete('/authors/:id', authorController.deleteAuthor);


app.listen(3000, () => {
  console.log('Listening on port 3000');
});