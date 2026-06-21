const products = [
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
];

let cart = [];

const productsDiv = document.getElementById("products");
const cartDiv = document.getElementById("cart");
const totalDiv = document.getElementById("total");
const paybox = document.getElementById("paybox");
const toast = document.getElementById("toast");

renderProducts();
renderCart();

function renderProducts() {
  productsDiv.innerHTML = "";

  products.forEach((item, i) => {
    productsDiv.innerHTML += `
      <div class="card" style="animation-delay:${i * 0.08}s">
        <h3>🔥 ${item.n}</h3>
        <div class="price">السعر: <span>${item.p}</span> جنيه</div>
        <button class="add-btn" onclick="addToCart(${i})">أضف للسلة</button>
      </div>
    `;
  });
}

function addToCart(index) {
  cart.push(products[index]);
  renderCart();
  showToast(`تمت إضافة ${products[index].n} إلى السلة 🛒`);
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
          <div class="sub">${item.p} جنيه</div>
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
  paybox.classList.add("show");
}

function closePay() {
  paybox.classList.remove("show");
}

function sendOrder() {
  if (cart.length === 0) {
    showToast("السلة فارغة");
    return;
  }

  const pubgId = document.getElementById("pubgId").value.trim();
  const senderNumber = document.getElementById("senderNumber").value.trim();
  const customerInfo = document.getElementById("customerInfo").value.trim();
  const paymentImage = document.getElementById("paymentImage").files[0];

  if (!pubgId) {
    alert("اكتب PUBG ID");
    return;
  }

  if (!senderNumber) {
    alert("اكتب رقم اللي حوّل منه");
    return;
  }

  let total = 0;
  let msg = `🔥 طلب جديد من Godzila Store\n\n`;

  msg += `🎮 PUBG ID: ${pubgId}\n`;
  msg += `📱 رقم التحويل: ${senderNumber}\n`;

  if (customerInfo) {
    msg += `📝 البيانات الإضافية: ${customerInfo}\n`;
  }

  msg += `\n🛒 الطلبات:\n`;

  cart.forEach((item) => {
    total += item.p;
    msg += `• ${item.n} - ${item.p} جنيه\n`;
  });

  msg += `\n💰 الإجمالي: ${total} جنيه\n`;
  msg += `💳 التحويل على فودافون كاش: 01020815718\n`;

  if (paymentImage) {
    msg += `📷 العميل أرفق صورة تحويل وسيقوم بإرسالها في واتساب بعد فتح المحادثة\n`;
  } else {
    msg += `📷 لم يتم إرفاق صورة تحويل\n`;
  }

  msg += `\nشكراً ❤️`;

  const phone = "201515815718"; // رقم واتساب بصيغة دولية بدون +
  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;

  window.open(whatsappUrl, "_blank");

  showToast("تم تجهيز الطلب وفتح واتساب");
  closePay();
}

/* توست */
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

/* قفل صندوق الدفع لو ضغط برّه */
paybox.addEventListener("click", function (e) {
  if (e.target === paybox) {
    closePay();
  }
});