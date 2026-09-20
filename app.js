/* ==========================================================================
   HALPER - GLOBAL INNOVATION SUPPORT
   Interactive Logic Engine
   ========================================================================== */

// State Management
let hardwareCart = [];
let userPassport = [
  { id: 1, type: 'Transport Pass', title: 'SF to Zurich Flight Grant', date: 'Oct 24, 2026', status: 'Approved' },
  { id: 2, type: 'Hardware Kit', title: 'Raspberry Pi 5 Ultimate Bundle', date: 'Sep 18, 2026', status: 'Dispatched' }
];

document.addEventListener('DOMContentLoaded', () => {
  renderPassportItems();
  updateCartBadge();
});

// Module / Pillar Tab Switcher
function switchModule(moduleName) {
  // Update module tab visibility
  const allModules = document.querySelectorAll('.module-tab-content');
  allModules.forEach(mod => mod.classList.remove('active'));

  const targetModule = document.getElementById(`module-${moduleName}`);
  if (targetModule) {
    targetModule.classList.add('active');
  }

  // Update pillar card highlighted state
  const allPillars = document.querySelectorAll('.pillar-card');
  allPillars.forEach(card => card.classList.remove('active'));

  const activePillar = document.getElementById(`pillar-card-${moduleName}`);
  if (activePillar) {
    activePillar.classList.add('active');
  }
}

function scrollToPillars() {
  document.getElementById('pillars').scrollIntoView({ behavior: 'smooth' });
}

// 1. Transport Stipend Calculator
function estimateTransportGrant() {
  const origin = document.getElementById('trans-origin').value.trim();
  const dest = document.getElementById('trans-dest').value.trim();
  const date = document.getElementById('trans-date').value;

  if (!origin || !dest) {
    showToast('Please enter both origin and destination cities.', 'fa-triangle-exclamation');
    return;
  }

  const resultBox = document.getElementById('transport-results');
  const estimatedGrant = Math.floor(Math.random() * 400) + 450; // $450 - $850

  resultBox.style.display = 'block';
  resultBox.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;">
      <div>
        <h4 style="font-size: 1.2rem; color: var(--cyan);"><i class="fa-solid fa-plane"></i> Estimated Grant Approved: $${estimatedGrant} USD</h4>
        <p style="color: #cbd5e1; font-size: 0.9rem; margin-top: 4px;">
          Route: <strong>${origin}</strong> &rarr; <strong>${dest}</strong> | Date: ${date}
        </p>
      </div>
      <button class="btn btn-primary btn-sm" onclick="claimFlightStipend('${origin}', '${dest}', ${estimatedGrant})">
        <i class="fa-solid fa-check"></i> Reserve Flight Grant
      </button>
    </div>
  `;

  showToast(`Transport stipend calculated: $${estimatedGrant} for ${dest}`, 'fa-circle-check');
}

function claimFlightStipend(origin, dest, amount) {
  userPassport.unshift({
    id: Date.now(),
    type: 'Transport Pass',
    title: `$${amount} Airfare Pass: ${origin} to ${dest}`,
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    status: 'Approved'
  });
  renderPassportItems();
  showToast('Flight grant successfully reserved in your Innovation Passport!', 'fa-circle-check');
}

function requestTravelPass(passName) {
  userPassport.unshift({
    id: Date.now(),
    type: 'Transport Pass',
    title: passName,
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    status: 'Issued'
  });
  renderPassportItems();
  showToast(`${passName} issued to your profile!`, 'fa-circle-check');
}

// 2. Accommodation Booking
function bookAccommodation(houseName) {
  userPassport.unshift({
    id: Date.now(),
    type: 'Housing Voucher',
    title: houseName,
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    status: 'Confirmed'
  });
  renderPassportItems();
  showToast(`Stay reserved at ${houseName}! Keyless access code sent.`, 'fa-key');
}

// 3. Hardware Kit Cart & Request
function addToCart(itemName) {
  hardwareCart.push(itemName);
  updateCartBadge();
  showToast(`Added "${itemName}" to Hardware Kit request.`, 'fa-microchip');
}

function updateCartBadge() {
  const badge = document.getElementById('cart-count-badge');
  if (badge) {
    badge.textContent = hardwareCart.length;
  }
}

function toggleCartModal() {
  const modal = document.getElementById('cart-modal');
  modal.classList.toggle('open');
  renderCartModalContent();
}

function renderCartModalContent() {
  const container = document.getElementById('cart-items-container');
  if (!container) return;

  if (hardwareCart.length === 0) {
    container.innerHTML = `<p style="color: #94a3b8; text-align: center; padding: 20px;">No hardware items selected yet. Select items from the Hardware Kit tab!</p>`;
    return;
  }

  container.innerHTML = hardwareCart.map((item, idx) => `
    <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; background: rgba(255,255,255,0.04); border-radius: 8px; margin-bottom: 8px;">
      <span style="font-weight: 500;"><i class="fa-solid fa-microchip" style="color: var(--amber); margin-right: 8px;"></i> ${item}</span>
      <button onclick="removeFromCart(${idx})" style="background: none; border: none; color: var(--pink); cursor: pointer;"><i class="fa-solid fa-trash"></i></button>
    </div>
  `).join('');
}

function removeFromCart(index) {
  hardwareCart.splice(index, 1);
  updateCartBadge();
  renderCartModalContent();
}

function checkoutHardwareCart() {
  if (hardwareCart.length === 0) {
    showToast('Cart is empty. Add hardware items first.', 'fa-triangle-exclamation');
    return;
  }

  hardwareCart.forEach(item => {
    userPassport.unshift({
      id: Date.now() + Math.random(),
      type: 'Hardware Kit',
      title: item,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      status: 'Processing Dispatch'
    });
  });

  hardwareCart = [];
  updateCartBadge();
  toggleCartModal();
  renderPassportItems();
  showToast('Hardware kit dispatch order placed! Express tracking activated.', 'fa-truck-fast');
}

// 4. Mentorship Booking
function bookMentor(mentorName) {
  userPassport.unshift({
    id: Date.now(),
    type: 'Mentorship',
    title: `1-on-1 Session with ${mentorName}`,
    date: 'Tomorrow, 4:00 PM UTC',
    status: 'Scheduled'
  });
  renderPassportItems();
  showToast(`Mentorship session booked with ${mentorName}! Calendar invite sent.`, 'fa-calendar-check');
}

// 5. Global Hackathons Application
function applyHackathon(hackName) {
  userPassport.unshift({
    id: Date.now(),
    type: 'Hackathon Backing',
    title: `HALPER Pass: ${hackName}`,
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    status: 'Sponsorship Active'
  });
  renderPassportItems();
  showToast(`Applied for ${hackName} with full HALPER backing!`, 'fa-trophy');
}

// Grant Modal Handlers
function openGrantModal(defaultType = 'General Innovation Grant') {
  const modal = document.getElementById('grant-modal');
  const title = document.getElementById('modal-grant-title');
  if (title) {
    title.textContent = `Apply for ${defaultType}`;
  }
  modal.classList.add('open');
}

function closeGrantModal() {
  document.getElementById('grant-modal').classList.remove('open');
}

function handleGrantSubmit(event) {
  event.preventDefault();
  closeGrantModal();

  userPassport.unshift({
    id: Date.now(),
    type: 'Grant Application',
    title: 'Custom Innovation & Travel Grant',
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    status: 'Under Review'
  });

  renderPassportItems();
  showToast('Application submitted! HALPER team will review within 24 hours.', 'fa-paper-plane');
}

// Render Innovation Passport List
function renderPassportItems() {
  const container = document.getElementById('passport-items-list');
  const statGrants = document.getElementById('stat-grants');
  const statKits = document.getElementById('stat-kits');
  const statMentors = document.getElementById('stat-mentors');

  if (statGrants) statGrants.textContent = userPassport.length;
  if (statKits) statKits.textContent = userPassport.filter(i => i.type === 'Hardware Kit').length;
  if (statMentors) statMentors.textContent = userPassport.filter(i => i.type === 'Mentorship').length;

  if (!container) return;

  if (userPassport.length === 0) {
    container.innerHTML = `<p style="color: #94a3b8; padding: 12px 0;">No active passes yet. Apply for support above!</p>`;
    return;
  }

  container.innerHTML = userPassport.map(item => `
    <div style="display: flex; justify-content: space-between; align-items: center; padding: 16px 20px; background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.07); border-radius: var(--radius-md); flex-wrap: wrap; gap: 12px;">
      <div>
        <span class="badge" style="font-size: 0.7rem; padding: 2px 8px; margin-bottom: 4px; display: inline-block;">${item.type}</span>
        <h4 style="font-size: 1.05rem; font-weight: 600; color: #ffffff;">${item.title}</h4>
        <span style="font-size: 0.8rem; color: #94a3b8;">Requested: ${item.date}</span>
      </div>
      <div>
        <span class="badge" style="background: rgba(16, 185, 129, 0.15); color: var(--emerald); border-color: rgba(16, 185, 129, 0.3);">
          <i class="fa-solid fa-circle-check"></i> ${item.status}
        </span>
      </div>
    </div>
  `).join('');
}

// Toast System
function showToast(message, icon = 'fa-bell') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fa-solid ${icon}" style="color: var(--cyan); font-size: 1.1rem;"></i> <span>${message}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
