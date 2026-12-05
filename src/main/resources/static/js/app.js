
/*
 * API base URL:
 *  - Opened through Spring Boot (http://localhost:8080) -> relative URL
 *  - Opened directly from disk (file://) -> http://localhost:8080
 */
const SERVER = location.protocol === 'file:' ? 'http://localhost:8080' : '';
const API = SERVER + '/api/v1/hall-bookings';

let bookings = [];
let allBookings = [];
let deleteId = null;

const bookingModal = new bootstrap.Modal(document.getElementById('bookingModal'));
const deleteModal = new bootstrap.Modal(document.getElementById('deleteModal'));
const form = document.getElementById('bookingForm');
const $ = (id) => document.getElementById(id);

// ================= HELPERS =================

function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[c]));
}

function toast(message, type = 'success') {
    const el = document.createElement('div');
    el.className = `toast-lite ${type}`;

    const icon = type === 'success' ? '&#10004;' :
        type === 'danger' ? '&#10006;' : '&#9888;';

    el.innerHTML = `<strong>${icon}</strong>&nbsp; ${escapeHtml(message)}`;
    $('toasts').appendChild(el);

    setTimeout(() => {
        el.classList.add('hide');
        setTimeout(() => el.remove(), 400);
    }, 4200);
}

function formAlert(message) {
    $('formAlert').innerHTML =
        `<div class="alert alert-danger py-2">${escapeHtml(message)}</div>`;
}

function friendlyError(e) {
    if (e instanceof TypeError) {
        return 'Cannot reach the server. Start Spring Boot and open http://localhost:8080';
    }
    return e.message;
}

function tomorrowISO() {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000)
        .toISOString().split('T')[0];
}

function statusBadge(status) {
    const s = (status || '').toUpperCase();
    return `<span class="badge-status st-${s.toLowerCase()}">${escapeHtml(s)}</span>`;
}

function formatDate(iso) {
    const d = new Date(iso + 'T00:00:00');
    return isNaN(d) ? escapeHtml(iso) :
        d.toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });
}

async function request(url, options = {}) {
    const res = await fetch(url, {
        headers: { 'Content-Type': 'application/json' },
        ...options
    });

    if (res.status === 204) return null;

    let data = null;
    try {
        data = await res.json();
    } catch (e) {
        // Empty response body
    }

    if (!res.ok) {
        throw new Error(
            data && data.message
                ? data.message
                : `Request failed (HTTP ${res.status})`
        );
    }

    return data;
}

// ================= STATS =================

function animateNumber(el, target, money = false) {
    el.textContent = money
        ? Math.round(target).toLocaleString('en-IN')
        : Math.round(target);

    el.dataset.v = target;
}

function updateStats() {
    const confirmed = allBookings.filter(
        b => (b.bookingStatus || '').toUpperCase() === 'CONFIRMED'
    );

    const pending = allBookings.filter(
        b => (b.bookingStatus || '').toUpperCase() === 'PENDING'
    );

    animateNumber($('statTotal'), allBookings.length);
    animateNumber($('statConfirmed'), confirmed.length);
    animateNumber($('statPending'), pending.length);

    animateNumber(
        $('statRevenue'),
        confirmed.reduce((s, b) => s + Number(b.rentAmount || 0), 0),
        true
    );
}

// ================= TABLE =================

function renderTable(list, title) {
    bookings = list;

    $('tableTitle').textContent = title;
    $('rowCount').textContent = list.length;

    const body = $('bookingTableBody');

    if (!list.length) {
        body.innerHTML = `
            <tr>
                <td colspan="8" class="state-cell">
                    <span class="big">&#128141;</span>
                    No bookings found. Click <b>New Booking</b> to add one!
                </td>
            </tr>`;
        return;
    }

    body.innerHTML = list.map(b => `
        <tr>
            <td class="fw-semibold text-muted">${b.bookingId}</td>

            <td>
                <span class="avatar">
                    ${escapeHtml((b.customerName || '?').charAt(0).toUpperCase())}
                </span>
                ${escapeHtml(b.customerName)}
            </td>

            <td>
                <span class="hall-chip">${escapeHtml(b.hallName)}</span>
            </td>

            <td>${formatDate(b.eventDate)}</td>

            <td>
                ${b.hallCapacity}
                <small class="text-muted">guests</small>
            </td>

            <td class="fw-semibold">
                &#8377; ${Number(b.rentAmount).toLocaleString('en-IN', {
                    minimumFractionDigits: 2
                })}
            </td>

            <td>${statusBadge(b.bookingStatus)}</td>

            <td class="text-end text-nowrap">
                <button class="act-btn act-edit"
                    onclick="openEdit(${b.bookingId})">
                    &#9998; Edit
                </button>

                <button class="act-btn act-del"
                    onclick="openDelete(${b.bookingId})">
                    &#10006; Cancel
                </button>
            </td>
        </tr>
    `).join('');
}

function renderError(message) {
    $('bookingTableBody').innerHTML = `
        <tr>
            <td colspan="8" class="state-cell">
                <span class="big">&#9888;&#65039;</span>
                ${escapeHtml(message)}
                <br>
                <button class="btn btn-maroon btn-sm mt-3"
                    onclick="loadAll()">Retry</button>
            </td>
        </tr>`;
}

async function loadAll() {
    try {
        const list = await request(API);

        allBookings = list;

        renderTable(list, 'All Bookings');
        updateStats();
        buildHallFilter();

    } catch (e) {
        renderError(friendlyError(e));
        toast(friendlyError(e), 'danger');
    }
}

async function runReport(url, title) {
    try {
        renderTable(await request(url), title);
    } catch (e) {
        toast(friendlyError(e), 'danger');
    }
}

// ================= ADD / EDIT =================

function clearValidation() {
    form.querySelectorAll('.is-invalid').forEach(el => {
        el.classList.remove('is-invalid');
    });

    $('formAlert').innerHTML = '';
}

// Customer Name validation
$('customerName').addEventListener('input', function () {
    this.value = this.value
        .replace(/[^a-zA-Z ]/g, '')
        .replace(/^\s+/, '')
        .replace(/ {2,}/g, ' ');
});

$('customerName').addEventListener('blur', function () {
    this.value = this.value.trim();
});

function openAdd() {
    form.reset();
    clearValidation();

    $('bookingId').value = '';
    $('modalTitle').textContent = 'New Booking';

    $('eventDate').min = tomorrowISO();
    $('bookingStatus').value = 'CONFIRMED';

    syncHallButtons();

    bookingModal.show();
}

function openEdit(id) {
    const b = bookings.find(x => x.bookingId === id);

    if (!b) return;

    form.reset();
    clearValidation();

    $('bookingId').value = b.bookingId;
    $('modalTitle').textContent = 'Edit Booking #' + b.bookingId;

    $('customerName').value = b.customerName;
    $('hallName').value = b.hallName;

    $('eventDate').min = tomorrowISO();
    $('eventDate').value = b.eventDate;

    $('hallCapacity').value = b.hallCapacity;
    $('rentAmount').value = b.rentAmount;

    $('bookingStatus').value =
        (b.bookingStatus || 'CONFIRMED').toUpperCase();

    syncHallButtons();

    bookingModal.show();
}

function validateForm() {
    clearValidation();

    let ok = true;

    const mark = (id, bad) => {
        if (bad) {
            $(id).classList.add('is-invalid');
            ok = false;
        }
    };

    // Only letters and single spaces between words
    mark(
        'customerName',
        !/^[A-Za-z]+(?: [A-Za-z]+)*$/.test($('customerName').value)
    );

    // Hall selection
    mark('hallName', !$('hallName').value);

    // Future event date
    const date = $('eventDate').value;
    mark('eventDate', !date || date < tomorrowISO());

    // Capacity greater than 50
    mark(
        'hallCapacity',
        !(Number($('hallCapacity').value) > 50)
    );

    // Rent greater than zero
    mark(
        'rentAmount',
        !(Number($('rentAmount').value) > 0)
    );

    return ok;
}

// SAVE / UPDATE BOOKING

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const id = $('bookingId').value;

    const payload = {
        customerName: $('customerName').value.trim(),
        hallName: $('hallName').value.trim(),
        eventDate: $('eventDate').value,
        hallCapacity: parseInt($('hallCapacity').value, 10),
        rentAmount: parseFloat($('rentAmount').value),
        bookingStatus: $('bookingStatus').value
    };

    const btn = $('btnSave');
    btn.disabled = true;

    try {
        await request(
            id ? `${API}/${id}` : API,
            {
                method: id ? 'PUT' : 'POST',
                body: JSON.stringify(payload)
            }
        );

        bookingModal.hide();

        toast(
            id
                ? 'Booking updated successfully!'
                : 'Booking created successfully!'
        );

        await loadAll();

    } catch (err) {
        formAlert(friendlyError(err));

    } finally {
        btn.disabled = false;
    }
});

// ================= DELETE / CANCEL =================

function openDelete(id) {
    const b = bookings.find(x => x.bookingId === id);

    if (!b) return;

    deleteId = id;

    $('deleteMessage').textContent =
        `Cancel booking #${b.bookingId} (${b.hallName} on ${b.eventDate}) for ${b.customerName}? This removes the record.`;

    deleteModal.show();
}

$('btnConfirmDelete').addEventListener('click', async () => {
    try {
        await request(`${API}/${deleteId}`, {
            method: 'DELETE'
        });

        deleteModal.hide();

        toast('Booking cancelled and removed.', 'warning');

        await loadAll();

    } catch (err) {
        deleteModal.hide();
        toast(friendlyError(err), 'danger');
    }
});

// ================= REPORT TRIGGERS =================

$('btnAdd').addEventListener('click', openAdd);
$('btnShowAll').addEventListener('click', loadAll);

$('btnRepDates').addEventListener('click', () => {
    const start = $('repStart').value;
    const end = $('repEnd').value;

    if (!start || !end) {
        return toast('Select both start and end dates.', 'warning');
    }

    if (end < start) {
        return toast('End date must not be before start date.', 'warning');
    }

    runReport(
        `${API}/reports/dates?start=${start}&end=${end}`,
        `Bookings from ${start} to ${end}`
    );
});

$('btnRepCapacity').addEventListener('click', () => {
    const cap = $('repCapacity').value;

    if (cap === '' || Number(cap) < 0) {
        return toast('Enter a valid minimum capacity.', 'warning');
    }

    runReport(
        `${API}/reports/capacity?minCapacity=${encodeURIComponent(cap)}`,
        `Capacity of ${cap}+ guests`
    );
});

$('btnRepStatus').addEventListener('click', () => {
    const st = $('repStatus').value;

    runReport(
        `${API}/reports/status?status=${encodeURIComponent(st)}`,
        `Status: ${st}`
    );
});

// ================= API GUIDE =================

function futureISO(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);

    return new Date(d.getTime() - d.getTimezoneOffset() * 60000)
        .toISOString().split('T')[0];
}

const ENDPOINTS = [
    {
        name: 'HallBookAdd',
        method: 'POST',
        path: '',
        input: 'Body: HallBookingDTO',
        output: 'HallBookingDTO',
        status: 201,
        body: () => ({
            customerName: 'Ravi Kumar',
            hallName: 'Grand Royal Hall',
            eventDate: futureISO(60),
            hallCapacity: 300,
            rentAmount: 150000,
            bookingStatus: 'CONFIRMED'
        })
    },
    {
        name: 'HallBookDisplay',
        method: 'GET',
        path: '',
        input: 'None',
        output: 'List<HallBookingDTO>',
        status: 200
    },
    {
        name: 'HallBookGetId',
        method: 'GET',
        path: '/{id}',
        input: 'Path: id',
        output: 'HallBookingDTO',
        status: 200,
        pathId: true
    },
    {
        name: 'HallBookUpdate',
        method: 'PUT',
        path: '/{id}',
        input: 'Path: id, Body: DTO',
        output: 'HallBookingDTO',
        status: 200,
        pathId: true,
        body: () => ({
            customerName: 'Ravi Kumar',
            hallName: 'Grand Royal Hall',
            eventDate: futureISO(75),
            hallCapacity: 350,
            rentAmount: 175000,
            bookingStatus: 'CONFIRMED'
        })
    },
    {
        name: 'HallBookCancel',
        method: 'DELETE',
        path: '/{id}',
        input: 'Path: id',
        output: 'Void',
        status: 204,
        pathId: true
    },
    {
        name: 'Rep: Dates',
        method: 'GET',
        path: '/reports/dates',
        input: 'Query: start, end',
        output: 'List<HallBookingDTO>',
        status: 200,
        query: [
            { name: 'start', type: 'date', value: () => futureISO(0) },
            { name: 'end', type: 'date', value: () => futureISO(365) }
        ]
    },
    {
        name: 'Rep: Capacity',
        method: 'GET',
        path: '/reports/capacity',
        input: 'Query: minCapacity',
        output: 'List<HallBookingDTO>',
        status: 200,
        query: [
            { name: 'minCapacity', type: 'number', value: () => 100 }
        ]
    },
    {
        name: 'Rep: Status',
        method: 'GET',
        path: '/reports/status',
        input: 'Query: status',
        output: 'List<HallBookingDTO>',
        status: 200,
        query: [
            { name: 'status', type: 'text', value: () => 'CONFIRMED' }
        ]
    }
];

function absBase() {
    return (SERVER || location.origin) + '/api/v1/hall-bookings';
}

const methodBadge = (m) =>
    `<span class="method m-${m.toLowerCase()}">${m}</span>`;

function buildApiGuide() {
    $('apiTableBody').innerHTML = ENDPOINTS.map((ep, i) => `
        <tr onclick="focusEndpoint(${i})">
            <td class="fw-semibold">${escapeHtml(ep.name)}</td>
            <td>${methodBadge(ep.method)}</td>
            <td class="path">/api/v1/hall-bookings${escapeHtml(ep.path)}</td>
            <td>${escapeHtml(ep.input)}</td>
            <td>${escapeHtml(ep.output)}</td>
            <td>${ep.status}</td>
        </tr>
    `).join('');

    $('apiCards').innerHTML = ENDPOINTS.map((ep, i) => {
        const idField = ep.pathId ? `
            <div class="col-md-3 mb-3">
                <label class="form-label">Path: id</label>
                <input type="number" min="1"
                    class="form-control form-control-sm"
                    id="ep-${i}-id" value="1">
            </div>` : '';

        const qFields = (ep.query || []).map(q => `
            <div class="col-md-4 mb-3">
                <label class="form-label">Query: ${q.name}</label>
                <input type="${q.type}"
                    class="form-control form-control-sm"
                    id="ep-${i}-q-${q.name}" value="${q.value()}">
            </div>
        `).join('');

        const bodyField = ep.body ? `
            <div class="mb-3">
                <label class="form-label">Request body (JSON)</label>
                <textarea class="form-control"
                    id="ep-${i}-body"
                    spellcheck="false">${escapeHtml(JSON.stringify(ep.body(), null, 2))}</textarea>
            </div>` : '';

        return `
            <div class="panel endpoint-card" id="ep-${i}">
                <div class="endpoint-head">
                    ${methodBadge(ep.method)}
                    <h4>${escapeHtml(ep.name)}</h4>
                    <span class="text-muted small">&rarr; ${ep.status}</span>
                </div>

                <div class="endpoint-url">
                    <code>${absBase()}${escapeHtml(ep.path)}</code>
                </div>

                <div class="row">
                    ${idField}
                    ${qFields}
                </div>

                ${bodyField}

                <button class="btn btn-gold btn-sm"
                    onclick="sendApi(${i})">
                    <span>&#9654; Send request</span>
                </button>

                <div class="res-box" id="ep-${i}-res"></div>
            </div>`;
    }).join('');
}

function focusEndpoint(i) {
    const el = $('ep-' + i);

    el.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });

    el.classList.add('flash');

    setTimeout(() => el.classList.remove('flash'), 1400);
}

async function sendApi(i) {
    const ep = ENDPOINTS[i];

    let url = absBase() + ep.path;

    if (ep.pathId) {
        url = url.replace(
            '{id}',
            encodeURIComponent($(`ep-${i}-id`).value || '0')
        );
    }

    if (ep.query) {
        url += '?' + ep.query.map(q =>
            `${q.name}=${encodeURIComponent($(`ep-${i}-q-${q.name}`).value)}`
        ).join('&');
    }

    const options = {
        method: ep.method,
        headers: { 'Content-Type': 'application/json' }
    };

    if (ep.body) {
        options.body = $(`ep-${i}-body`).value;
    }

    const box = $(`ep-${i}-res`);

    box.className = 'res-box show';
    box.innerHTML = '<div class="spinner-ring"></div>';

    const t0 = performance.now();

    try {
        const res = await fetch(url, options);
        const ms = Math.round(performance.now() - t0);

        const text = await res.text();

        let pretty = text;

        try {
            pretty = JSON.stringify(JSON.parse(text), null, 2);
        } catch (e) {
            // Response is not JSON
        }

        if (!text) pretty = '(no content)';

        box.innerHTML = `
            <div class="res-meta">
                <span class="res-chip ${res.ok ? 'ok' : 'err'}">
                    ${res.status} ${escapeHtml(res.statusText)}
                </span>
                <span>${ms} ms</span>
            </div>
            <pre class="res-body">${escapeHtml(pretty)}</pre>`;

        if (res.ok && ep.method !== 'GET') {
            await loadAll();
        }

    } catch (e) {
        box.innerHTML = `
            <div class="res-meta">
                <span class="res-chip err">Network error</span>
            </div>
            <pre class="res-body">${escapeHtml(friendlyError(e))}</pre>`;
    }
}

// ================= TAB SWITCHING =================

function showView(name) {
    const api = name === 'api';

    $('viewApi').classList.toggle('d-none', !api);
    $('viewBookings').classList.toggle('d-none', api);

    const view = api ? $('viewApi') : $('viewBookings');

    view.classList.remove('view-in');
    void view.offsetWidth;
    view.classList.add('view-in');

    document.querySelectorAll('.nav-tabs-lite a').forEach(a => {
        a.classList.toggle('active', a.dataset.view === name);
    });

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

document.querySelectorAll('[data-view]').forEach(a => {
    a.addEventListener('click', (e) => {
        e.preventDefault();

        history.replaceState(null, '', '#' + a.dataset.view);
        showView(a.dataset.view);
    });
});

// ================= MARRIAGE HALL DROPDOWN =================

const HALLS = [
    {
        name: 'Grand Royal Hall',
        icon: '👑',
        capacity: 500,
        rent: 250000
    },
    {
        name: 'Shubh Mangal Palace',
        icon: '🪔',
        capacity: 400,
        rent: 180000
    },
    {
        name: 'Rajmahal Banquet',
        icon: '🏰',
        capacity: 300,
        rent: 150000
    },
    {
        name: 'Kalyana Mantapa',
        icon: '🌺',
        capacity: 250,
        rent: 120000
    },
    {
        name: 'Pushpa Garden Lawn',
        icon: '🌿',
        capacity: 600,
        rent: 300000
    },
    {
        name: 'Moti Mahal Convention',
        icon: '💎',
        capacity: 800,
        rent: 400000
    }
];

function buildHallPicker() {
    const hallSelect = $('hallName');

    hallSelect.innerHTML = `
        <option value="">-- Select Hall --</option>
        ${HALLS.map(h => `
            <option value="${escapeHtml(h.name)}">
                ${escapeHtml(h.name)} - ${h.capacity} guests - ₹${h.rent.toLocaleString('en-IN')}
            </option>
        `).join('')}
    `;

    hallSelect.addEventListener('change', function () {
        const selectedHall = HALLS.find(
            h => h.name === this.value
        );

        if (selectedHall) {
            $('hallCapacity').value = selectedHall.capacity;
            $('rentAmount').value = selectedHall.rent;

            $('hallName').classList.remove('is-invalid');
            $('hallCapacity').classList.remove('is-invalid');
            $('rentAmount').classList.remove('is-invalid');
        }
    });
}

// Kept for compatibility with openAdd() and openEdit()
function syncHallButtons() {
    // Dropdown does not require button synchronization.
}

// ================= HALL FILTER =================

let activeHall = null;

function buildHallFilter() {
    const names = [...HALLS.map(h => h.name)];

    allBookings.forEach(b => {
        if (
            b.hallName &&
            !names.some(n => n.toLowerCase() === b.hallName.toLowerCase())
        ) {
            names.push(b.hallName);
        }
    });

    const countOf = (n) =>
        allBookings.filter(
            b => (b.hallName || '').toLowerCase() === n.toLowerCase()
        ).length;

    activeHall = null;

    $('hallFilter').innerHTML =
        `<button type="button" class="hall-chip-btn active" data-hall="">
            All halls <span>${allBookings.length}</span>
        </button>` +

        names.map(n => {
            const h = HALLS.find(x => x.name === n);

            return `
                <button type="button" class="hall-chip-btn"
                    data-hall="${escapeHtml(n)}">
                    ${h ? h.icon + ' ' : '🏛️ '}
                    ${escapeHtml(n)}
                    <span>${countOf(n)}</span>
                </button>`;
        }).join('');
}

$('hallFilter').addEventListener('click', (e) => {
    const btn = e.target.closest('.hall-chip-btn');

    if (!btn) return;

    const name = btn.dataset.hall;

    document.querySelectorAll('#hallFilter .hall-chip-btn').forEach(b => {
        b.classList.toggle('active', b === btn);
    });

    if (!name) {
        activeHall = null;
        renderTable(allBookings, 'All Bookings');
        return;
    }

    activeHall = name;

    renderTable(
        allBookings.filter(
            b => (b.hallName || '').toLowerCase() === name.toLowerCase()
        ),
        'Hall: ' + name
    );
});

// ================= INITIALIZE =================

buildHallPicker();
buildApiGuide();
buildHallFilter();

loadAll();

if (location.hash === '#api') {
    showView('api');
}
