
const companySelect = document.getElementById('companySelect');
const accountSelect = document.getElementById('accountSelect');
const balanceValue = document.getElementById('balanceValue');
const txBody = document.getElementById('txBody');

let state = { data: null, company: null, account: null };

// Fetch mock API (local JSON)
async function fetchData(){
  try {
    const res = await fetch('data.json');
    if(!res.ok) throw new Error('Failed to load data.json');
    state.data = await res.json();
    populateCompanies();
  } catch (err) {
    console.error(err);
    companySelect.innerHTML = '<option>Error loading data</option>';
  }
}

function populateCompanies(){
  companySelect.innerHTML = '';
  state.data.companies.forEach(c=>{
    const o = document.createElement('option');
    o.value = c.id;
    o.textContent = c.name;
    companySelect.appendChild(o);
  });
  // select first company by default
   companySelect.selectedIndex = 0;
   onCompanyChange();
}

function onCompanyChange(){
  const cid = companySelect.value;
  const comp = state.data.companies.find(c=>c.id===cid);
  state.company = comp;
  accountSelect.innerHTML = '';
  comp.accounts.forEach(a=>{
    const o = document.createElement('option');
    o.value = a.id;
    o.textContent = a.name;
    accountSelect.appendChild(o);
  });
  accountSelect.selectedIndex = 0;
  onAccountChange();
}

function onAccountChange(){
  const aid = accountSelect.value;
  const acc = state.company.accounts.find(a=>a.id===aid);
  state.account = acc;
  renderBalance();
  renderTransactions();
}

function renderBalance(){
  balanceValue.textContent = state.account.balance || '—';
}

function renderTransactions(){
  txBody.innerHTML = '';
  const txs = state.account.transactions || [];
  if (txs.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 5;
    td.className = 'no-data';
    td.textContent = 'No transactions found for this account.';
    tr.appendChild(td);
    txBody.appendChild(tr);
    return;
  }
  txs.forEach(tx=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${tx.date}</td>
      <td>${tx.credit}</td>
      <td>${tx.balance}</td>
      <td>${tx.utr}</td>
      <td>${tx.acc}</td>
    `;
    txBody.appendChild(tr);
  });
}


companySelect.addEventListener('change', onCompanyChange);
accountSelect.addEventListener('change', onAccountChange);


fetchData();
