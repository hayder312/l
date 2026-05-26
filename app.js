const products = [
  {id:1,name:'زيت زيتون بكر 1 لتر',price:59,category:'food',img:'https://source.unsplash.com/400x300/?olive-oil'},
  {id:2,name:'زعتر مجفف 200غ',price:12,category:'spices',img:'https://source.unsplash.com/400x300/?thyme'},
  {id:3,name:'هيل مطحون 100غ',price:18,category:'spices',img:'https://source.unsplash.com/400x300/?cardamom'},
  {id:4,name:'شاي أحمر وسط 200غ',price:22,category:'drinks',img:'https://source.unsplash.com/400x300/?tea'},
  {id:5,name:'سكر أبيض 1 كجم',price:8,category:'food',img:'https://source.unsplash.com/400x300/?sugar'},
  {id:6,name:'شوكولاتة داكنة',price:9,category:'sweets',img:'https://source.unsplash.com/400x300/?dark-chocolate'},
  {id:7,name:'معجون طماطم 400غ',price:5,category:'canned',img:'https://source.unsplash.com/400x300/?tomato-paste'},
  {id:8,name:'صابون غسيل 3 لتر',price:25,category:'cleaning',img:'https://source.unsplash.com/400x300/?laundry-detergent'},
  {id:9,name:'بهار مشاوي 150غ',price:14,category:'spices',img:'https://source.unsplash.com/400x300/?grill-spices'},
  {id:10,name:'قهوة سريعة التحضير',price:33,category:'herbs',img:'https://source.unsplash.com/400x300/?instant-coffee'},
  {id:11,name:'مربي فراولة',price:11,category:'sweets',img:'https://source.unsplash.com/400x300/?strawberry-jam'},
  {id:12,name:'معلبات تونة',price:10,category:'canned',img:'https://source.unsplash.com/400x300/?tuna'},
  {id:13,name:'مناديل مطبخ',price:6,category:'home',img:'https://source.unsplash.com/400x300/?kitchen-towels'},
  {id:14,name:'عسل نحل طبيعي 500غ',price:45,category:'food',img:'https://source.unsplash.com/400x300/?honey'},
  {id:15,name:'زعفران أصلي 1غ',price:120,category:'spices',img:'https://source.unsplash.com/400x300/?saffron'},
  {id:16,name:'حليب معلب 1 لتر',price:7,category:'canned',img:'https://source.unsplash.com/400x300/?canned-milk'},
  {id:17,name:'مكسرات مشكل 250غ',price:30,category:'sweets',img:'https://source.unsplash.com/400x300/?mixed-nuts'},
  {id:18,name:'مبيض ملابس 2 لتر',price:13,category:'cleaning',img:'https://source.unsplash.com/400x300/?bleach'},
  {id:19,name:'أرز بسمتي 5 كجم',price:75,category:'food',img:'https://source.unsplash.com/400x300/?basmati-rice'},
  {id:20,name:'خليط بهارات بيتية',price:9,category:'spices',img:'https://source.unsplash.com/400x300/?mixed-spices'},
  {id:21,name:'أبو جنه العراقي (4U) بهارات مشكلة',price:28,category:'spices',img:'https://source.unsplash.com/400x300/?iraqi-spices'},
  {id:22,name:'أبو جنه العراقي (4U) قهوة بن عربي',price:65,category:'herbs',img:'https://source.unsplash.com/400x300/?arabic-coffee'},
  {id:23,name:'شامية عصير ليمون 1لتر',price:6,category:'drinks',img:'https://source.unsplash.com/400x300/?lemon-juice'},
  {id:24,name:'شامية عصائر مشكلة 1لتر',price:7,category:'drinks',img:'https://source.unsplash.com/400x300/?fruit-juice'},
  {id:25,name:'م عصاير تمر هندي 500مل',price:5,category:'drinks',img:'https://source.unsplash.com/400x300/?tamarind-juice'},
  {id:26,name:'دبس رمان 350غ',price:22,category:'food',img:'https://source.unsplash.com/400x300/?pomegranate-molasses'},
  {id:27,name:'سمسم محمص 200غ',price:18,category:'food',img:'https://source.unsplash.com/400x300/?toasted-sesame'},
  {id:28,name:'كركم 250غ',price:11,category:'spices',img:'https://source.unsplash.com/400x300/?turmeric'},
  {id:29,name:'كمون 200غ',price:10,category:'spices',img:'https://source.unsplash.com/400x300/?cumin'},
  {id:30,name:'مرطبان عسل أصلي صغير 250غ',price:25,category:'food',img:'https://source.unsplash.com/400x300/?small-honey-jar'},
  {id:31,name:'مربى التمر',price:14,category:'sweets',img:'https://source.unsplash.com/400x300/?date-jam'},
  {id:32,name:'معلبات فاصولياء 400غ',price:6,category:'canned',img:'https://source.unsplash.com/400x300/?canned-beans'},
  {id:33,name:'مسحوق غسيل عائلي 3كجم',price:55,category:'cleaning',img:'https://source.unsplash.com/400x300/?washing-powder'},
  {id:34,name:'مخلل مشكل 1كغ',price:20,category:'canned',img:'https://source.unsplash.com/400x300/?mixed-pickles'},
  {id:35,name:'صلصة حارة 330مل',price:8,category:'food',img:'https://source.unsplash.com/400x300/?hot-sauce'},
  {id:36,name:'شاي أخضر 100غ',price:19,category:'drinks',img:'https://source.unsplash.com/400x300/?green-tea'},
  {id:37,name:'بان كيك سائل جاهز',price:12,category:'food',img:'https://source.unsplash.com/400x300/?pancake-batter'},
  {id:38,name:'زبيب أحمر 250غ',price:16,category:'sweets',img:'https://source.unsplash.com/400x300/?raisins'},
  {id:39,name:'شامبو ثلاثي 400مل',price:27,category:'cleaning',img:'https://source.unsplash.com/400x300/?shampoo-bottle'},
  {id:40,name:'منظف أرضيات 1لتر',price:17,category:'cleaning',img:'https://source.unsplash.com/400x300/?floor-cleaner'},
  {id:41,name:'عود بخور عراقي',price:35,category:'home',img:'https://source.unsplash.com/400x300/?incense'},
  {id:42,name:'فول سوداني محمص',price:14,category:'sweets',img:'https://source.unsplash.com/400x300/?roasted-peanuts'},
  {id:43,name:'مربط عود قهوة',price:40,category:'herbs',img:'https://source.unsplash.com/400x300/?coffee-sticks'},
  {id:44,name:'صوص شوكولاتة 500غ',price:21,category:'sweets',img:'https://source.unsplash.com/400x300/?chocolate-sauce'},
  {id:45,name:'شاي كرك 200غ',price:24,category:'drinks',img:'https://source.unsplash.com/400x300/?karak-tea'},
  {id:46,name:'فواكه مجففة مشكلة 300غ',price:32,category:'sweets',img:'https://source.unsplash.com/400x300/?dried-fruits'},
  {id:47,name:'علبة كبريت منزلية',price:3,category:'home',img:'https://source.unsplash.com/400x300/?matches'},
  {id:48,name:'جبنة مثلثات',price:9,category:'canned',img:'https://source.unsplash.com/400x300/?cheese-triangles'},
  {id:49,name:'كرتون مياه صغيرة 6 قطع',price:12,category:'drinks',img:'https://source.unsplash.com/400x300/?bottled-water'},
  {id:50,name:'لبنة بلد 250غ',price:10,category:'food',img:'https://source.unsplash.com/400x300/?labneh'},
  {id:51,name:'عصير برتقال شامي 1لتر',price:8,category:'drinks',img:'https://source.unsplash.com/400x300/?orange-juice'},
  {id:52,name:'عصير تفاح شامي 1لتر',price:8,category:'drinks',img:'https://source.unsplash.com/400x300/?apple-juice'},
  {id:53,name:'عصير رمان شامي 1لتر',price:10,category:'drinks',img:'https://source.unsplash.com/400x300/?pomegranate-juice'},
  {id:54,name:'خميرة فورية 125غ',price:4,category:'food',img:'https://source.unsplash.com/400x300/?yeast'},
  {id:55,name:'طحين قمح 1كغ',price:18,category:'food',img:'https://source.unsplash.com/400x300/?wheat-flour'},
  {id:56,name:'تمر سكري 1كغ',price:40,category:'food',img:'https://source.unsplash.com/400x300/?sugary-dates'},
  {id:57,name:'فول مدخن معلب 400غ',price:7,category:'canned',img:'https://source.unsplash.com/400x300/?smoked-beans'},
  {id:58,name:'عدس أحمر 1كغ',price:9,category:'food',img:'https://source.unsplash.com/400x300/?red-lentils'},
  {id:59,name:'سمن بلدي 450غ',price:35,category:'food',img:'https://source.unsplash.com/400x300/?ghee'},
  {id:60,name:'مخلل خيار 500غ',price:6,category:'canned',img:'https://source.unsplash.com/400x300/?pickled-cucumber'},
  {id:61,name:'زبادي لبن بلدي 400غ',price:5,category:'canned',img:'https://source.unsplash.com/400x300/?yogurt'},
  {id:62,name:'جبنة قشقوان 500غ',price:28,category:'canned',img:'https://source.unsplash.com/400x300/?kashek-cheese'},
  {id:63,name:'كعك حلواني تقليدي',price:22,category:'sweets',img:'https://source.unsplash.com/400x300/?traditional-sweets'},
  {id:64,name:'شيبس بطاطا 150غ',price:5,category:'sweets',img:'https://source.unsplash.com/400x300/?potato-chips'},
  {id:65,name:'بسكويت سادة 400غ',price:7,category:'sweets',img:'https://source.unsplash.com/400x300/?plain-biscuits'},
  {id:66,name:'علكة نعناع 50غ',price:2,category:'sweets',img:'https://source.unsplash.com/400x300/?mint-gum'},
  {id:67,name:'كاكاو سادة 200غ',price:12,category:'food',img:'https://source.unsplash.com/400x300/?cocoa-powder'},
  {id:68,name:'مربى مشكل 450غ',price:13,category:'sweets',img:'https://source.unsplash.com/400x300/?mixed-jam'},
  {id:69,name:'طماطم مجففة 150غ',price:20,category:'food',img:'https://source.unsplash.com/400x300/?sun-dried-tomatoes'},
  {id:70,name:'صنوبر 100غ',price:45,category:'sweets',img:'https://source.unsplash.com/400x300/?pine-nuts'},
  {id:71,name:'سكر بني 1كغ',price:10,category:'food',img:'https://source.unsplash.com/400x300/?brown-sugar'},
  {id:72,name:'لبان عربي 75غ',price:18,category:'home',img:'https://source.unsplash.com/400x300/?arabic-incense'},
  {id:73,name:'بهارات كبسة 200غ',price:15,category:'spices',img:'https://source.unsplash.com/400x300/?kabsa-spices'},
  {id:74,name:'صلصة طماطم حارة 500مل',price:9,category:'food',img:'https://source.unsplash.com/400x300/?spicy-tomato-sauce'},
  {id:75,name:'فلفل أسود مطحون 100غ',price:8,category:'spices',img:'https://source.unsplash.com/400x300/?black-pepper'},
  {id:76,name:'قهوة عربية 250غ',price:60,category:'herbs',img:'https://source.unsplash.com/400x300/?arabic-coffee-beans'},
  {id:77,name:'تمر دقلة نور 1كغ',price:70,category:'food',img:'https://source.unsplash.com/400x300/?deglet-noor-dates'},
  {id:78,name:'شاي نعناع أوراق 100غ',price:14,category:'drinks',img:'https://source.unsplash.com/400x300/?mint-tea'},
  {id:79,name:'مرق ماجي 24غم',price:2,category:'food',img:'https://source.unsplash.com/400x300/?bouillon-cube'},
  {id:80,name:'سائل جلي أطباق 1لتر',price:8,category:'cleaning',img:'https://source.unsplash.com/400x300/?dishwashing-liquid'},
  {id:81,name:'منظف زجاج 500مل',price:6,category:'cleaning',img:'https://source.unsplash.com/400x300/?glass-cleaner'},
  {id:82,name:'منعم ملابس 1لتر',price:9,category:'cleaning',img:'https://source.unsplash.com/400x300/?fabric-softener'},
  {id:83,name:'أكياس تفريز 50 قطعة',price:5,category:'home',img:'https://source.unsplash.com/400x300/?freezer-bags'},
  {id:84,name:'لبن مجفف 400غ',price:20,category:'food',img:'https://source.unsplash.com/400x300/?milk-powder'},
  {id:85,name:'زبدة 200غ',price:22,category:'food',img:'https://source.unsplash.com/400x300/?butter'},
  {id:86,name:'تونة فاخرة 185غ',price:12,category:'canned',img:'https://source.unsplash.com/400x300/?premium-tuna'},
  {id:87,name:'معجون فلفل حار 200غ',price:6,category:'food',img:'https://source.unsplash.com/400x300/?pepper-paste'},
  {id:88,name:'خل أبيض 1لتر',price:4,category:'food',img:'https://source.unsplash.com/400x300/?white-vinegar'},
  {id:89,name:'دقيق ذرة 500غ',price:7,category:'food',img:'https://source.unsplash.com/400x300/?cornmeal'},
  {id:90,name:'شاي سيلاني 500غ',price:30,category:'drinks',img:'https://source.unsplash.com/400x300/?ceylon-tea'},
  {id:91,name:'مشروب طاقة 250مل',price:6,category:'drinks',img:'https://source.unsplash.com/400x300/?energy-drink'},
  {id:92,name:'علبة بصل مقطع 400غ',price:5,category:'canned',img:'https://source.unsplash.com/400x300/?canned-onions'},
  {id:93,name:'حلاوة طحينية 350غ',price:15,category:'sweets',img:'https://source.unsplash.com/400x300/?halva'},
  {id:94,name:'صابون يدين معطر',price:4,category:'cleaning',img:'https://source.unsplash.com/400x300/?hand-soap'},
  {id:95,name:'شوكولاتة أطفال 20غ',price:1,category:'sweets',img:'https://source.unsplash.com/400x300/?kids-chocolate'},
  {id:96,name:'فول سوداني مملح 200غ',price:10,category:'sweets',img:'https://source.unsplash.com/400x300/?salted-peanuts'},
  {id:97,name:'معلقة بهارات مشكلة 100غ',price:7,category:'spices',img:'https://source.unsplash.com/400x300/?mixed-spice-spoon'},
  {id:98,name:'مقص مطبخ صغير',price:6,category:'home',img:'https://source.unsplash.com/400x300/?kitchen-scissors'},
  {id:99,name:'عود بخور فاخر',price:50,category:'home',img:'https://source.unsplash.com/400x300/?premium-incense'},
  {id:100,name:'مياه غازية صندوق 6 قطع',price:14,category:'drinks',img:'https://source.unsplash.com/400x300/?soda-pack'}
];

let state = {
  products: products,
  filter: 'all',
  query: '',
  cart: {}
};

const productsGrid = document.getElementById('products-grid');
const searchInput = document.getElementById('search');
const categorySelect = document.getElementById('categoryFilter');
const cartBtn = document.getElementById('cart-btn');
const cartCount = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const closeCart = document.getElementById('close-cart');
const cartItemsEl = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout');

function formatPrice(n){return n.toLocaleString('ar-IQ')}

function renderProducts(){
  productsGrid.innerHTML = '';
  const query = state.query.trim().toLowerCase();
  const filtered = state.products.filter(p=>{
    if(state.filter!=='all' && p.category!==state.filter) return false;
    if(query && !p.name.toLowerCase().includes(query)) return false;
    return true;
  });
  if(filtered.length===0){
    productsGrid.innerHTML = '<p>لا توجد نتائج.</p>';
    return;
  }
  filtered.forEach(p=>{
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h4>${p.name}</h4>
      <div class="price">${formatPrice(p.price)} د.ع</div>
      <div style="margin-top:auto;display:flex;gap:8px;justify-content:flex-end;">
        <button class="btn outline" onclick="viewDetails(${p.id})">عرض</button>
        <button class="btn primary" onclick="addToCart(${p.id})">إضافة للسلة</button>
      </div>
    `;
    productsGrid.appendChild(card);
  });
}

function viewDetails(id){
  const p = products.find(x=>x.id===id);
  alert(p.name + '\nالسعر: ' + formatPrice(p.price) + ' د.ع');
}

function addToCart(id){
  state.cart[id] = (state.cart[id]||0) + 1;
  updateCartUI();
  showCartBrief();
}

function updateCartUI(){
  const count = Object.values(state.cart).reduce((s,n)=>s+n,0);
  cartCount.textContent = count;
}

function showCartBrief(){
  // small feedback
  cartBtn.animate([{transform:'scale(1)'},{transform:'scale(1.06)'},{transform:'scale(1)'}],{duration:220});
}

function openCart(){
  renderCart();
  cartModal.classList.remove('hidden');
  cartModal.setAttribute('aria-hidden','false');
}

function closeCartModal(){
  cartModal.classList.add('hidden');
  cartModal.setAttribute('aria-hidden','true');
}

function renderCart(){
  cartItemsEl.innerHTML = '';
  const ids = Object.keys(state.cart);
  if(ids.length===0){cartItemsEl.innerHTML='<p>السلة فارغة.</p>';cartTotalEl.textContent='0';return}
  let total=0;
  ids.forEach(id=>{
    const qty = state.cart[id];
    const p = products.find(x=>x.id==id);
    const row = document.createElement('div');
    row.style.display='flex';row.style.justifyContent='space-between';row.style.marginBottom='8px';
    row.innerHTML = `<div style="flex:1">${p.name} <small style='color:#666'>×${qty}</small></div><div style='min-width:80px;text-align:left'>${formatPrice(p.price*qty)} د.ع <button style='margin-right:8px' onclick='removeItem(${id})'>حذف</button></div>`;
    cartItemsEl.appendChild(row);
    total += p.price * qty;
  });
  cartTotalEl.textContent = formatPrice(total);
}

function removeItem(id){
  delete state.cart[id];
  renderCart();
  updateCartUI();
}

function checkout(){
  if(Object.keys(state.cart).length===0){alert('السلة فارغة');return}
  alert('تم إرسال طلبك للتجهيز. شكرًا لتسوقك.');
  state.cart = {};
  renderCart();
  updateCartUI();
  closeCartModal();
}

// Search and filter handlers
searchInput.addEventListener('input',e=>{state.query=e.target.value;renderProducts();});
categorySelect.addEventListener('change',e=>{state.filter=e.target.value;renderProducts();});
cartBtn.addEventListener('click',openCart);
closeCart.addEventListener('click',closeCartModal);
checkoutBtn.addEventListener('click',checkout);

// Nav toggle for small screens
const navToggle = document.querySelector('.nav-toggle');
navToggle.addEventListener('click',()=>{
  const ul = document.querySelector('.nav-list');
  const expanded = navToggle.getAttribute('aria-expanded')==='true';
  navToggle.setAttribute('aria-expanded',!expanded);
  ul.style.display = expanded ? 'none' : 'flex';
});

// Initialize
renderProducts();
updateCartUI();

// Expose functions to global for inline handlers
window.addToCart = addToCart;
window.viewDetails = viewDetails;
window.removeItem = removeItem;
