// Initialize Map - Centered on Desa Pecangaan, Jepara
const initialCenter = [-6.695, 110.702];
const initialZoom = 15;
const map = L.map('map', {
    zoomControl: false
}).setView(initialCenter, initialZoom);

// Add Zoom Control to top-left
L.control.zoom({
    position: 'topleft'
}).addTo(map);

// --- Basemaps ---
// 1. Clean Modern Map (CartoDB Voyager)
const cartoLight = L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 20
});

// 2. Dark Mode Map (CartoDB Dark Matter)
const cartoDark = L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 20
});

// 3. Satellite (Google)
const googleSatLayer = L.tileLayer('http://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}', {
    maxZoom: 20,
    subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
    attribution: '&copy; Google Maps'
});

// Set default basemap
cartoLight.addTo(map);

// Basemap Control
const baseMaps = {
    "Peta Modern": cartoLight,
    "Mode Gelap": cartoDark,
    "Satelit": googleSatLayer
};

L.control.layers(baseMaps, null, { position: 'topright' }).addTo(map);


// --- Dummy GeoJSON Data (Updated for Pecangaan) ---

// 1. Batas Desa (Polygon)
const batasDesaData = {
    "type": "FeatureCollection",
    "features": [
        {
            "type": "Feature",
            "properties": { "name": "Batas Desa Pecangaan", "luas": 250 },
            "geometry": {
                "type": "Polygon",
                "coordinates": [[
                    [110.695, -6.690],
                    [110.710, -6.690],
                    [110.710, -6.700],
                    [110.695, -6.700],
                    [110.695, -6.690]
                ]]
            }
        }
    ]
};

// 2. Penggunaan Lahan (Polygons)
const lahanData = {
    "type": "FeatureCollection",
    "features": [
        {
            "type": "Feature",
            "properties": { "jenis": "Persawahan", "warna": "#F1C40F" },
            "geometry": {
                "type": "Polygon",
                "coordinates": [[
                    [110.696, -6.692],
                    [110.700, -6.692],
                    [110.700, -6.696],
                    [110.696, -6.696],
                    [110.696, -6.692]
                ]]
            }
        },
        {
            "type": "Feature",
            "properties": { "jenis": "Pemukiman", "warna": "#E74C3C" },
            "geometry": {
                "type": "Polygon",
                "coordinates": [[
                    [110.702, -6.692],
                    [110.708, -6.692],
                    [110.708, -6.696],
                    [110.702, -6.696],
                    [110.702, -6.692]
                ]]
            }
        }
    ]
};

// 3. Jalan (LineString)
const jalanData = {
    "type": "FeatureCollection",
    "features": [
        {
            "type": "Feature",
            "properties": { "nama": "Jl. Raya Pecangaan", "panjang": 3.5 },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [110.695, -6.695],
                    [110.710, -6.695]
                ]
            }
        },
        {
            "type": "Feature",
            "properties": { "nama": "Jl. Industri", "panjang": 1.8 },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [110.702, -6.690],
                    [110.702, -6.700]
                ]
            }
        }
    ]
};

// 4. Jembatan (Point)
const jembatanData = {
    "type": "FeatureCollection",
    "features": [
        {
            "type": "Feature",
            "properties": { "nama": "Jembatan Kali Wiso" },
            "geometry": {
                "type": "Point",
                "coordinates": [110.705, -6.695]
            }
        }
    ]
};

// 5. Fasilitas Umum (Points)
const sekolahData = {
    "type": "FeatureCollection",
    "features": [
        {
            "type": "Feature",
            "properties": { "nama": "SMAN 1 Pecangaan", "tipe": "Sekolah" },
            "geometry": { "type": "Point", "coordinates": [110.703, -6.693] }
        },
        {
            "type": "Feature",
            "properties": { "nama": "SMPN 1 Pecangaan", "tipe": "Sekolah" },
            "geometry": { "type": "Point", "coordinates": [110.706, -6.694] }
        },
        {
            "type": "Feature",
            "properties": { "nama": "SDN 1 Pecangaan Kulon", "tipe": "Sekolah" },
            "geometry": { "type": "Point", "coordinates": [110.700, -6.692] }
        }
    ]
};

const masjidData = {
    "type": "FeatureCollection",
    "features": [
        {
            "type": "Feature",
            "properties": { "nama": "Masjid Besar Walisongo", "tipe": "Masjid" },
            "geometry": { "type": "Point", "coordinates": [110.701, -6.695] }
        },
        {
            "type": "Feature",
            "properties": { "nama": "Masjid Jami' Baiturrahman", "tipe": "Masjid" },
            "geometry": { "type": "Point", "coordinates": [110.708, -6.698] }
        }
    ]
};

const posyanduData = {
    "type": "FeatureCollection",
    "features": [
        {
            "type": "Feature",
            "properties": { "nama": "Posyandu Mawar", "tipe": "Posyandu" },
            "geometry": { "type": "Point", "coordinates": [110.704, -6.697] }
        }
    ]
};

// --- NEW DATA LAYERS ---

// 6. Kantor Pemerintahan
const kantorData = {
    "type": "FeatureCollection",
    "features": [
        {
            "type": "Feature",
            "properties": { "nama": "Kantor Kecamatan Pecangaan", "tipe": "Pemerintahan" },
            "geometry": { "type": "Point", "coordinates": [110.701, -6.694] }
        },
        {
            "type": "Feature",
            "properties": { "nama": "Balai Desa Pecangaan Kulon", "tipe": "Pemerintahan" },
            "geometry": { "type": "Point", "coordinates": [110.703, -6.696] }
        }
    ]
};

// 7. Fasilitas Kesehatan
const kesehatanData = {
    "type": "FeatureCollection",
    "features": [
        {
            "type": "Feature",
            "properties": { "nama": "Puskesmas Pecangaan", "tipe": "Kesehatan" },
            "geometry": { "type": "Point", "coordinates": [110.703, -6.696] }
        },
        {
            "type": "Feature",
            "properties": { "nama": "RSIA Kumala Siwi", "tipe": "Kesehatan" },
            "geometry": { "type": "Point", "coordinates": [110.700, -6.697] }
        }
    ]
};

// 8. Ekonomi & Bisnis
const ekonomiData = {
    "type": "FeatureCollection",
    "features": [
        {
            "type": "Feature",
            "properties": { "nama": "Pasar Pecangaan", "tipe": "Pasar" },
            "geometry": { "type": "Point", "coordinates": [110.705, -6.693] }
        },
        {
            "type": "Feature",
            "properties": { "nama": "Terminal Pecangaan", "tipe": "Transportasi" },
            "geometry": { "type": "Point", "coordinates": [110.706, -6.692] }
        },
        {
            "type": "Feature",
            "properties": { "nama": "Shinta Pool", "tipe": "Wisata" },
            "geometry": { "type": "Point", "coordinates": [110.704, -6.698] }
        }
    ]
};


// --- Styling Functions ---

function styleBatas(feature) {
    return {
        color: "#2C3E50",
        weight: 2,
        opacity: 1,
        fillOpacity: 0.1,
        dashArray: '5, 5'
    };
}

function styleLahan(feature) {
    return {
        color: feature.properties.warna,
        weight: 1,
        opacity: 1,
        fillColor: feature.properties.warna,
        fillOpacity: 0.5
    };
}

function styleJalan(feature) {
    return {
        color: "#34495E",
        weight: 4,
        opacity: 1
    };
}

// Icons
const iconSekolah = L.icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/167/167707.png',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
});

const iconMasjid = L.icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/2319/2319870.png',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
});

const iconPosyandu = L.icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/2966/2966327.png',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
});

const iconJembatan = L.divIcon({
    className: 'custom-div-icon',
    html: "<div style='background-color:#e67e22;width:12px;height:12px;border-radius:50%;border:2px solid white;'></div>",
    iconSize: [12, 12],
    iconAnchor: [6, 6]
});

const iconKantor = L.icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/4300/4300059.png', // Building icon
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
});

const iconKesehatan = L.icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/2966/2966486.png', // Hospital icon
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
});

const iconEkonomi = L.icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/3081/3081559.png', // Cart icon
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
});

// --- Layer Creation ---

const layers = {};
const allFeatures = []; // Store all features for search

// Helper to create layer with popup and click event
// Helper to create layer with popup and click event
function createLayer(data, style, icon = null) {
    return L.geoJSON(data, {
        style: style,
        pointToLayer: function (feature, latlng) {
            if (icon) {
                return L.marker(latlng, { icon: icon });
            }
            return L.circleMarker(latlng);
        },
        onEachFeature: function (feature, layer) {
            // Get Coords for Routing
            const latlng = layer.getLatLng ? layer.getLatLng() : layer.getBounds().getCenter();

            // Add to search index
            if (feature.properties && feature.properties.nama) {
                allFeatures.push({
                    name: feature.properties.nama,
                    category: feature.properties.tipe || feature.properties.jenis || "Lainnya",
                    coords: latlng,
                    layer: layer
                });
            }

            // Popup
            let popupContent = "<div style='min-width:200px;'><table>";
            for (const [key, value] of Object.entries(feature.properties)) {
                popupContent += `<tr><td style="text-transform:capitalize;font-weight:bold;padding-right:10px;">${key}</td><td>: ${value}</td></tr>`;
            }
            popupContent += "</table>";

            // Add Route Button
            popupContent += `
                <div style="margin-top:10px;text-align:right;">
                    <button onclick="window.routeTo(${latlng.lat}, ${latlng.lng})" style="background:#00b09b;color:white;border:none;padding:5px 10px;border-radius:5px;cursor:pointer;">
                        <i class="fa-solid fa-diamond-turn-right"></i> Rute ke Sini
                    </button>
                </div>
            </div>`;

            layer.bindPopup(popupContent);

            // Click Event for Detail Panel
            layer.on('click', function () {
                showDetailPanel(feature.properties);
            });
        }
    });
}

layers['layer-batas'] = createLayer(batasDesaData, styleBatas);
layers['layer-lahan'] = createLayer(lahanData, styleLahan);
layers['layer-jalan'] = createLayer(jalanData, styleJalan);
layers['layer-jembatan'] = createLayer(jembatanData, null, iconJembatan);
layers['layer-sekolah'] = createLayer(sekolahData, null, iconSekolah);
layers['layer-masjid'] = createLayer(masjidData, null, iconMasjid);
layers['layer-posyandu'] = createLayer(posyanduData, null, iconPosyandu);
layers['layer-kantor'] = createLayer(kantorData, null, iconKantor);
layers['layer-kesehatan'] = createLayer(kesehatanData, null, iconKesehatan);
layers['layer-ekonomi'] = createLayer(ekonomiData, null, iconEkonomi);

// Add all layers initially
for (const key in layers) {
    layers[key].addTo(map);
}

// --- Event Listeners for Checkboxes ---

document.querySelectorAll('.switch input').forEach(input => {
    input.addEventListener('change', function () {
        const layerId = this.id;
        if (!layers[layerId]) return; // Skip if not a map layer (e.g. settings)

        if (this.checked) {
            map.addLayer(layers[layerId]);
        } else {
            map.removeLayer(layers[layerId]);
        }
    });
});

// --- Update Statistics & Chart ---
let categoryChart = null;

function updateStats() {
    // 1. Calculate Counts
    const counts = {
        Pemerintahan: kantorData.features.length,
        Kesehatan: kesehatanData.features.length,
        Ekonomi: ekonomiData.features.length,
        Sekolah: sekolahData.features.length,
        Masjid: masjidData.features.length,
        Posyandu: posyanduData.features.length
        // Dynamic DB items should be added here too in a real full implementation
    };

    // Add dynamic items to counts
    infrastructureData.forEach(item => {
        if (counts[item.category]) counts[item.category]++;
        else counts[item.category] = 1;
    });

    const totalFasilitas = Object.values(counts).reduce((a, b) => a + b, 0);

    animateValue("stat-fasilitas", 0, totalFasilitas, 1000);

    let totalJalan = 0;
    jalanData.features.forEach(f => totalJalan += f.properties.panjang);
    document.getElementById('stat-jalan').innerText = totalJalan.toFixed(1);

    // 2. Render Chart
    const ctx = document.getElementById('categoryChart').getContext('2d');

    // Destroy old if exists
    if (categoryChart) categoryChart.destroy();

    categoryChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: Object.keys(counts),
            datasets: [{
                data: Object.values(counts),
                backgroundColor: [
                    '#e74c3c', '#3498db', '#f1c40f', '#e67e22', '#2ecc71', '#9b59b6', '#34495e'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                    labels: { boxWidth: 10, usePointStyle: true, font: { size: 10 } }
                }
            }
        }
    });
}

function animateValue(id, start, end, duration) {
    const obj = document.getElementById(id);
    if (!obj) return;
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        obj.innerHTML = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// --- Routing Feature ---
let routingControl = null;

function calculateRoute(destLat, destLng) {
    // Check user location logic or use fixed start point
    // For demo, we use a fixed start point (e.g. Balai Desa) if GPS not active
    // But let's try to simulate 'My Location'
    const startPoint = L.latLng(-6.695, 110.702); // Default center

    // Remove old route
    if (routingControl) {
        map.removeControl(routingControl);
    }

    routingControl = L.Routing.control({
        waypoints: [
            startPoint,
            L.latLng(destLat, destLng)
        ],
        routeWhileDragging: false,
        lineOptions: {
            styles: [{ color: '#00b09b', opacity: 0.7, weight: 6 }]
        },
        createMarker: function () { return null; }, // Don't create default markers
        addWaypoints: false,
        draggableWaypoints: false,
        fitSelectedRoutes: true,
        showAlternatives: false
    }).addTo(map);
}

// Global scope for popup button
window.routeTo = (lat, lng) => {
    calculateRoute(lat, lng);
    //    alert(`Menghitung rute ke Koordinat: ${lat}, ${lng}`);
};

// Remove Loader
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loader').style.opacity = '0';
        setTimeout(() => {
            document.getElementById('loader').style.display = 'none';
        }, 500);
    }, 1500); // Fake load time
});

updateStats();

// --- Feature: Detail Panel ---
function showDetailPanel(properties) {
    const panel = document.getElementById('detail-panel');
    const content = document.getElementById('detail-content');

    let html = '';
    for (const [key, value] of Object.entries(properties)) {
        html += `
            <div class="detail-row">
                <span class="detail-label">${key}</span>
                <span class="detail-value">${value}</span>
            </div>
        `;
    }

    content.innerHTML = html;
    panel.style.display = 'block';
}

// --- Feature: Search ---
document.getElementById('search-input').addEventListener('input', function (e) {
    const query = e.target.value.toLowerCase();

    if (query.length > 2) {
        const match = allFeatures.find(f => f.name.toLowerCase().includes(query));
        if (match) {
            map.flyTo(match.layer.getLatLng ? match.layer.getLatLng() : match.layer.getBounds().getCenter(), 18);
            match.layer.openPopup();
        }
    }
});

// --- Feature: Map Controls ---
document.getElementById('btn-locate').addEventListener('click', function () {
    map.locate({ setView: true, maxZoom: 16 });
});

document.getElementById('btn-reset').addEventListener('click', function () {
    map.setView(initialCenter, initialZoom);
});

// Handle location found
map.on('locationfound', function (e) {
    L.marker(e.latlng).addTo(map)
        .bindPopup("Lokasi Anda").openPopup();
});

map.on('locationerror', function (e) {
    alert("Tidak dapat mengakses lokasi Anda.");
});


// --- MODAL LOGIC ---

// Open Modal
function openModal(modalId) {
    document.getElementById(modalId).style.display = "block";
}

// Close Modal
function closeModal(modalId) {
    document.getElementById(modalId).style.display = "none";
}

// Event Listeners for Nav Links
document.getElementById('nav-settings').addEventListener('click', (e) => {
    e.preventDefault();
    openModal('modal-settings');
});

document.getElementById('nav-login').addEventListener('click', (e) => {
    e.preventDefault();
    openModal('modal-login');
});

document.getElementById('nav-data').addEventListener('click', (e) => {
    e.preventDefault();
    populateDataTable();
    openModal('modal-data');
});

// Close buttons (x)
document.querySelectorAll('.close-modal').forEach(btn => {
    btn.addEventListener('click', function () {
        const target = this.getAttribute('data-target');
        closeModal(target);
    });
});

// Close when clicking outside
window.onclick = function (event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = "none";
    }
}

// --- SETTINGS LOGIC ---

// Dark Mode Toggle
document.getElementById('setting-darkmode').addEventListener('change', function () {
    if (this.checked) {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }
});

// Save Settings Button
document.getElementById('btn-save-settings').addEventListener('click', function () {
    closeModal('modal-settings');
    alert("Pengaturan berhasil disimpan!");
});

// --- LOGIN LOGIC ---
document.getElementById('login-form').addEventListener('submit', function (e) {
    e.preventDefault();
    closeModal('modal-login');
    alert("Login Berhasil! Selamat datang, Admin.");
    // Change profile image to indicate login
    document.querySelector('.user-profile img').src = "https://ui-avatars.com/api/?name=Super+Admin&background=E74C3C&color=fff";
});

// --- API & CRUD LOGIC ---

let infrastructureData = [];
const dbLayerGroup = L.layerGroup().addTo(map);

// Fetch Data from Server
async function fetchData() {
    try {
        const response = await fetch('/api/data');
        const data = await response.json();
        infrastructureData = data;
        renderMapData();
        // If data modal is open, refresh table
        if (document.getElementById('modal-data').style.display === 'block') {
            populateDataTable();
        }
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

// Render Data on Map
function renderMapData() {
    dbLayerGroup.clearLayers();

    // Remove old DB items from allFeatures (optional optimization omitted for simplicity)

    infrastructureData.forEach(item => {
        const lat = parseFloat(item.lat);
        const lng = parseFloat(item.lng);

        let icon = null;
        // Simple icon selection based on category
        if (item.category === 'Pemerintahan') icon = iconKantor;
        else if (item.category === 'Kesehatan') icon = iconKesehatan;
        else if (item.category === 'Ekonomi') icon = iconEkonomi;
        else if (item.category === 'Sekolah') icon = iconSekolah;
        else if (item.category === 'Masjid') icon = iconMasjid;
        else if (item.category === 'Posyandu') icon = iconPosyandu;

        const marker = L.marker([lat, lng], { icon: icon || undefined });

        const popupContent = `
            <b>${item.name}</b><br>
            Category: ${item.category}<br>
            <button onclick="editItem(${item.id})" style="margin-top:5px;cursor:pointer;">Edit</button>
        `;

        marker.bindPopup(popupContent);
        dbLayerGroup.addLayer(marker);

        // Add to search index (simplified)
        allFeatures.push({
            name: item.name,
            category: item.category,
            coords: { lat, lng },
            layer: marker
        });
    });
}

// Initial Fetch
fetchData();

// --- DATA TABLE LOGIC ---

function populateDataTable() {
    const tbody = document.querySelector('#data-table tbody');
    tbody.innerHTML = '';

    // We only show the Database items in the CRUD table for now
    infrastructureData.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${item.name}</td>
            <td>${item.category}</td>
            <td>${item.lat}, ${item.lng}</td>
            <td>
                <button class="btn-edit" onclick="editItem(${item.id})"><i class="fa-solid fa-pen-to-square"></i></button>
                <button class="btn-delete" onclick="deleteItem(${item.id})"><i class="fa-solid fa-trash"></i></button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Add Data Button
document.getElementById('btn-add-data')?.addEventListener('click', () => {
    document.getElementById('data-form').reset();
    document.getElementById('edit-id').value = '';
    document.getElementById('modal-form-title').innerText = 'Tambah Data';
    openModal('modal-form');
});

// Edit Item
window.editItem = (id) => {
    const item = infrastructureData.find(i => i.id === id);
    if (item) {
        document.getElementById('edit-id').value = item.id;
        document.getElementById('input-nama').value = item.name;
        document.getElementById('input-kategori').value = item.category;
        document.getElementById('input-lat').value = item.lat;
        document.getElementById('input-lng').value = item.lng;

        document.getElementById('modal-form-title').innerText = 'Edit Data';
        openModal('modal-form');
    }
};

// Delete Item
window.deleteItem = async (id) => {
    if (confirm('Apakah Anda yakin ingin menghapus data ini?')) {
        try {
            await fetch(`/api/data/${id}`, { method: 'DELETE' });
            fetchData(); // Refresh
        } catch (error) {
            console.error('Error deleting:', error);
            alert('Gagal menghapus data');
        }
    }
};

// Handle Form Submit
document.getElementById('data-form').addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = document.getElementById('edit-id').value;
    const data = {
        name: document.getElementById('input-nama').value,
        category: document.getElementById('input-kategori').value,
        lat: parseFloat(document.getElementById('input-lat').value),
        lng: parseFloat(document.getElementById('input-lng').value)
    };

    try {
        if (id) {
            // Update
            await fetch(`/api/data/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
        } else {
            // Create
            await fetch('/api/data', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
        }

        closeModal('modal-form');
        fetchData(); // Refresh data

    } catch (error) {
        console.error('Error saving:', error);
        alert('Gagal menyimpan data');
    }
});
