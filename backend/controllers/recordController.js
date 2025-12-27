const db = require('../db');

exports.getRecords = async (req, res) => {
  try {
    const table = req.params.table;
    const [rows] = await db.query(`SELECT * FROM ${table}`);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.addRecord = async (req, res) => {
  try {
    const table = req.params.table;
    await db.query(`INSERT INTO ${table} SET ?`, req.body);
    res.json({ message: 'Record added' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.deleteRecord = async (req, res) => {
  try {
    const { table, id } = req.params;
    await db.query(`DELETE FROM ${table} WHERE id = ?`, [id]);
    res.json({ message: 'Record deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
