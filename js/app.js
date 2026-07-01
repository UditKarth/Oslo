/**
 * Oslo 5-Day Itinerary — Data & Interactivity
 */

const OSLO_CENTER = [59.9139, 10.7522];

const itinerary = {
  hero: {
    title: 'Oslo: A 5-Day Journey',
    subtitle: 'Nordic minimalism, fjord views, and forest trails',
    transit: {
      arrive: { from: 'Copenhagen', to: 'Oslo', via: 'Train / Flight' },
      depart: { from: 'Oslo', to: 'Stockholm', via: 'High-speed train from Oslo S' }
    }
  },

  days: [
    {
      id: 1,
      label: 'Day 1',
      title: 'Arrival & City Center',
      theme: 'Grünerløkka & Karl Johans gate',
      color: '#1e3a5f',
      transit: {
        title: 'Transit to Hotel',
        description: 'Subway from Oslo Central Station to Grünerløkka',
        duration: '~15 mins',
        cost: 'Included in transit pass',
        coords: [59.9115, 10.7523],
        type: 'transit'
      },
      stops: [
        {
          id: 'd1-s1',
          name: 'Grünerløkka Daytime Stroll',
          activity: 'Walk towards Akerselva River, explore the neighborhood, grab food',
          duration: null,
          cost: 'Free',
          location: 'Grünerløkka',
          coords: [59.9234, 10.7580]
        },
        {
          id: 'd1-s2',
          name: 'Karl Johans gate Walk',
          activity: '~1.5 km scenic walk from Oslo Central Station to Stortinget, following the river',
          duration: '~1.5 hours',
          cost: 'Free',
          location: 'Karl Johans gate',
          coords: [59.9165, 10.7450]
        },
        {
          id: 'd1-s3',
          name: 'Oslo City Hall (Rådhuset)',
          activity: 'View architecture, grand art, and murals near the gate',
          duration: '45 mins',
          cost: 'Free',
          location: 'Rådhuset',
          coords: [59.9075, 10.7365]
        },
        {
          id: 'd1-s4',
          name: 'Grünerløkka Evening Stroll',
          activity: 'Relaxed neighborhood exploration as the day winds down',
          duration: null,
          cost: 'Free',
          location: 'Grünerløkka',
          coords: [59.9240, 10.7595]
        }
      ],
      route: [
        [59.9115, 10.7523],
        [59.9234, 10.7580],
        [59.9165, 10.7450],
        [59.9075, 10.7365],
        [59.9240, 10.7595]
      ]
    },
    {
      id: 2,
      label: 'Day 2',
      title: 'Bygdøy Peninsula',
      theme: 'Museums & Culture',
      color: '#2c5282',
      transit: {
        title: 'Ferry to Bygdøy',
        description: '15-minute boat ride from City Hall Pier 3 (Alternative: 30-min bus)',
        duration: '15 mins',
        cost: '$11 round trip',
        coords: [59.9070, 10.7350],
        type: 'transit'
      },
      stops: [
        {
          id: 'd2-s1',
          name: 'Fram Museum',
          activity: 'Historic Polar exploration rafts and vessels',
          duration: '1 hour',
          cost: '$17',
          location: 'Bygdøy',
          coords: [59.9030, 10.6990]
        },
        {
          id: 'd2-s2',
          name: 'Kon-Tiki Museum',
          activity: "Thor Heyerdahl's historic balsawood rafts",
          duration: '1 hour',
          cost: '$15',
          location: 'Bygdøy',
          coords: [59.9025, 10.6985]
        },
        {
          id: 'd2-s3',
          name: 'Norsk Folkemuseum',
          activity: 'Open-air museum with historic buildings and an authentic Stave Church',
          duration: '1 hour',
          cost: '$19',
          location: 'Bygdøy',
          coords: [59.9065, 10.6850]
        },
        {
          id: 'd2-s4',
          name: 'Vigeland Sculpture Park',
          activity: 'Alternative/flexible — iconic sculpture collection in Frogner',
          duration: '1.5 hours',
          cost: 'Free',
          location: 'Frogner',
          coords: [59.9270, 10.7000],
          optional: true
        }
      ],
      route: [
        [59.9070, 10.7350],
        [59.9030, 10.6990],
        [59.9025, 10.6985],
        [59.9065, 10.6850],
        [59.9270, 10.7000]
      ]
    },
    {
      id: 3,
      label: 'Day 3',
      title: 'Nordmarka Forest',
      theme: 'Nature & Wilderness',
      color: '#3d6a5e',
      transit: {
        title: 'Metro to Sognsvann',
        description: 'Metro ride from city center to Sognsvann station',
        duration: '~25 mins',
        cost: '$4–5',
        coords: [59.9710, 10.7280],
        type: 'transit'
      },
      stops: [
        {
          id: 'd3-s1',
          name: 'Sognsvann Lake',
          activity: 'Lake swim, forest views, easy shoreline access',
          duration: '2 hours',
          cost: 'Free',
          location: 'Sognsvann',
          coords: [59.9710, 10.7280]
        },
        {
          id: 'd3-s2',
          name: 'Nordmarka Forest Hike',
          activity: 'Deep wilderness trail hiking through pristine forest',
          duration: '2–4 hours',
          cost: 'Free',
          location: 'Nordmarka',
          coords: [59.9750, 10.7100]
        },
        {
          id: 'd3-s3',
          name: 'Tryvannstårnet Viewpoint',
          activity: 'Observation tower with panoramic basin views (conditional on opening)',
          duration: '1 hour',
          cost: 'Free entry / Fee for tower',
          location: 'Tryvann',
          coords: [59.9780, 10.6650]
        }
      ],
      route: [
        [59.9139, 10.7522],
        [59.9710, 10.7280],
        [59.9750, 10.7100],
        [59.9780, 10.6650]
      ]
    },
    {
      id: 4,
      label: 'Day 4',
      title: 'Harbor & Architecture',
      theme: 'Bjørvika & Modern Oslo',
      color: '#1e3a5f',
      transit: null,
      stops: [
        {
          id: 'd4-s1',
          name: 'Oslo Opera House',
          activity: 'Climb the iconic marble roof for open architecture and fjord views',
          duration: '20–30 mins',
          cost: 'Free',
          location: 'Bjørvika',
          coords: [59.9070, 10.7530]
        },
        {
          id: 'd4-s2',
          name: 'Deichman Bjørvika Library',
          activity: 'Explore 6 floors of reading rooms, modern exhibitions, cinema, and rooftop terrace',
          duration: '30–40 mins',
          cost: 'Free',
          location: 'Bjørvika',
          coords: [59.9085, 10.7525]
        },
        {
          id: 'd4-s3',
          name: 'MUNCH Museum',
          activity: "13-story modern art tower housing 'The Scream'",
          duration: '1–1.5 hours',
          cost: '$23',
          location: 'Bjørvika',
          coords: [59.9060, 10.7560]
        },
        {
          id: 'd4-s4',
          name: 'Barcode District Walk',
          activity: "Architectural sightseeing of Oslo's skyline; grab street food for lunch",
          duration: null,
          cost: 'Free',
          location: 'Behind Opera House',
          coords: [59.9088, 10.7580]
        },
        {
          id: 'd4-s5',
          name: 'Nobel Peace Center',
          activity: 'Explore the history of the Nobel Peace Prize in the central harbor',
          duration: '45 mins',
          cost: '$12',
          location: 'Harbor',
          coords: [59.9110, 10.7320]
        },
        {
          id: 'd4-s6',
          name: 'Sukkerbiten',
          activity: 'Waterfront island with floating sauna village, food trucks, and outdoor bar',
          duration: '1–1.5 hours',
          cost: 'Free entry',
          location: 'Sukkerbiten',
          coords: [59.9078, 10.7610]
        },
        {
          id: 'd4-s7',
          name: 'Operastranden',
          activity: 'Urban beach relaxation by the Opera House',
          duration: null,
          cost: 'Free',
          location: 'Opera Beach',
          coords: [59.9065, 10.7520]
        }
      ],
      route: [
        [59.9070, 10.7530],
        [59.9085, 10.7525],
        [59.9060, 10.7560],
        [59.9088, 10.7580],
        [59.9110, 10.7320],
        [59.9078, 10.7610],
        [59.9065, 10.7520]
      ]
    },
    {
      id: 5,
      label: 'Day 5',
      title: 'Tjuvholmen & Departure',
      theme: 'Final Morning & Farewell',
      color: '#2c5282',
      transit: null,
      stops: [
        {
          id: 'd5-s1',
          name: 'Walk Tjuvholmen',
          activity: 'Light morning exploration, boutique shopping, and seaside coffee',
          duration: '1.5–2 hours',
          cost: 'Free',
          location: 'Aker Brygge',
          coords: [59.9095, 10.7260]
        },
        {
          id: 'd5-s2',
          name: 'Departure to Stockholm',
          activity: 'Head to Oslo S and catch the high-speed train to Stockholm',
          duration: null,
          cost: null,
          location: 'Oslo Central Station',
          coords: [59.9115, 10.7523]
        }
      ],
      route: [
        [59.9095, 10.7260],
        [59.9115, 10.7523]
      ]
    }
  ],

  dining: [
    {
      id: 'dine-1',
      name: 'Mathallen Oslo',
      description: 'Food court in the Vulkan district — roughly a 10-minute walk from the Karl Johans river walk route. Perfect for Day 1 lunch or dinner.',
      budget: '$20–30',
      location: 'Vulkan',
      day: 1,
      featured: true,
      coords: [59.9220, 10.7520],
      cuisine: 'Food Hall / International'
    },
    {
      id: 'dine-2',
      name: 'Arakataka',
      description: 'Michelin-rated spot featuring a premium five-course Nordic tasting menu in Grünerløkka.',
      budget: '$70–90',
      location: 'Grünerløkka',
      day: 2,
      featured: true,
      coords: [59.9240, 10.7570],
      cuisine: 'Nordic Tasting Menu'
    },
    {
      id: 'dine-3',
      name: 'Stranden 30',
      description: 'Rooftop dining on the Aker Brygge waterfront overlooking the entire fjord.',
      budget: '$50–70',
      location: 'Aker Brygge',
      day: null,
      featured: false,
      coords: [59.9100, 10.7270],
      cuisine: 'Waterfront Dining'
    },
    {
      id: 'dine-4',
      name: 'Vaaghals',
      description: 'Acclaimed Michelin Guide restaurant highlighting unique Norwegian cuisine in the Barcode District.',
      budget: '$40–60',
      location: 'Barcode District',
      day: 4,
      featured: true,
      coords: [59.9090, 10.7590],
      cuisine: 'Norwegian'
    }
  ]
};

/* ─── State ─── */
let map = null;
let routeLayer = null;
let markers = {};
let diningMarkers = {};
let activeDay = 1;
let activeStopId = null;
let showDining = false;

/* ─── Map Initialization ─── */
function initMap() {
  map = L.map('map', {
    scrollWheelZoom: true,
    zoomControl: true
  }).setView(OSLO_CENTER, 13);

  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 19
  }).addTo(map);

  routeLayer = L.polyline([], {
    color: '#1e3a5f',
    weight: 4,
    opacity: 0.7,
    dashArray: null,
    lineJoin: 'round'
  }).addTo(map);

  renderDayOnMap(activeDay);
}

function createMarkerIcon(isActive, isDining) {
  const size = isActive ? 18 : 14;
  const cls = isDining ? 'custom-marker dining' : 'custom-marker' + (isActive ? ' active' : '');
  return L.divIcon({
    className: '',
    html: `<div class="${cls}" style="width:${size}px;height:${size}px;"></div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2]
  });
}

function renderDayOnMap(dayId) {
  Object.values(markers).forEach(m => map.removeLayer(m));
  Object.values(diningMarkers).forEach(m => map.removeLayer(m));
  markers = {};
  diningMarkers = {};

  const day = itinerary.days.find(d => d.id === dayId);
  if (!day) return;

  const allCoords = [];

  if (day.transit) {
    const m = L.marker(day.transit.coords, { icon: createMarkerIcon(false, false) })
      .bindPopup(`<strong>${day.transit.title}</strong><br>${day.transit.description}`)
      .addTo(map);
    markers[day.transit.title] = m;
    allCoords.push(day.transit.coords);
  }

  day.stops.forEach(stop => {
    const isActive = stop.id === activeStopId;
    const m = L.marker(stop.coords, { icon: createMarkerIcon(isActive, false) })
      .bindPopup(buildPopupHTML(stop))
      .addTo(map);
    markers[stop.id] = m;
    allCoords.push(stop.coords);
  });

  if (showDining) {
    itinerary.dining.forEach(d => {
      const m = L.marker(d.coords, { icon: createMarkerIcon(false, true) })
        .bindPopup(`<strong>${d.name}</strong><br>${d.description}<br><em>${d.budget}</em>`)
        .addTo(map);
      diningMarkers[d.id] = m;
      allCoords.push(d.coords);
    });
  } else {
    itinerary.dining
      .filter(d => d.day === dayId)
      .forEach(d => {
        const m = L.marker(d.coords, { icon: createMarkerIcon(false, true) })
          .bindPopup(`<strong>${d.name}</strong><br>${d.description}<br><em>${d.budget}</em>`)
          .addTo(map);
        diningMarkers[d.id] = m;
      });
  }

  routeLayer.setStyle({ color: day.color });
  routeLayer.setLatLngs(day.route);

  if (allCoords.length) {
    const bounds = L.latLngBounds(allCoords);
    map.fitBounds(bounds.pad(0.15), { animate: true, duration: 0.8 });
  }
}

function buildPopupHTML(stop) {
  let html = `<strong>${stop.name}</strong>`;
  if (stop.activity) html += `<br>${stop.activity}`;
  const badges = [];
  if (stop.duration) badges.push(`⏱ ${stop.duration}`);
  if (stop.cost) badges.push(`💰 ${stop.cost}`);
  if (stop.location) badges.push(`📍 ${stop.location}`);
  if (badges.length) html += `<br><small>${badges.join(' · ')}</small>`;
  return html;
}

function focusStop(stopId, coords) {
  activeStopId = stopId;
  renderDayOnMap(activeDay);
  map.flyTo(coords, 15, { animate: true, duration: 1.2 });

  document.querySelectorAll('.timeline-item').forEach(el => {
    el.classList.toggle('active', el.dataset.stopId === stopId);
  });
}

/* ─── UI Rendering ─── */
function renderDayTabs() {
  const container = document.getElementById('day-tabs');
  container.innerHTML = itinerary.days.map(day => `
    <button
      class="day-tab px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${!showDining && day.id === activeDay ? 'active' : 'text-slate-600'}"
      data-day="${day.id}"
      aria-selected="${day.id === activeDay}"
      role="tab"
    >${day.label}</button>
  `).join('') + `
    <button
      id="dining-tab-btn"
      class="day-tab px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap flex items-center gap-1.5 ${showDining ? 'active' : 'text-slate-600'}"
      role="tab"
      aria-selected="${showDining}"
    >
      <i data-lucide="utensils-crossed" class="w-3.5 h-3.5"></i>
      Dining
    </button>
  `;

  container.querySelectorAll('[data-day]').forEach(btn => {
    btn.addEventListener('click', () => switchDay(parseInt(btn.dataset.day)));
  });

  document.getElementById('dining-tab-btn').addEventListener('click', toggleDiningPanel);
}

function switchDay(dayId) {
  activeDay = dayId;
  activeStopId = null;
  showDining = false;
  closeDiningPanel();
  renderDayTabs();
  renderTimeline();
  renderDayOnMap(dayId);
  updateDayHeader();
}

function updateDayHeader() {
  const day = itinerary.days.find(d => d.id === activeDay);
  document.getElementById('day-title').textContent = day.title;
  document.getElementById('day-theme').textContent = day.theme;
  document.getElementById('day-number').textContent = day.label;
}

function renderTimeline() {
  const day = itinerary.days.find(d => d.id === activeDay);
  const container = document.getElementById('timeline');
  let html = '';

  if (day.transit) {
    html += buildTransitCard(day.transit);
  }

  day.stops.forEach((stop, i) => {
    html += buildStopCard(stop, i + 1);
  });

  const dayDining = itinerary.dining.filter(d => d.day === activeDay);
  if (dayDining.length) {
    html += `
      <div class="mt-6 pt-4 border-t border-slate-100">
        <h4 class="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
          <i data-lucide="utensils-crossed" class="w-3.5 h-3.5"></i>
          Dining Picks
        </h4>
        ${dayDining.map(d => buildDiningCard(d)).join('')}
      </div>
    `;
  }

  container.innerHTML = html;

  container.querySelectorAll('[data-stop-id]').forEach(el => {
    el.addEventListener('click', () => {
      const stopId = el.dataset.stopId;
      const day = itinerary.days.find(d => d.id === activeDay);
      const stop = day.stops.find(s => s.id === stopId);
      if (stop) focusStop(stopId, stop.coords);
    });
  });

  if (window.lucide) lucide.createIcons();
}

function buildTransitCard(transit) {
  return `
    <div class="transit-card bg-violet-50/60 rounded-xl p-4 mb-4 ml-8 relative">
      <div class="flex items-start gap-3">
        <div class="flex-shrink-0 w-8 h-8 rounded-full bg-violet-100 flex items-center justify-center">
          <i data-lucide="train-front" class="w-4 h-4 text-violet-600"></i>
        </div>
        <div>
          <h4 class="font-semibold text-slate-800 text-sm">${transit.title}</h4>
          <p class="text-slate-500 text-sm mt-0.5">${transit.description}</p>
          <div class="flex flex-wrap gap-1.5 mt-2">
            ${transit.duration ? `<span class="badge badge-transit"><i data-lucide="clock" class="w-3 h-3"></i> ${transit.duration}</span>` : ''}
            ${transit.cost ? `<span class="badge badge-cost paid"><i data-lucide="wallet" class="w-3 h-3"></i> ${transit.cost}</span>` : ''}
          </div>
        </div>
      </div>
    </div>
  `;
}

function buildStopCard(stop, num) {
  const isPaid = stop.cost && stop.cost !== 'Free' && !stop.cost.includes('Free');
  return `
    <article
      class="timeline-item relative pl-10 pb-6 cursor-pointer group"
      data-stop-id="${stop.id}"
      tabindex="0"
      role="button"
      aria-label="View ${stop.name} on map"
    >
      <div class="timeline-dot absolute left-0 top-1 w-8 h-8 rounded-full border-2 border-fjord-light bg-white flex items-center justify-center text-xs font-bold text-fjord-deep z-10">
        ${num}
      </div>
      <div class="bg-white rounded-xl p-4 shadow-sm border border-slate-100 group-hover:border-fjord-light/40 group-hover:shadow-md transition-all duration-300">
        <div class="flex items-start justify-between gap-2">
          <h4 class="font-semibold text-slate-800 text-sm leading-snug">${stop.name}</h4>
          ${stop.optional ? '<span class="badge badge-location flex-shrink-0">Optional</span>' : ''}
        </div>
        <p class="text-slate-500 text-sm mt-1 leading-relaxed">${stop.activity}</p>
        <div class="flex flex-wrap gap-1.5 mt-2.5">
          ${stop.duration ? `<span class="badge badge-duration"><i data-lucide="clock" class="w-3 h-3"></i> ${stop.duration}</span>` : ''}
          ${stop.cost ? `<span class="badge badge-cost ${isPaid ? 'paid' : ''}"><i data-lucide="wallet" class="w-3 h-3"></i> ${stop.cost}</span>` : ''}
          ${stop.location ? `<span class="badge badge-location"><i data-lucide="map-pin" class="w-3 h-3"></i> ${stop.location}</span>` : ''}
        </div>
      </div>
    </article>
  `;
}

function buildDiningCard(d) {
  return `
    <div class="bg-amber-50/50 rounded-xl p-3 mb-2 border border-amber-100/80 cursor-pointer hover:border-amber-200 transition-colors"
         data-dine-id="${d.id}" role="button" tabindex="0">
      <div class="flex items-center justify-between">
        <h5 class="font-semibold text-sm text-slate-800">${d.name}</h5>
        <span class="badge badge-cost paid">${d.budget}</span>
      </div>
      <p class="text-xs text-slate-500 mt-1">${d.cuisine} · ${d.location}</p>
    </div>
  `;
}

/* ─── Dining Panel ─── */
function toggleDiningPanel() {
  showDining = !showDining;
  const panel = document.getElementById('dining-panel');
  const backdrop = document.getElementById('dining-backdrop');

  if (showDining) {
    panel.classList.add('open');
    backdrop.classList.add('open');
    renderDiningPanel();
    renderDayTabs();
    renderDayOnMap(activeDay);
  } else {
    closeDiningPanel();
  }
}

function closeDiningPanel() {
  showDining = false;
  document.getElementById('dining-panel').classList.remove('open');
  document.getElementById('dining-backdrop').classList.remove('open');
  renderDayTabs();
  renderDayOnMap(activeDay);
}

function renderDiningPanel() {
  const container = document.getElementById('dining-list');
  container.innerHTML = itinerary.dining.map(d => `
    <article class="bg-white rounded-xl p-5 shadow-sm border border-slate-100 mb-4 hover:shadow-md transition-shadow cursor-pointer"
             data-dine-coords="${d.coords.join(',')}" data-dine-id="${d.id}">
      <div class="flex items-start justify-between gap-3">
        <div>
          <h4 class="font-display text-lg text-slate-800">${d.name}</h4>
          <p class="text-xs text-slate-400 mt-0.5">${d.cuisine} · ${d.location}${d.day ? ` · Day ${d.day}` : ''}</p>
        </div>
        ${d.featured ? '<span class="badge badge-cost paid flex-shrink-0">Featured</span>' : ''}
      </div>
      <p class="text-slate-500 text-sm mt-2 leading-relaxed">${d.description}</p>
      <div class="flex items-center justify-between mt-3">
        <span class="badge badge-cost paid"><i data-lucide="wallet" class="w-3 h-3"></i> ${d.budget}</span>
        <button class="text-xs text-fjord-mid font-medium flex items-center gap-1 hover:underline">
          View on map <i data-lucide="arrow-right" class="w-3 h-3"></i>
        </button>
      </div>
    </article>
  `).join('');

  container.querySelectorAll('[data-dine-coords]').forEach(el => {
    el.addEventListener('click', () => {
      const coords = el.dataset.dineCoords.split(',').map(Number);
      map.flyTo(coords, 16, { animate: true, duration: 1 });
      const dineId = el.dataset.dineId;
      if (diningMarkers[dineId]) diningMarkers[dineId].openPopup();
    });
  });

  if (window.lucide) lucide.createIcons();
}

/* ─── Hero Stats ─── */
function renderHeroStats() {
  const totalStops = itinerary.days.reduce((sum, d) => sum + d.stops.length, 0);
  document.getElementById('stat-days').textContent = itinerary.days.length;
  document.getElementById('stat-stops').textContent = totalStops;
  document.getElementById('stat-restaurants').textContent = itinerary.dining.length;
}

/* ─── Init ─── */
document.addEventListener('DOMContentLoaded', () => {
  renderHeroStats();
  renderDayTabs();
  renderTimeline();
  updateDayHeader();
  initMap();

  document.getElementById('dining-close').addEventListener('click', closeDiningPanel);
  document.getElementById('dining-backdrop').addEventListener('click', closeDiningPanel);

  document.getElementById('explore-btn').addEventListener('click', () => {
    document.getElementById('itinerary-section').scrollIntoView({ behavior: 'smooth' });
  });

  if (window.lucide) lucide.createIcons();

  window.addEventListener('resize', () => {
    if (map) map.invalidateSize();
  });
});
