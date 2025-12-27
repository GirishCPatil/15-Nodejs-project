const API = 'http://localhost:4000';

const tableList = document.getElementById('tableList');
const modal = document.getElementById('modal');
const tableTitle = document.getElementById('tableTitle');
const tableData = document.getElementById('tableData');
const insertBtn = document.getElementById('insertBtn');

const insertModal = document.getElementById('insertModal');
const insertFields = document.getElementById('insertFields');
const closeInsert = document.getElementById('closeInsert');
const saveRecord = document.getElementById('saveRecord');

let currentTable = '';

/* ================= CREATE TABLE ================= */

document.getElementById('createTableBtn').onclick = () => {
  modal.style.display = 'block';
};

document.getElementById('closeModal').onclick = () => {
  modal.style.display = 'none';
};

document.getElementById('addColumn').onclick = () => {
  const div = document.createElement('div');
  div.className = 'column';
  div.innerHTML = `<input placeholder="Field name"/><input placeholder="Type"/>`;
  document.getElementById('columns').appendChild(div);
};

document.getElementById('createTable').onclick = async () => {
  const tableName = document.getElementById('tableName').value;
  const columns = [...document.querySelectorAll('.column')].map(col => ({
    name: col.children[0].value,
    type: col.children[1].value
  }));

  await axios.post(`${API}/tables/create`, { tableName, columns });
  modal.style.display = 'none';
  loadTables();
};

/* ================= LOAD TABLES ================= */

async function loadTables() {
  const res = await axios.get(`${API}/tables`);
  tableList.innerHTML = '';

  res.data.forEach(t => {
    const name = Object.values(t)[0];
    const li = document.createElement('li');
    li.textContent = name;
    li.onclick = () => loadTableData(name);
    tableList.appendChild(li);
  });
}

/* ================= LOAD DATA ================= */

async function loadTableData(table) {
  tableTitle.textContent = table;
  insertBtn.style.display = 'inline-block';

  const res = await axios.get(`${API}/records/${table}`);
  renderTable(table, res.data);
}

function renderTable(table, rows) {
  if (!rows.length) {
    tableData.innerHTML = 'No records';
    return;
  }

  let html = '<table border="1"><tr>';
  Object.keys(rows[0]).forEach(k => html += `<th>${k}</th>`);
  html += '<th>Action</th></tr>';

  rows.forEach(r => {
    html += '<tr>';
    Object.values(r).forEach(v => html += `<td>${v}</td>`);
    html += `<td><button onclick="deleteRecord('${table}', ${r.id})">Delete</button></td></tr>`;
  });

  html += '</table>';
  tableData.innerHTML = html;
}

/* ================= DELETE ================= */

async function deleteRecord(table, id) {
  await axios.delete(`${API}/records/${table}/${id}`);
  loadTableData(table);
}

/* ================= INSERT ================= */

insertBtn.onclick = async () => {
  insertModal.style.display = 'block';
  insertFields.innerHTML = '';
  currentTable = tableTitle.textContent;

  const res = await axios.get(`${API}/tables/${currentTable}/columns`);

  res.data
    .filter(c => c.Field !== 'id')
    .forEach(c => {
      insertFields.innerHTML += `
        <label>${c.Field}</label>
        <input data-col="${c.Field}" />
        <br/>
      `;
    });
};

closeInsert.onclick = () => {
  insertModal.style.display = 'none';
};

saveRecord.onclick = async () => {
  const data = {};
  document.querySelectorAll('#insertFields input').forEach(i => {
    data[i.dataset.col] = i.value;
  });

  await axios.post(`${API}/records/${currentTable}`, data);
  insertModal.style.display = 'none';
  loadTableData(currentTable);
};

/* ================= INIT ================= */

loadTables();
