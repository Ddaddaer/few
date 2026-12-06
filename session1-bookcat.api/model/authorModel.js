const sql = require('mssql');
const dbConfig = require('../dbConfig');

async function getAllAuthors() {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const result = await connection.request().query('SELECT AuthorID, Name FROM Author');
    return result.recordset;
  } finally {
    if (connection) await connection.close();
  }
}

// Returns the author row, or null if there is no such author
async function getAuthorById(id) {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const request = connection.request();
    request.input('id', id);
    const result = await request.query('SELECT AuthorID, Name FROM Author WHERE AuthorID = @id');
    if (result.recordset.length === 0) return null;
    return result.recordset[0];
  } finally {
    if (connection) await connection.close();
  }
}

// Returns the new author row
async function createAuthor(id, name) {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const request = connection.request();
    request.input('id', id);
    request.input('name', name);
    const result = await request.query(
      'INSERT INTO Author (AuthorID, Name) OUTPUT INSERTED.* VALUES (@id, @name)'
    );
    return result.recordset[0];
  } finally {
    if (connection) await connection.close();
  }
}

// Returns the updated row, or null if nothing matched
async function updateAuthor(id, name) {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const request = connection.request();
    request.input('id', id);
    request.input('name', name);
    const result = await request.query(
      'UPDATE Author SET Name = @name OUTPUT INSERTED.* WHERE AuthorID = @id'
    );
    if (result.rowsAffected[0] === 0) return null;
    return result.recordset[0];
  } finally {
    if (connection) await connection.close();
  }
}

// Returns true if an author was deleted, false if nothing matched
async function deleteAuthor(id) {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const request = connection.request();
    request.input('id', id);
    const result = await request.query('DELETE FROM Author WHERE AuthorID = @id');
    return result.rowsAffected[0] > 0;
  } finally {
    if (connection) await connection.close();
  }
}

module.exports = {
  getAllAuthors,
  getAuthorById,
  createAuthor,
  updateAuthor,
  deleteAuthor,
};