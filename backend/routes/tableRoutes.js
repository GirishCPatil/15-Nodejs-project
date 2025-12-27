const express = require('express');
const {
  getTables,
  createTable,
  getColumns
} = require('../controllers/tableController');

const router = express.Router();

router.get('/', getTables);
router.post('/create', createTable);
router.get('/:table/columns', getColumns);

module.exports = router;
