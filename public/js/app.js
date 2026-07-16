const API = '/api';

// ---------- Tabs ----------
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
    if (btn.dataset.tab === 'browse') loadWorkers();
    if (btn.dataset.tab === 'bookings') loadBookings();
  });
});

// ---------- Load Workers ----------
async function loadWorkers() {
  const type = document.getElementById('filterType').value;
  const res = await fetch(`${API}/workers${type ? '?type=' + type : ''}`);
  const workers = await res.json();
  const list = document.getElementById('workerList');
  list.innerHTML = '';

  if (!workers.length) {
    list.innerHTML = '<p>No workers found. Register one!</p>';
    return;
  }

  workers.forEach(w => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <h3>${w.name} (${w.type})</h3>
      <p>📞 ${w.phone}</p>
      <p>📍 ${w.address || 'N/A'}</p>
      <p>🛠 ${w.skills.join(', ') || 'N/A'}</p>
      <p>💰 ₹${w.hourlyRate}/hr | ⭐ ${w.experience} yrs exp</p>
      <p><span class="badge ${w.available ? '' : 'unavailable'}">${w.available ? 'Available' : 'Unavailable'}</span></p>
      <button onclick="openBookModal('${w._id}', '${w.name}')" ${w.available ? '' : 'disabled'}>Book</button>
    `;
    list.appendChild(card);
  });
}

document.getElementById('refreshWorkers').addEventListener('click', loadWorkers);
document.getElementById('filterType').addEventListener('change', loadWorkers);

// ---------- Register Worker ----------
document.getElementById('workerForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = {
    name: document.getElementById('name').value,
    type: document.getElementById('type').value,
    phone: document.getElementById('phone').value,
    address: document.getElementById('address').value,
    experience: Number(document.getElementById('experience').value) || 0,
    skills: document.getElementById('skills').value.split(',').map(s => s.trim()).filter(Boolean),
    hourlyRate: Number(document.getElementById('hourlyRate').value)
  };

  const res = await fetch(`${API}/workers`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });

  const msg = document.getElementById('registerMsg');
  if (res.ok) {
    msg.style.color = 'green';
    msg.textContent = 'Worker registered successfully!';
    e.target.reset();
  } else {
    const err = await res.json();
    msg.style.color = 'red';
    msg.textContent = err.error || 'Something went wrong.';
  }
});

// ---------- Booking Modal ----------
const bookModal = document.getElementById('bookModal');

function openBookModal(workerId, workerName) {
  document.getElementById('workerId').value = workerId;
  document.getElementById('bookWorkerName').textContent = workerName;
  bookModal.classList.remove('hidden');
}

document.getElementById('closeModal').addEventListener('click', () => {
  bookModal.classList.add('hidden');
});

document.getElementById('bookingForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = {
    worker: document.getElementById('workerId').value,
    customerName: document.getElementById('customerName').value,
    customerPhone: document.getElementById('customerPhone').value,
    customerAddress: document.getElementById('customerAddress').value,
    serviceDate: document.getElementById('serviceDate').value,
    serviceTime: document.getElementById('serviceTime').value
  };

  const res = await fetch(`${API}/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });

  const msg = document.getElementById('bookingMsg');
  if (res.ok) {
    msg.style.color = 'green';
    msg.textContent = 'Booking confirmed!';
    setTimeout(() => {
      bookModal.classList.add('hidden');
      msg.textContent = '';
      e.target.reset();
    }, 1200);
  } else {
    const err = await res.json();
    msg.style.color = 'red';
    msg.textContent = err.error || 'Booking failed.';
  }
});

// ---------- Load Bookings (Admin) ----------
async function loadBookings() {
  const res = await fetch(`${API}/bookings`);
  const bookings = await res.json();
  const list = document.getElementById('bookingList');
  list.innerHTML = '';

  if (!bookings.length) {
    list.innerHTML = '<p>No bookings yet.</p>';
    return;
  }

  bookings.forEach(b => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <h3>${b.customerName}</h3>
      <p>📞 ${b.customerPhone}</p>
      <p>📍 ${b.customerAddress}</p>
      <p>🧑‍🔧 Worker: ${b.worker ? b.worker.name : 'N/A'}</p>
      <p>📅 ${new Date(b.serviceDate).toLocaleDateString()} at ${b.serviceTime}</p>
      <p>Status: <strong>${b.status}</strong></p>
      <select onchange="updateStatus('${b._id}', this.value)">
        <option value="Pending" ${b.status === 'Pending' ? 'selected' : ''}>Pending</option>
        <option value="Confirmed" ${b.status === 'Confirmed' ? 'selected' : ''}>Confirmed</option>
        <option value="Completed" ${b.status === 'Completed' ? 'selected' : ''}>Completed</option>
        <option value="Cancelled" ${b.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
      </select>
    `;
    list.appendChild(card);
  });
}

document.getElementById('refreshBookings').addEventListener('click', loadBookings);

async function updateStatus(id, status) {
  await fetch(`${API}/bookings/${id}/status`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status })
  });
  loadBookings();
}

// Initial load
loadWorkers();
