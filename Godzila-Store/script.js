const defaultProducts = {
  pubg: [
    { n: "60 UC", p: 60 },
    { n: "120 UC", p: 120 },
    { n: "180 UC", p: 180 },
    { n: "325 UC", p: 270 },
    { n: "660 UC", p: 540 },
    { n: "985 UC", p: 810 },
    { n: "1800 UC", p: 1325 },
    { n: "2460 UC", p: 1855 },
    { n: "3850 UC", p: 2650 },
    { n: "8100 UC", p: 5300 },
    { n: "16200 UC", p: 10600 },
    { n: "24300 UC", p: 15900 }
  ],

  fc: [
    { n: "8+40 نقاط", p: 25 },
    { n: "20+100 نقاط", p: 70 },
    { n: "104+520 نقاط", p: 270 },
    { n: "214+1070 نقاط", p: 550 },
    { n: "440+2200 نقاط", p: 1050 },
    { n: "1150+5750 نقاط", p: 2550 },
    { n: "2400+12000 نقاط", p: 5200 }
  ],

  ff: [
    { n: "110 💎", p: 70 },
    { n: "231 💎", p: 120 },
    { n: "341 💎", p: 160 },
    { n: "543 💎", p: 270 },
    { n: "1040 💎", p: 560 },
    { n: "1771 💎", p: 800 },
    { n: "2002 💎", p: 1000 },
    { n: "3000 💎", p: 1500 }
  ],

  cod: [
    { n: "30 نقطة", p: 25 },
    { n: "80 نقطة", p: 60 },
    { n: "420 نقطة", p: 230 },
    { n: "880 نقطة", p: 460 },
    { n: "2400 نقطة", p: 1200 },
    { n: "5000 نقطة", p: 2300 },
    { n: "10800 نقطة", p: 4550 },
    { n: "21600 نقطة", p: 9200 },
    { n: "32400 نقطة", p: 13600 },
    { n: "43200 نقطة", p: 18200 },
    { n: "54000 نقطة", p: 22600 }
  ],

  tiktok: [
    { n: "150 عملة", p: 130 },
    { n: "350 عملة", p: 210 },
    { n: "500 عملة", p: 300 },
    { n: "700 عملة", p: 415 },
    { n: "1000 عملة", p: 580 },
    { n: "2000 عملة", p: 1150 },
    { n: "3000 عملة", p: 1720 },
    { n: "4000 عملة", p: 2270 },
    { n: "5000 عملة", p: 2840 },
    { n: "7000 عملة", p: 3970 },
    { n: "10000 عملة", p: 5700 },
    { n: "15000 عملة", p: 8500 },
    { n: "20000 عملة", p: 11500 },
    { n: "30000 عملة", p: 17000 },
    { n: "50000 عملة", p: 27800 },
    { n: "100000 عملة", p: 555800 }
  ]
};

const savedProducts = JSON.parse(localStorage.getItem("godzilaProducts")) || defaultProducts;

const games = {
  pubg: {
    title: "باقات PUBG UC",
    displayName: "PUBG",
    fields: [
      { id: "playerId", label: "🎮 معرف اللاعب PUBG ID", type: "text" },
      { id: "senderNumber", label: "📱 رقم اللي حوّل منه", type: "text" },
      { id: "customerInfo", label: "📝 بيانات إضافية", type: "textarea", required: false }
    ],
    products: savedProducts.pubg
  },

  fc: {
    title: "باقات EA Sports FC Mobile",
    displayName: "EA Sports FC Mobile",
    fields: [
      { id: "customerName", label: "👤 الاسم", type: "text" },
      { id: "senderNumber", label: "📱 رقم اللي حوّل منه", type: "text" },
      { id: "uid", label: "🆔 UID", type: "text" }
    ],
    products: savedProducts.fc
  },

  ff: {
    title: "باقات Free Fire",
    displayName: "Free Fire",
    fields: [
      { id: "customerName", label: "👤 الاسم", type: "text" },
      { id: "senderNumber", label: "📱 رقم اللي حوّل منه", type: "text" },
      { id: "playerId", label: "🎮 معرف اللاعب", type: "text" }
    ],
    products: savedProducts.ff
  },

  cod: {
    title: "باقات Call of Duty",
    displayName: "Call of Duty",
    fields: [
      { id: "customerName", label: "👤 الاسم", type: "text" },
      { id: "senderNumber", label: "📱 رقم اللي حوّل منه", type: "text" },
      { id: "playerId", label: "🎮 معرف اللاعب", type: "text" }
    ],
    products: savedProducts.cod
  },

  tiktok: {
    title: "باقات TikTok Coins",
    displayName: "TikTok",
    fields: [
      { id: "customerName", label: "👤 الاسم", type: "text" },
      { id: "senderNumber", label: "📱 رقم اللي حوّل منه", type: "text" },
      { id: "username", label: "📛 اليوزر نيم", type: "text" }
    ],
    products: savedProducts.tiktok
  }
};

let currentGame = "pubg";
let cart = [];

const productsDiv = document.getElementById("products");
const cartDiv = document.getElementById("cart");
const totalDiv = document.getElementById("total");
const paybox = document.getElementById("paybox");
const toast = document.getElementById("toast");
const gameTitle = document.getElementById("gameTitle");
const gameMeta = document.getElementById("gameMeta");
const dynamicFields = document.getElementById("dynamicFields");
const payTitle = document.getElementById("payTitle");
const searchInput = document.getElementById("searchInput");

renderProducts();
renderCart();

function selectGame(gameKey, btn) {
  currentGame = gameKey;
  gameTitle.textContent = games[gameKey].title;
  document.querySelectorAll(".game-tab").forEach(tab => tab.classList.remove("active"));
  btn.classList.add("active");
  if (searchInput) searchInput.value = "";
  renderProducts();
}

function renderProducts() {
  const game = games[currentGame];
  const search = (searchInput?.value || "").trim().toLowerCase();
  productsDiv.innerHTML = "";

  const filtered = game.products.filter(item => {
    return item.n.toLowerCase().includes(search) || String(item.p).includes(search);
  });

  gameMeta.textContent = `عدد الباقات: ${filtered.length}`;

  if (filtered.length === 0) {
    productsDiv.innerHTML = `<div class="cart-empty">لا توجد نتائج مطابقة 🔎</div>`;
    return;
  }

  filtered.forEach((item, i) => {
    const originalIndex = game.products.findIndex(p => p.n === item.n && p.p === item.p);

    productsDiv.innerHTML += `
      <div class="card" style="animation-delay:${i * 0.06}s">
        <h3>🔥 ${item.n}</h3>
        <div class="price">السعر: <span>${item.p}</span> جنيه</div>
        <button class="add-btn" onclick="addToCart('${currentGame}', ${originalIndex})">أضف للسلة</button>
      </div>
    `;
  });
}

function addToCart(gameKey, index) {
  const item = games[gameKey].products[index];
  cart.push({
    gameKey,
    gameName: games[gameKey].displayName,
    n: item.n,
    p: item.p
  });

  renderCart();
  showToast(`تمت إضافة ${item.n} إلى السلة 🛒`);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
  showToast("تم حذف المنتج من السلة");
}

function renderCart() {
  if (cart.length === 0) {
    cartDiv.innerHTML = `<div class="cart-empty">السلة فارغة حاليًا 🛒</div>`;
    totalDiv.textContent = "الإجمالي: 0 جنيه";
    return;
  }

  let total = 0;
  cartDiv.innerHTML = "";

  cart.forEach((item, index) => {
    total += item.p;
    cartDiv.innerHTML += `
      <div class="cart-item">
        <div class="info">
          <div class="name">${item.n}</div>
          <div class="sub">${item.gameName} • ${item.p} جنيه</div>
        </div>
        <button class="remove-btn" onclick="removeFromCart(${index})">×</button>
      </div>
    `;
  });

  totalDiv.textContent = `الإجمالي: ${total} جنيه`;
}

function openPay() {
  if (cart.length === 0) {
    showToast("السلة فارغة، أضف منتج أولًا");
    return;
  }

  const firstGame = cart[0].gameKey;
  const mixedGames = cart.some(item => item.gameKey !== firstGame);

  if (mixedGames) {
    alert("لازم الطلب يكون من نفس اللعبة فقط في المرة الواحدة");
    return;
  }

  buildPayFields(firstGame);
  payTitle.textContent = `💳 إتمام طلب ${games[firstGame].displayName}`;
  paybox.classList.add("show");
}

function closePay() {
  paybox.classList.remove("show");
}

function buildPayFields(gameKey) {
  const game = games[gameKey];
  dynamicFields.innerHTML = "";

  game.fields.forEach(field => {
    if (field.type === "textarea") {
      dynamicFields.innerHTML += `<textarea id="${field.id}" placeholder="${field.label}"></textarea>`;
    } else {
      dynamicFields.innerHTML += `<input id="${field.id}" type="text" placeholder="${field.label}" />`;
    }
  });
}

function sendOrder() {
  if (cart.length === 0) {
    showToast("السلة فارغة");
    return;
  }

  const orderGame = cart[0].gameKey;
  const game = games[orderGame];

  let data = {};
  let missing = false;

  game.fields.forEach(field => {
    const el = document.getElementById(field.id);
    const value = el ? el.value.trim() : "";
    data[field.id] = value;

    if (!value && field.required !== false) {
      missing = true;
    }
  });

  if (missing) {
    alert("من فضلك املأ كل البيانات المطلوبة");
    return;
  }

  const paymentImage = document.getElementById("paymentImage").files[0];

  let total = 0;
  let msg = `🔥 طلب جديد من Godzila Store\n\n`;
  msg += `🎮 اللعبة: ${game.displayName}\n\n`;

  game.fields.forEach(field => {
    const cleanLabel = field.label.replace(/[🎮📱📝👤🆔📛]/g, "").trim();
    msg += `${cleanLabel}: ${data[field.id] || "-"}\n`;
  });

  msg += `\n🛒 الطلبات:\n`;

  cart.forEach(item => {
    total += item.p;
    msg += `• ${item.n} - ${item.p} جنيه\n`;
  });

  msg += `\n💰 الإجمالي: ${total} جنيه\n`;
  msg += `💳 فودافون كاش: 01020815718\n`;

  if (paymentImage) {
    msg += `📷 العميل أرفق صورة تحويل وسيقوم بإرسالها يدويًا في الواتساب\n`;
  } else {
    msg += `📷 لم يتم إرفاق صورة تحويل\n`;
  }

  msg += `\nشكراً ❤️`;

  const phone = "201020815718";
  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;

  window.open(whatsappUrl, "_blank");
  closePay();
  showToast("تم تجهيز الطلب وفتح واتساب");
}

function copyVodafone() {
  navigator.clipboard.writeText("01020815718");
  showToast("تم نسخ رقم فودافون كاش");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

paybox.addEventListener("click", function (e) {
  if (e.target === paybox) {
    closePay();
  }
});