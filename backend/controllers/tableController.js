const db = require('../db');

const typeMap = {
  string: 'VARCHAR(255)',
  int: 'INT',
  number: 'INT',
  text: 'TEXT'
};

exports.getTables = async (req, res) => {
  try {
    const [tables] = await db.query('SHOW TABLES');
    res.json(tables);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.createTable = async (req, res) => {
  try {
    const { tableName, columns } = req.body;

    if (!tableName || !columns.length) {
      return res.status(400).json({ message: 'Invalid table data' });
    }

    const cols = columns.map(col => {
      const sqlType = typeMap[col.type.toLowerCase()];
      if (!sqlType) throw new Error(`Invalid type: ${col.type}`);
      return `${col.name} ${sqlType}`;
    }).join(', ');

    const sql = `
      CREATE TABLE ${tableName} (
        id INT AUTO_INCREMENT PRIMARY KEY,
        ${cols}
      )
    `;

    await db.query(sql);
    res.json({ message: 'Table created successfully' });

  } catch (err) {
    console.error('CREATE TABLE ERROR:', err);
    res.status(500).json({ error: err.message });
  }
};

exports.getColumns = async (req, res) => {
  try {
    const table = req.params.table;
    const [columns] = await db.query(`DESCRIBE ${table}`);
    res.json(columns);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
