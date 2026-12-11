/**
 * app.js - Manajemen Data Laundry (Simulasi Database via LocalStorage)
 */

const STORAGE_KEYS = {
  SERVICES: 'laundry_services_v1',
  ORDERS: 'laundry_orders_v1',
  CUSTOMER_SESSION: 'laundry_customer_session',
  ADMIN_SESSION: 'laundry_admin_session'
};

// Urutan tahapan status cucian
const ORDER_STATUSES = [
  'Diterima',
  'Dicuci',
  'Disetrika',
  'Siap Diambil',
  'Selesai'
];

// Data awal jika LocalStorage masih kosong
const DEFAULT_SERVICES = [
    {
        "id": 1,
        "name": "Cuci Komplit Reguler (Cuci + Setrika)",
        "unit": "Kg",
        "price": 8000,
        "estimate": "2 Hari"
    },
    {
        "id": 2,
        "name": "Cuci Kilat Express (Selesai 6 Jam)",
        "unit": "Kg",
        "price": 12000,
        "estimate": "6 Jam"
    },
    {
        "id": 3,
        "name": "Cuci Kering Lipat (Tanpa Setrika)",
        "unit": "Kg",
        "price": 5000,
        "estimate": "1 Hari"
    },
    {
        "id": 4,
        "name": "Cuci Bedcover / Selimut Besar",
        "unit": "Kg",
        "price": 23500,
        "estimate": "3 Hari"
    },
    {
        "id": 1796979406495,
        "name": "Cuci Khusus Kaos Kaki",
        "unit": "Pcs",
        "price": 5000,
        "estimate": "1 Hari"
    },
    {
        "id": 1796979831455,
        "name": "Cuci Boneka",
        "unit": "Kg",
        "price": 12500,
        "estimate": "5 Hari"
    }
];

const DEFAULT_ORDERS = [
    {
        "invoice": "INV-20261211-753",
        "customerName": "Murni",
        "phone": "0865147186",
        "address": "Jl Puri blok. 9 No.3",
        "serviceId": 4,
        "serviceName": "Cuci Bedcover / Selimut Besar",
        "unit": "Pcs",
        "pricePerUnit": 25000,
        "qty": 4,
        "pickupType": "Antar-Jemput",
        "totalPrice": 100000,
        "status": "Diterima",
        "notes": "-",
        "date": "2026-12-11"
    },
    {
        "invoice": "INV-20261211-262",
        "customerName": "Disa",
        "phone": "082241071551",
        "address": "Suka Beras",
        "serviceId": 1,
        "serviceName": "Cuci Komplit Reguler (Cuci + Setrika)",
        "unit": "Kg",
        "pricePerUnit": 7000,
        "qty": 3,
        "pickupType": "Datang Langsung",
        "totalPrice": 21000,
        "status": "Siap Diambil",
        "notes": "-",
        "date": "2026-12-11"
    },
    {
        "invoice": "INV-20261211-101",
        "customerName": "Budi Santoso",
        "phone": "081234567890",
        "address": "Jl. Melati No. 14, Tualang",
        "serviceId": 1,
        "serviceName": "Cuci Komplit Reguler (Cuci + Setrika)",
        "unit": "Kg",
        "pricePerUnit": 7000,
        "qty": 4,
        "pickupType": "Antar-Jemput",
        "totalPrice": 28000,
        "status": "Selesai",
        "notes": "Pisahkan baju putih",
        "date": "2026-12-11"
    },
    {
        "invoice": "INV-20261210-102",
        "customerName": "Siti Aminah",
        "phone": "085277889900",
        "address": "Perumahan Griya Asri Blok B2",
        "serviceId": 4,
        "serviceName": "Cuci Bedcover / Selimut Besar",
        "unit": "Pcs",
        "pricePerUnit": 25000,
        "qty": 2,
        "pickupType": "Datang Langsung",
        "totalPrice": 50000,
        "status": "Selesai",
        "notes": "-",
        "date": "2026-12-10"
    }
];

// Inisialisasi data awal
function initDatabase() {
  if (!localStorage.getItem(STORAGE_KEYS.SERVICES)) {
    localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(DEFAULT_SERVICES));
  }
  if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(DEFAULT_ORDERS));
  }
}

// Helper: Ambil & Simpan Data
function getServices() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.SERVICES)) || [];
}

function saveServices(services) {
  localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(services));
}

function getOrders() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS)) || [];
}

function saveOrders(orders) {
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
}

// Helper: Format Rupiah
function formatRupiah(angka) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(angka);
}

// Helper: Generate Nomor Invoice Unik
function generateInvoiceNumber() {
  const now = new Date();
  const ymd = now.toISOString().slice(0, 10).replace(/-/g, '');
  const rand = Math.floor(100 + Math.random() * 900);
  return `INV-${ymd}-${rand}`;
}

// Jalankan inisialisasi saat file dimuat
initDatabase();