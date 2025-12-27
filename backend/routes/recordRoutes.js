const express = require('express');
const {
  getRecords,
  addRecord,
  deleteRecord
} = require('../controllers/recordController');

const router = express.Router();

router.get('/:table', getRecords);
router.post('/:table', addRecord);
router.delete('/:table/:id', deleteRecord);

module.exports = router;
