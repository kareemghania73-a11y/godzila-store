const defaultGames = {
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

let savedGames = JSON.parse(localStorage.getItem("godzilaProducts")) || JSON.parse(JSON.stringify(defaultGames));

function loadGameProducts() {
  const game = document.getElementById("gameSelect").value;
  const editor = document.getElementById("productsEditor");
  editor.innerHTML = "";

  savedGames[game].forEach((product, index) => {
    editor.innerHTML += `
      <div class="product-row">
        <input type="text" value="${product.n}" placeholder="اسم الباقة" onchange="updateName('${game}', ${index}, this.value)">
        <input type="number" value="${product.p}" placeholder="السعر" onchange="updatePrice('${game}', ${index}, this.value)">
        <button class="delete-btn" onclick="deleteProduct('${game}', ${index})">حذف</button>
      </div>
    `;
  });
}

function updateName(game, index, value) {
  savedGames[game][index].n = value;
}

function updatePrice(game, index, value) {
  savedGames[game][index].p = Number(value);
}

function deleteProduct(game, index) {
  savedGames[game].splice(index, 1);
  loadGameProducts();
}

function addNewProduct() {
  const game = document.getElementById("gameSelect").value;
  savedGames[game].push({ n: "باقة جديدة", p: 0 });
  loadGameProducts();
}

function saveProducts() {
  localStorage.setItem("godzilaProducts", JSON.stringify(savedGames));
  alert("تم حفظ التعديلات بنجاح ✅");
}

function resetProducts() {
  if (confirm("هل تريد فعلاً استرجاع الأسعار الأصلية؟")) {
    localStorage.removeItem("godzilaProducts");
    savedGames = JSON.parse(JSON.stringify(defaultGames));
    loadGameProducts();
    alert("تم رجوع الأسعار الأصلية ✅");
  }
}

loadGameProducts();