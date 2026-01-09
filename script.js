
// Minimal gallery data — update paths and order as needed
const assets = [
  { id: 1, title: "Stationery Item 1", src: "1 (3).png", category: "stationery", order: 1, alt: "Headliner Diner — stationery" },
  { id: 2, title: "Apparel Item 1", src: "3 (4).png", category: "apparel", order: 1, alt: "Headliner Diner — apparel" },
  { id: 3, title: "Apparel Item 2", src: "1 (4).png", category: "apparel", order: 2, alt: "Headliner Diner — apparel" },
  { id: 4, title: "Apparel Item 3", src: "2 (4).png", category: "apparel", order: 3, alt: "Headliner Diner — apparel" },
  { id: 5, title: "Sticker Item 1", src: "4 (5).png", category: "stickers", order: 1, alt: "Headliner Diner — sticker" },
  { id: 6, title: "Sticker Item 2", src: "1 (5).png", category: "stickers", order: 2, alt: "Headliner Diner — sticker" },
  { id: 7, title: "Sticker Item 3", src: "2 (5).png", category: "stickers", order: 3, alt: "Headliner Diner — sticker" },
  { id: 8, title: "Sticker Item 4", src: "3 (5).png", category: "stickers", order: 4, alt: "Headliner Diner — sticker" },
  { id: 9, title: "Accessory Item 1", src: "Gemini_Generated_Image_w2pkq7w2pkq7w2pk.png", category: "accessories", order: 1, alt: "Headliner Diner — accessory branding" },
  { id: 10, title: "Accessory Item 2", src: "Gemini_Generated_Image_dyubr6dyubr6dyub — копия.png", category: "accessories", order: 2, alt: "Headliner Diner — accessory branding" },
  { id: 11, title: "Accessory Item 3", src: "Gemini_Generated_Image_dyubr6dyubr6dyub.png", category: "accessories", order: 3, alt: "Headliner Diner — accessory branding" },
  { id: 12, title: "Accessory Item 4", src: "Gemini_Generated_Image_ruektjruektjruek — копия (2).png", category: "accessories", order: 4, alt: "Headliner Diner — accessory branding" },
  { id: 13, title: "Accessory Item 5", src: "Gemini_Generated_Image_ruektjruektjruek — копия (3).png", category: "accessories", order: 5, alt: "Headliner Diner — accessory branding" },
  { id: 14, title: "Accessory Item 6", src: "Gemini_Generated_Image_ruektjruektjruek — копия.png", category: "accessories", order: 6, alt: "Headliner Diner — accessory branding" },
  { id: 15, title: "Accessory Item 7", src: "Gemini_Generated_Image_ruektjruektjruek.png", category: "accessories", order: 7, alt: "Headliner Diner — accessory branding" },
  { id: 16, title: "Accessory Item 8", src: "Gemini_Generated_Image_w2pkq7w2pkq7w2pk — копия (2).png", category: "accessories", order: 8, alt: "Headliner Diner — accessory branding" },
  { id: 17, title: "Accessory Item 9", src: "Gemini_Generated_Image_w2pkq7w2pkq7w2pk — копия.png", category: "accessories", order: 9, alt: "Headliner Diner — accessory branding" }
];

const grid = document.getElementById('assetGrid');
const filters = Array.from(document.querySelectorAll('.filter'));

function renderGrid(category = 'all'){
  const list = assets.slice().sort((a,b)=>a.order - b.order);
  const filtered = category === 'all' ? list : list.filter(x=>x.category===category);
  grid.innerHTML = '';
  filtered.forEach(a => {
    const btn = document.createElement('button');
    btn.className = 'asset';
    btn.setAttribute('data-id', a.id);
    btn.setAttribute('aria-label', a.title);
    btn.innerHTML = `<img src="${a.src}" alt="${a.alt}" loading="lazy"><div style="padding:8px 6px"><div style="font-weight:600">${a.title}</div><div style="color:#666;font-size:13px;margin-top:4px">${a.category}</div></div>`;
    btn.addEventListener('click', ()=> openLightbox(a));
    grid.appendChild(btn);
  });
}

filters.forEach(f => {
  f.addEventListener('click', ()=>{
    filters.forEach(x=>x.classList.remove('active'));
    f.classList.add('active');
    renderGrid(f.dataset.cat);
  });
});

renderGrid('all');

const lightbox = document.getElementById('lightbox');
const lbImage = document.getElementById('lbImage');
const lbCaption = document.getElementById('lbCaption');
const lbClose = document.getElementById('lbClose');
let lastFocused = null;

function openLightbox(asset){
  lastFocused = document.activeElement;
  lbImage.src = asset.src;
  lbImage.alt = asset.alt || asset.title;
  lbCaption.textContent = asset.title;
  lightbox.setAttribute('aria-hidden', 'false');
  lbClose.focus();
  document.body.style.overflow = 'hidden';
}

function closeLightbox(){
  lightbox.setAttribute('aria-hidden', 'true');
  lbImage.src = '';
  lbCaption.textContent = '';
  document.body.style.overflow = '';
  if(lastFocused) lastFocused.focus();
}

lbClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e)=>{ if(e.target===lightbox) closeLightbox(); });

document.addEventListener('keydown', (e)=>{
  if(e.key === 'Escape' && lightbox.getAttribute('aria-hidden') === 'false') closeLightbox();
});

function handleContact(e){
  e.preventDefault();
  alert('Thank you! Your message has been sent (placeholder).');
  e.target.reset();
}

// Menu ordering functionality
let menuItemCounter = 0;

function addMenuItem() {
  const list = document.getElementById('menuItemsList');
  const itemDiv = document.createElement('div');
  itemDiv.className = 'menu-item-row';
  itemDiv.dataset.itemId = menuItemCounter++;
  
  itemDiv.innerHTML = `
    <div class="item-row-content">
      <input type="text" name="menuItems[${itemDiv.dataset.itemId}][name]" placeholder="Item name" class="item-name" required />
      <input type="number" name="menuItems[${itemDiv.dataset.itemId}][quantity]" placeholder="Qty" min="1" class="item-quantity" required />
      <input type="number" name="menuItems[${itemDiv.dataset.itemId}][price]" placeholder="Price per unit" min="0" step="0.01" class="item-price" required />
      <span class="item-total">$0.00</span>
      <button type="button" class="remove-item-btn" onclick="removeMenuItem(this)">×</button>
    </div>
  `;
  
  list.appendChild(itemDiv);
  
  // Add event listeners for quantity and price changes
  const quantityInput = itemDiv.querySelector('.item-quantity');
  const priceInput = itemDiv.querySelector('.item-price');
  const totalSpan = itemDiv.querySelector('.item-total');
  
  function updateItemTotal() {
    const quantity = parseFloat(quantityInput.value) || 0;
    const price = parseFloat(priceInput.value) || 0;
    const total = (quantity * price).toFixed(2);
    totalSpan.textContent = `$${total}`;
    updateOrderSummary();
  }
  
  quantityInput.addEventListener('input', updateItemTotal);
  priceInput.addEventListener('input', updateItemTotal);
}

function removeMenuItem(button) {
  const itemRow = button.closest('.menu-item-row');
  itemRow.remove();
  updateOrderSummary();
}

function updateOrderSummary() {
  const items = document.querySelectorAll('.menu-item-row');
  let totalItems = 0;
  let totalPrice = 0;
  
  items.forEach(item => {
    const quantity = parseFloat(item.querySelector('.item-quantity').value) || 0;
    const price = parseFloat(item.querySelector('.item-price').value) || 0;
    totalItems += quantity;
    totalPrice += quantity * price;
  });
  
  document.getElementById('totalItems').textContent = totalItems;
  document.getElementById('totalPrice').textContent = `$${totalPrice.toFixed(2)}`;
}

// Initialize add item button
document.addEventListener('DOMContentLoaded', () => {
  const addBtn = document.getElementById('addMenuItem');
  if (addBtn) {
    addBtn.addEventListener('click', addMenuItem);
    // Add one initial item
    addMenuItem();
  }
});

function handleReservation(e){
  e.preventDefault();
  const formData = new FormData(e.target);
  const data = Object.fromEntries(formData);
  
  // Collect menu items data
  const menuItemsData = [];
  const items = document.querySelectorAll('.menu-item-row');
  items.forEach(item => {
    const name = item.querySelector('.item-name').value;
    const quantity = item.querySelector('.item-quantity').value;
    const price = item.querySelector('.item-price').value;
    if (name && quantity && price) {
      menuItemsData.push({ name, quantity, price, total: (parseFloat(quantity) * parseFloat(price)).toFixed(2) });
    }
  });
  
  console.log('Reservation data:', data);
  console.log('Menu items:', menuItemsData);
  
  const summary = `Reservation submitted!\n\nTotal Items: ${document.getElementById('totalItems').textContent}\nTotal Price: ${document.getElementById('totalPrice').textContent}\n\nWe will contact you within 24 hours.`;
  alert(summary);
  e.target.reset();
  
  // Clear menu items
  document.getElementById('menuItemsList').innerHTML = '';
  menuItemCounter = 0;
  addMenuItem();
}

document.getElementById('bookBtn').addEventListener('click', ()=>document.getElementById('reservations').scrollIntoView({behavior:'smooth'}));
document.getElementById('bookHero').addEventListener('click', ()=>document.getElementById('reservations').scrollIntoView({behavior:'smooth'}));

// Hide header on scroll down, show on scroll up
let lastScrollTop = 0;
const header = document.querySelector('.site-header');
const main = document.querySelector('main');
let ticking = false;

// Calculate header height and set main padding (keep it constant)
function updateMainPadding() {
  const headerHeight = header.offsetHeight;
  main.style.paddingTop = headerHeight + 'px';
}

// Initialize padding on page load
updateMainPadding();

// Update padding on resize
window.addEventListener('resize', updateMainPadding);

function handleScroll() {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  const headerHeight = header.offsetHeight;
  
  if (scrollTop > headerHeight * 0.5) {
    if (scrollTop > lastScrollTop && scrollTop > headerHeight) {
      // Scrolling down - hide header (keep padding constant to prevent content jump)
      header.classList.add('hidden');
    } else if (scrollTop < lastScrollTop) {
      // Scrolling up - show header
      header.classList.remove('hidden');
    }
  } else {
    // Near top of page, always show header
    header.classList.remove('hidden');
  }
  
  lastScrollTop = scrollTop;
  ticking = false;
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(handleScroll);
    ticking = true;
  }
});

// Auto-scrolling carousel for experience section
(function() {
  const carousel = document.getElementById('expCarousel');
  if (!carousel) return;
  
  const images = carousel.querySelectorAll('.exp-carousel-item');
  if (images.length === 0) return;
  
  let currentIndex = 0;
  const totalImages = images.length;
  
  function nextSlide() {
    currentIndex = (currentIndex + 1) % totalImages;
    const translateX = -currentIndex * (100 / totalImages);
    carousel.style.transform = `translateX(${translateX}%)`;
  }
  
  // Auto-scroll every 4 seconds
  setInterval(nextSlide, 4000);
})();

// Auto-scrolling carousel for work process section
(function() {
  const carousel = document.getElementById('workProcessCarousel');
  if (!carousel) return;
  
  const images = carousel.querySelectorAll('.work-process-carousel-item');
  if (images.length === 0) return;
  
  let currentIndex = 0;
  const totalImages = images.length;
  
  function nextSlide() {
    currentIndex = (currentIndex + 1) % totalImages;
    const translateX = -currentIndex * (100 / totalImages);
    carousel.style.transform = `translateX(${translateX}%)`;
  }
  
  // Auto-scroll every 4 seconds
  setInterval(nextSlide, 4000);
})();
