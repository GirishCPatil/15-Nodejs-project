const mysql = require('mysql2/promise');

const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'Girish@21',
  database: 'db_manager'
});

module.exports = db;

// let mysql = require('mysql2');               

// const db = mysql.createConnection({
//   host: 'localhost',
//   user: 'root',
//   password: 'Girish@21',
//   database: 'db_manager'
// });

// db.connect((err) => {
//   if (err) {
//     console.error('MySQL connection failed:', err.message);
//     return;
//   }
  
//   console.log('MySQL connected');
// });

// module.exports = db;