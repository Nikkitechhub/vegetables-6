
/* ==========================================
   FRESHBASKET GLOBAL
   Main JavaScript
   ========================================== */

"use strict";

// ---------- CONFIGURATION ----------

const CONFIG = {
  storageKey: "freshbasket_global_v1",
  defaultLanguage: "en",
  defaultCurrency: "USD",
  shippingFee: 5,
  freeShippingMinimum: 50
};

// ---------- PRODUCT DATABASE ----------

const products = [
  {id:1,name:"Fresh Red Apples",category:"Fruits",price:4.50,mrp:5.50,unit:"1 kg",emoji:"🍎",rating:4.8,stock:50,description:"Crisp and naturally sweet red apples."},
  {id:2,name:"Fresh Bananas",category:"Fruits",price:2.20,mrp:3.00,unit:"1 dozen",emoji:"🍌",rating:4.7,stock:80,description:"Naturally ripened fresh bananas."},
  {id:3,name:"Sweet Oranges",category:"Fruits",price:3.80,mrp:4.50,unit:"1 kg",emoji:"🍊",rating:4.6,stock:45,description:"Juicy oranges full of refreshing flavor."},
  {id:4,name:"Fresh Strawberries",category:"Fruits",price:5.50,mrp:6.50,unit:"250 g",emoji:"🍓",rating:4.9,stock:30,description:"Fresh and delicious strawberries."},
  {id:5,name:"Green Grapes",category:"Fruits",price:4.00,mrp:5.00,unit:"500 g",emoji:"🍇",rating:4.5,stock:35,description:"Sweet seedless green grapes."},

  {id:6,name:"Fresh Tomatoes",category:"Vegetables",price:2.50,mrp:3.20,unit:"1 kg",emoji:"🍅",rating:4.7,stock:60,description:"Farm-fresh ripe tomatoes."},
  {id:7,name:"Fresh Carrots",category:"Vegetables",price:1.80,mrp:2.50,unit:"500 g",emoji:"🥕",rating:4.6,stock:50,description:"Crunchy and nutritious carrots."},
  {id:8,name:"Broccoli",category:"Vegetables",price:3.50,mrp:4.20,unit:"500 g",emoji:"🥦",rating:4.8,stock:25,description:"Fresh green broccoli."},
  {id:9,name:"Fresh Potatoes",category:"Vegetables",price:2.00,mrp:2.80,unit:"1 kg",emoji:"🥔",rating:4.5,stock:100,description:"Quality everyday potatoes."},
  {id:10,name:"Fresh Onions",category:"Vegetables",price:1.90,mrp:2.50,unit:"1 kg",emoji:"🧅",rating:4.5,stock:90,description:"Fresh cooking onions."},

  {id:11,name:"Whole Milk",category:"Dairy",price:2.80,mrp:3.20,unit:"1 litre",emoji:"🥛",rating:4.8,stock:40,description:"Fresh whole milk."},
  {id:12,name:"Cheddar Cheese",category:"Dairy",price:4.90,mrp:5.80,unit:"200 g",emoji:"🧀",rating:4.7,stock:30,description:"Rich and creamy cheddar cheese."},
  {id:13,name:"Butter",category:"Dairy",price:3.60,mrp:4.20,unit:"200 g",emoji:"🧈",rating:4.6,stock:35,description:"Smooth salted butter."},
  {id:14,name:"Plain Yogurt",category:"Dairy",price:2.50,mrp:3.00,unit:"500 g",emoji:"🥣",rating:4.7,stock:35,description:"Creamy plain yogurt."},

  {id:15,name:"Brown Bread",category:"Bakery",price:2.40,mrp:3.00,unit:"1 loaf",emoji:"🍞",rating:4.6,stock:40,description:"Freshly baked brown bread."},
  {id:16,name:"Croissants",category:"Bakery",price:4.50,mrp:5.50,unit:"4 pieces",emoji:"🥐",rating:4.8,stock:25,description:"Buttery flaky croissants."},
  {id:17,name:"Chocolate Cake",category:"Bakery",price:12.00,mrp:15.00,unit:"1 cake",emoji:"🍰",rating:4.9,stock:12,description:"Rich chocolate celebration cake."},

  {id:18,name:"White Rice",category:"Grains",price:8.00,mrp:9.50,unit:"5 kg",emoji:"🍚",rating:4.7,stock:60,description:"Quality long-grain white rice."},
  {id:19,name:"Wheat Flour",category:"Grains",price:6.00,mrp:7.00,unit:"5 kg",emoji:"🌾",rating:4.6,stock:45,description:"Fine wheat flour for everyday cooking."},
  {id:20,name:"Oats",category:"Grains",price:3.80,mrp:4.50,unit:"1 kg",emoji:"🥣",rating:4.7,stock:40,description:"Wholegrain rolled oats."},

  {id:21,name:"Orange Juice",category:"Beverages",price:3.20,mrp:4.00,unit:"1 litre",emoji:"🧃",rating:4.5,stock:35,description:"Refreshing orange juice."},
  {id:22,name:"Green Tea",category:"Beverages",price:5.00,mrp:6.00,unit:"25 bags",emoji:"🍵",rating:4.8,stock:30,description:"Aromatic green tea bags."},
  {id:23,name:"Mineral Water",category:"Beverages",price:1.20,mrp:1.50,unit:"1 litre",emoji:"💧",rating:4.6,stock:100,description:"Pure bottled drinking water."},

  {id:24,name:"Dark Chocolate",category:"Snacks",price:3.50,mrp:4.20,unit:"100 g",emoji:"🍫",rating:4.9,stock:40,description:"Smooth dark chocolate."},
  {id:25,name:"Potato Chips",category:"Snacks",price:2.00,mrp:2.50,unit:"150 g",emoji:"🥔",rating:4.4,stock:50,description:"Crispy salted potato chips."},

  {id:26,name:"Dishwashing Liquid",category:"Household",price:3.90,mrp:4.80,unit:"500 ml",emoji:"🧴",rating:4.5,stock:25,description:"Effective everyday dishwashing liquid."}
];

// ---------- CATEGORIES ----------

const categories = [
  {name:"All",emoji:"🛒"},
  {name:"Fruits",emoji:"🍎"},
  {name:"Vegetables",emoji:"🥦"},
  {name:"Dairy",emoji:"🥛"},
  {name:"Bakery",emoji:"🥐"},
  {name:"Grains",emoji:"🌾"},
  {name:"Beverages",emoji:"🧃"},
  {name:"Snacks",emoji:"🍫"},
  {name:"Household",emoji:"🧴"}
];

// ---------- CURRENCY DATABASE ----------
// Illustrative rates relative to USD.
// Replace with verified live rates for production.

const currencies = {
  USD:{name:"US Dollar",symbol:"$",rate:1},
  EUR:{name:"Euro",symbol:"€",rate:0.92},
  GBP:{name:"British Pound",symbol:"£",rate:0.79},
  INR:{name:"Indian Rupee",symbol:"₹",rate:83.5},
  AED:{name:"UAE Dirham",symbol:"د.إ",rate:3.67},
  CAD:{name:"Canadian Dollar",symbol:"C$",rate:1.36},
  AUD:{name:"Australian Dollar",symbol:"A$",rate:1.51},
  SGD:{name:"Singapore Dollar",symbol:"S$",rate:1.35},
  JPY:{name:"Japanese Yen",symbol:"¥",rate:150},
  CNY:{name:"Chinese Yuan",symbol:"¥",rate:7.2},
  SAR:{name:"Saudi Riyal",symbol:"﷼",rate:3.75}
};

// ---------- LANGUAGE DATABASE ----------

const translations = {
  en:{
    home:"Home",shop:"Shop",categories:"Categories",
    about:"About Us",contact:"Contact",
    search:"Search products...",cart:"Cart",
    wishlist:"Wishlist",addToCart:"Add to Cart",
    viewDetails:"View Details",checkout:"Checkout",
    continueShopping:"Continue Shopping",
    emptyCart:"Your cart is empty",
    emptyWishlist:"Your wishlist is empty",
    subtotal:"Subtotal",shipping:"Shipping",
    total:"Total",remove:"Remove",
    quantity:"Quantity",placeOrder:"Place Order",
    orderSuccess:"Your demo order has been placed!",
    searchResults:"Search Results",
    allProducts:"All Products",
    popular:"Popular Products",
    featured:"Featured Products",
    sale:"Special Offers",
    noProducts:"No products found.",
    login:"Login",account:"My Account",
    email:"Email Address",password:"Password",
    welcome:"Welcome to FreshBasket Global"
  },
  hi:{
    home:"होम",shop:"दुकान",categories:"श्रेणियाँ",
    about:"हमारे बारे में",contact:"संपर्क",
    search:"उत्पाद खोजें...",cart:"कार्ट",
    wishlist:"इच्छा सूची",addToCart:"कार्ट में डालें",
    viewDetails:"विवरण देखें",checkout:"चेकआउट",
    continueShopping:"खरीदारी जारी रखें",
    emptyCart:"आपकी कार्ट खाली है",
    emptyWishlist:"आपकी इच्छा सूची खाली है",
    subtotal:"उपयोग राशि",shipping:"डिलीवरी",
    total:"कुल",remove:"हटाएँ",
    quantity:"मात्रा",placeOrder:"ऑर्डर करें",
    orderSuccess:"आपका डेमो ऑर्डर दर्ज हो गया!",
    searchResults:"खोज परिणाम",
    allProducts:"सभी उत्पाद",
    popular:"लोकप्रिय उत्पाद",
    featured:"विशेष उत्पाद",
    sale:"विशेष ऑफर",
    noProducts:"कोई उत्पाद नहीं मिला।",
    login:"लॉगिन",account:"मेरा खाता",
    email:"ईमेल पता",password:"पासवर्ड",
    welcome:"फ्रेशबास्केट ग्लोबल में आपका स्वागत है"
  },
  es:{
    home:"Inicio",shop:"Tienda",categories:"Categorías",
    about:"Nosotros",contact:"Contacto",
    search:"Buscar productos...",cart:"Carrito",
    wishlist:"Lista de deseos",addToCart:"Añadir al carrito",
    viewDetails:"Ver detalles",checkout:"Pagar",
    continueShopping:"Seguir comprando",
    emptyCart:"Tu carrito está vacío",
    emptyWishlist:"Tu lista está vacía",
    subtotal:"Subtotal",shipping:"Envío",
    total:"Total",remove:"Eliminar",
    quantity:"Cantidad",placeOrder:"Realizar pedido",
    orderSuccess:"¡Tu pedido de demostración se ha realizado!",
    searchResults:"Resultados de búsqueda",
    allProducts:"Todos los productos",
    popular:"Productos populares",
    featured:"Productos destacados",
    sale:"Ofertas especiales",
    noProducts:"No se encontraron productos.",
    login:"Iniciar sesión",account:"Mi cuenta",
    email:"Correo electrónico",password:"Contraseña",
    welcome:"Bienvenido a FreshBasket Global"
  },
  fr:{
    home:"Accueil",shop:"Boutique",categories:"Catégories",
    about:"À propos",contact:"Contact",
    search:"Rechercher des produits...",cart:"Panier",
    wishlist:"Favoris",addToCart:"Ajouter au panier",
    viewDetails:"Voir les détails",checkout:"Paiement",
    continueShopping:"Continuer les achats",
    emptyCart:"Votre panier est vide",
    emptyWishlist:"Votre liste est vide",
    subtotal:"Sous-total",shipping:"Livraison",
    total:"Total",remove:"Supprimer",
    quantity:"Quantité",placeOrder:"Commander",
    orderSuccess:"Votre commande de démonstration est passée !",
    searchResults:"Résultats de recherche",
    allProducts:"Tous les produits",
    popular:"Produits populaires",
    featured:"Produits en vedette",
    sale:"Offres spéciales",
    noProducts:"Aucun produit trouvé.",
    login:"Connexion",account:"Mon compte",
    email:"Adresse e-mail",password:"Mot de passe",
    welcome:"Bienvenue chez FreshBasket Global"
  },
  de:{
    home:"Startseite",shop:"Shop",categories:"Kategorien",
    about:"Über uns",contact:"Kontakt",
    search:"Produkte suchen...",cart:"Warenkorb",
    wishlist:"Wunschliste",addToCart:"In den Warenkorb",
    viewDetails:"Details anzeigen",checkout:"Kasse",
    continueShopping:"Weiter einkaufen",
    emptyCart:"Ihr Warenkorb ist leer",
    emptyWishlist:"Ihre Wunschliste ist leer",
    subtotal:"Zwischensumme",shipping:"Versand",
    total:"Gesamt",remove:"Entfernen",
    quantity:"Menge",placeOrder:"Bestellen",
    orderSuccess:"Ihre Demo-Bestellung wurde aufgegeben!",
    searchResults:"Suchergebnisse",
    allProducts:"Alle Produkte",
    popular:"Beliebte Produkte",
    featured:"Empfohlene Produkte",
    sale:"Sonderangebote",
    noProducts:"Keine Produkte gefunden.",
    login:"Anmelden",account:"Mein Konto",
    email:"E-Mail-Adresse",password:"Passwort",
    welcome:"Willkommen bei FreshBasket Global"
  },
  ar:{
    home:"الرئيسية",shop:"المتجر",categories:"الفئات",
    about:"معلومات عنا",contact:"اتصل بنا",
    search:"ابحث عن المنتجات...",cart:"السلة",
    wishlist:"المفضلة",addToCart:"أضف إلى السلة",
    viewDetails:"عرض التفاصيل",checkout:"الدفع",
    continueShopping:"مواصلة التسوق",
    emptyCart:"سلتك فارغة",
    emptyWishlist:"قائمة المفضلة فارغة",
    subtotal:"المجموع الفرعي",shipping:"الشحن",
    total:"الإجمالي",remove:"إزالة",
    quantity:"الكمية",placeOrder:"إتمام الطلب",
    orderSuccess:"تم تسجيل طلبك التجريبي!",
    searchResults:"نتائج البحث",
    allProducts:"جميع المنتجات",
    popular:"المنتجات الشائعة",
    featured:"منتجات مميزة",
    sale:"عروض خاصة",
    noProducts:"لم يتم العثور على منتجات.",
    login:"تسجيل الدخول",account:"حسابي",
    email:"البريد الإلكتروني",password:"كلمة المرور",
    welcome:"مرحبًا بك في FreshBasket Global"
  },
  zh:{
    home:"首页",shop:"商店",categories:"分类",
    about:"关于我们",contact:"联系我们",
    search:"搜索商品...",cart:"购物车",
    wishlist:"愿望清单",addToCart:"加入购物车",
    viewDetails:"查看详情",checkout:"结账",
    continueShopping:"继续购物",
    emptyCart:"购物车是空的",
    emptyWishlist:"愿望清单是空的",
    subtotal:"小计",shipping:"运费",
    total:"总计",remove:"删除",
    quantity:"数量",placeOrder:"提交订单",
    orderSuccess:"演示订单已提交！",
    searchResults:"搜索结果",
    allProducts:"全部商品",
    popular:"热门商品",
    featured:"精选商品",
    sale:"特别优惠",
    noProducts:"没有找到商品。",
    login:"登录",account:"我的账户",
    email:"电子邮件",password:"密码",
    welcome:"欢迎来到 FreshBasket Global"
  },
  ja:{
    home:"ホーム",shop:"ショップ",categories:"カテゴリー",
    about:"私たちについて",contact:"お問い合わせ",
    search:"商品を検索...",cart:"カート",
    wishlist:"お気に入り",addToCart:"カートに追加",
    viewDetails:"詳細を見る",checkout:"チェックアウト",
    continueShopping:"買い物を続ける",
    emptyCart:"カートは空です",
    emptyWishlist:"お気に入りはありません",
    subtotal:"小計",shipping:"送料",
    total:"合計",remove:"削除",
    quantity:"数量",placeOrder:"注文する",
    orderSuccess:"デモ注文が完了しました！",
    searchResults:"検索結果",
    allProducts:"すべての商品",
    popular:"人気商品",
    featured:"おすすめ商品",
    sale:"特別オファー",
    noProducts:"商品が見つかりません。",
    login:"ログイン",account:"アカウント",
    email:"メールアドレス",password:"パスワード",
    welcome:"FreshBasket Globalへようこそ"
  },
  pt:{
    home:"Início",shop:"Loja",categories:"Categorias",
    about:"Sobre nós",contact:"Contato",
    search:"Pesquisar produtos...",cart:"Carrinho",
    wishlist:"Lista de desejos",addToCart:"Adicionar ao carrinho",
    viewDetails:"Ver detalhes",checkout:"Finalizar compra",
    continueShopping:"Continuar comprando",
    emptyCart:"Seu carrinho está vazio",
    emptyWishlist:"Sua lista está vazia",
    subtotal:"Subtotal",shipping:"Entrega",
    total:"Total",remove:"Remover",
    quantity:"Quantidade",placeOrder:"Fazer pedido",
    orderSuccess:"Seu pedido de demonstração foi realizado!",
    searchResults:"Resultados da pesquisa",
    allProducts:"Todos os produtos",
    popular:"Produtos populares",
    featured:"Produtos em destaque",
    sale:"Ofertas especiais",
    noProducts:"Nenhum produto encontrado.",
    login:"Entrar",account:"Minha conta",
    email:"Endereço de e-mail",password:"Senha",
    welcome:"Bem-vindo à FreshBasket Global"
  },
  ru:{
    home:"Главная",shop:"Магазин",categories:"Категории",
    about:"О нас",contact:"Контакты",
    search:"Поиск товаров...",cart:"Корзина",
    wishlist:"Избранное",addToCart:"В корзину",
    viewDetails:"Подробнее",checkout:"Оформить заказ",
    continueShopping:"Продолжить покупки",
    emptyCart:"Корзина пуста",
    emptyWishlist:"Список избранного пуст",
    subtotal:"Промежуточный итог",shipping:"Доставка",
    total:"Итого",remove:"Удалить",
    quantity:"Количество",placeOrder:"Разместить заказ",
    orderSuccess:"Демо-заказ оформлен!",
    searchResults:"Результаты поиска",
    allProducts:"Все товары",
    popular:"Популярные товары",
    featured:"Рекомендуемые товары",
    sale:"Специальные предложения",
    noProducts:"Товары не найдены.",
    login:"Войти",account:"Мой аккаунт",
    email:"Электронная почта",password:"Пароль",
    welcome:"Добро пожаловать в FreshBasket Global"
  },
  it:{
    home:"Home",shop:"Negozio",categories:"Categorie",
    about:"Chi siamo",contact:"Contatti",
    search:"Cerca prodotti...",cart:"Carrello",
    wishlist:"Preferiti",addToCart:"Aggiungi al carrello",
    viewDetails:"Visualizza dettagli",checkout:"Pagamento",
    continueShopping:"Continua gli acquisti",
    emptyCart:"Il carrello è vuoto",
    emptyWishlist:"La lista dei preferiti è vuota",
    subtotal:"Subtotale",shipping:"Spedizione",
    total:"Totale",remove:"Rimuovi",
    quantity:"Quantità",placeOrder:"Effettua ordine",
    orderSuccess:"Ordine demo effettuato!",
    searchResults:"Risultati di ricerca",
    allProducts:"Tutti i prodotti",
    popular:"Prodotti popolari",
    featured:"Prodotti in evidenza",
    sale:"Offerte speciali",
    noProducts:"Nessun prodotto trovato.",
    login:"Accedi",account:"Il mio account",
    email:"Indirizzo email",password:"Password",
    welcome:"Benvenuto su FreshBasket Global"
  }
};

// ---------- APPLICATION STATE ----------

let state = {
  language: CONFIG.defaultLanguage,
  currency: CONFIG.defaultCurrency,
  cart: [],
  wishlist: [],
  category: "All",
  search: "",
  sort: "default"
};

// ---------- LOAD SAVED DATA ----------

function loadState() {
  try {
    const saved = localStorage.getItem(CONFIG.storageKey);

    if (saved) {
      const parsed = JSON.parse(saved);

      state = {
        ...state,
        ...parsed
      };
    }
  } catch (error) {
    console.warn("Could not load saved data:", error);
  }
}

// ---------- SAVE DATA ----------

function saveState() {
  try {
    localStorage.setItem(
      CONFIG.storageKey,
      JSON.stringify(state)
    );
  } catch (error) {
    console.warn("Could not save data:", error);
  }
}

// ---------- TRANSLATION ----------

function t(key) {
  const dictionary =
    translations[state.language] || translations.en;

  return dictionary[key] || translations.en[key] || key;
}

// ---------- CURRENCY ----------

function convertPrice(price) {
  const currency = currencies[state.currency] || currencies.USD;
  return price * currency.rate;
}

function formatPrice(price) {
  const currency = currencies[state.currency] || currencies.USD;
  const converted = convertPrice(price);

  try {
    return new Intl.NumberFormat(
      state.language,
      {
        style: "currency",
        currency: state.currency
      }
    ).format(converted);
  } catch {
    return currency.symbol + converted.toFixed(2);
  }
}

// ---------- PRODUCT HELPERS ----------

function getProduct(id) {
  return products.find(product => product.id === Number(id));
}

function getDiscount(product) {
  if (!product.mrp || product.mrp <= product.price) {
    return 0;
  }

  return Math.round(
    ((product.mrp - product.price) / product.mrp) * 100
  );
}

function getProductsByCategory(category) {
  if (!category || category === "All") {
    return [...products];
  }

  return products.filter(
    product => product.category === category
  );
}

function searchProducts(query) {
  const term = String(query || "").trim().toLowerCase();

  if (!term) return [...products];

  return products.filter(product =>
    product.name.toLowerCase().includes(term) ||
    product.category.toLowerCase().includes(term) ||
    product.description.toLowerCase().includes(term)
  );
}

function getVisibleProducts() {
  let result = getProductsByCategory(state.category);

  if (state.search) {
    const term = state.search.toLowerCase();

    result = result.filter(product =>
      product.name.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term)
    );
  }

  switch (state.sort) {
    case "price-low":
      result.sort((a,b) => a.price - b.price);
      break;

    case "price-high":
      result.sort((a,b) => b.price - a.price);
      break;

    case "rating":
      result.sort((a,b) => b.rating - a.rating);
      break;

    case "name":
      result.sort((a,b) => a.name.localeCompare(b.name));
      break;
  }

  return result;
}

// ---------- CART ----------

function addToCart(productId, quantity = 1) {
  const product = getProduct(productId);

  if (!product) return;

  const amount = Math.max(1, Number(quantity) || 1);

  const existing = state.cart.find(
    item => item.id === product.id
  );

  if (existing) {
    existing.quantity = Math.min(
      product.stock,
      existing.quantity + amount
    );
  } else {
    state.cart.push({
      id: product.id,
      quantity: Math.min(product.stock, amount)
    });
  }

  saveState();
  updateCartUI();
  showToast(`${product.name} added to cart`);
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(
    item => item.id !== Number(productId)
  );

  saveState();
  updateCartUI();
}

function updateCartQuantity(productId, quantity) {
  const item = state.cart.find(
    item => item.id === Number(productId)
  );

  const product = getProduct(productId);

  if (!item || !product) return;

  const newQuantity = Number(quantity);

  if (newQuantity <= 0) {
    removeFromCart(productId);
    return;
  }

  item.quantity = Math.min(product.stock, newQuantity);

  saveState();
  updateCartUI();
}

function clearCart() {
  state.cart = [];
  saveState();
  updateCartUI();
}

function getCartItems() {
  return state.cart.map(item => {
    const product = getProduct(item.id);

    if (!product) return null;

    return {
      ...product,
      quantity: item.quantity,
      lineTotal: product.price * item.quantity
    };
  }).filter(Boolean);
}

function getCartCount() {
  return state.cart.reduce(
    (total,item) => total + item.quantity,
    0
  );
}

function getCartSubtotal() {
  return getCartItems().reduce(
    (total,item) => total + item.lineTotal,
    0
  );
}

function getShippingCost() {
  const subtotal = getCartSubtotal();

  if (subtotal === 0) return 0;

  return subtotal >= CONFIG.freeShippingMinimum
    ? 0
    : CONFIG.shippingFee;
}

function getCartTotal() {
  return getCartSubtotal() + getShippingCost();
}

// ---------- WISHLIST ----------

function toggleWishlist(productId) {
  const id = Number(productId);

  const exists = state.wishlist.includes(id);

  if (exists) {
    state.wishlist = state.wishlist.filter(
      item => item !== id
    );
  } else {
    state.wishlist.push(id);
  }

  saveState();
  updateWishlistUI();
  renderProducts();

  showToast(
    exists
      ? "Removed from wishlist"
      : "Added to wishlist"
  );
}

function isInWishlist(productId) {
  return state.wishlist.includes(Number(productId));
}

function getWishlistProducts() {
  return state.wishlist
    .map(id => getProduct(id))
    .filter(Boolean);
}

// ---------- TOAST NOTIFICATIONS ----------

function showToast(message) {
  let toast = document.getElementById("toast");

  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timeout);

  showToast.timeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// ---------- CART UI ----------

function updateCartUI() {
  const count = getCartCount();

  document.querySelectorAll(
    "#cart-count, .cart-count, [data-cart-count]"
  ).forEach(element => {
    element.textContent = count;
  });

  renderCart();
}

function renderCart() {
  const container = document.getElementById("cart-items");

  if (!container) return;

  const items = getCartItems();

  if (!items.length) {
    container.innerHTML =
      `<p class="empty-message">${t("emptyCart")}</p>`;

    updateCartTotals();
    return;
  }

  container.innerHTML = items.map(item => `
    <div class="cart-item" data-product-id="${item.id}">
      <div class="cart-item-image">${item.emoji}</div>

      <div class="cart-item-info">
        <h4>${escapeHTML(item.name)}</h4>
        <p>${formatPrice(item.price)}</p>

        <div class="quantity-controls">
          <button data-action="decrease"
            data-id="${item.id}">−</button>

          <span>${item.quantity}</span>

          <button data-action="increase"
            data-id="${item.id}">+</button>
        </div>
      </div>

      <div class="cart-item-total">
        ${formatPrice(item.lineTotal)}

        <button data-action="remove"
          data-id="${item.id}">
          ${t("remove")}
        </button>
      </div>
    </div>
  `).join("");

  updateCartTotals();
}

function updateCartTotals() {
  setText("cart-subtotal", formatPrice(getCartSubtotal()));
  setText("cart-shipping", formatPrice(getShippingCost()));
  setText("cart-total", formatPrice(getCartTotal()));

  setText("checkout-total", formatPrice(getCartTotal()));
}

// ---------- WISHLIST UI ----------

function updateWishlistUI() {
  const count = state.wishlist.length;

  document.querySelectorAll(
    "#wishlist-count, .wishlist-count"
  ).forEach(element => {
    element.textContent = count;
  });

  renderWishlist();
}

function renderWishlist() {
  const container = document.getElementById("wishlist-items");

  if (!container) return;

  const items = getWishlistProducts();

  if (!items.length) {
    container.innerHTML =
      `<p class="empty-message">${t("emptyWishlist")}</p>`;
    return;
  }

  container.innerHTML = items.map(product => `
    <div class="wishlist-item">
      <span>${product.emoji}</span>

      <div>
        <strong>${escapeHTML(product.name)}</strong>
        <p>${formatPrice(product.price)}</p>
      </div>

      <button data-action="wishlist-remove"
        data-id="${product.id}">
        ${t("remove")}
      </button>

      <button data-action="add"
        data-id="${product.id}">
        ${t("addToCart")}
      </button>
    </div>
  `).join("");
}

// ---------- PRODUCT CARDS ----------

function renderProducts() {
  const container =
    document.getElementById("product-grid") ||
    document.getElementById("products-grid") ||
    document.querySelector(".product-grid");

  if (!container) return;

  const visibleProducts = getVisibleProducts();

  if (!visibleProducts.length) {
    container.innerHTML =
      `<p class="empty-message">${t("noProducts")}</p>`;
    return;
  }

  container.innerHTML = visibleProducts.map(product => {
    const discount = getDiscount(product);
    const wished = isInWishlist(product.id);

    return `
      <article class="product-card">

        <div class="product-image"
          data-action="details"
          data-id="${product.id}">

          <span class="product-emoji">${product.emoji}</span>

          ${discount
            ? `<span class="discount-badge">${discount}% OFF</span>`
            : ""}
        </div>

        <button
          class="wishlist-button ${wished ? "active" : ""}"
          data-action="wishlist"
          data-id="${product.id}"
          aria-label="Toggle wishlist">
          ${wished ? "♥" : "♡"}
        </button>

        <div class="product-info">

          <span class="product-category">
            ${escapeHTML(product.category)}
          </span>

          <h3>${escapeHTML(product.name)}</h3>

          <div class="product-rating">
            ⭐ ${product.rating.toFixed(1)}
          </div>

          <div class="product-price">
            <strong>${formatPrice(product.price)}</strong>

            ${product.mrp > product.price
              ? `<del>${formatPrice(product.mrp)}</del>`
              : ""}
          </div>

          <small>${escapeHTML(product.unit)}</small>

          <div class="product-actions">

            <button
              class="add-to-cart-button"
              data-action="add"
              data-id="${product.id}">
              ${t("addToCart")}
            </button>

            <button
              class="details-button"
              data-action="details"
              data-id="${product.id}">
              ${t("viewDetails")}
            </button>

          </div>
        </div>
      </article>
    `;
  }).join("");
}

// ---------- PRODUCT DETAILS ----------

function openProductDetails(productId) {
  const product = getProduct(productId);

  if (!product) return;

  const modal = document.getElementById("product-modal");

  if (!modal) {
    showToast(product.name + " — " + product.description);
    return;
  }

  const content =
    modal.querySelector(".modal-content") || modal;

  content.innerHTML = `
    <button class="modal-close" data-action="close-modal">
      ×
    </button>

    <div class="product-detail-image">
      ${product.emoji}
    </div>

    <h2>${escapeHTML(product.name)}</h2>

    <p>${escapeHTML(product.description)}</p>

    <p>Category: ${escapeHTML(product.category)}</p>

    <p>Rating: ⭐ ${product.rating}</p>

    <h3>${formatPrice(product.price)}</h3>

    <p>${escapeHTML(product.unit)}</p>

    <button data-action="add"
      data-id="${product.id}">
      ${t("addToCart")}
    </button>
  `;

  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
}

// ---------- CHECKOUT ----------

function openCheckout() {
  if (!state.cart.length) {
    showToast(t("emptyCart"));
    return;
  }

  const modal = document.getElementById("checkout-modal");

  if (!modal) {
    showToast("Checkout form is not available.");
    return;
  }

  updateCartTotals();

  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);

  if (!modal) return;

  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
}

function placeDemoOrder(event) {
  if (event) event.preventDefault();

  if (!state.cart.length) {
    showToast(t("emptyCart"));
    return;
  }

  const form = document.getElementById("checkout-form");

  if (form && !form.reportValidity()) return;

  const order = {
    orderNumber: "FB-" + Date.now(),
    date: new Date().toISOString(),
    items: getCartItems(),
    subtotal: getCartSubtotal(),
    shipping: getShippingCost(),
    total: getCartTotal(),
    currency: state.currency,
    status: "Demo order"
  };

  try {
    const history = JSON.parse(
      localStorage.getItem("freshbasket_orders") || "[]"
    );

    history.push(order);

    localStorage.setItem(
      "freshbasket_orders",
      JSON.stringify(history)
    );
  } catch (error) {
    console.warn("Order could not be saved:", error);
  }

  clearCart();
  closeModal("checkout-modal");

  if (form) form.reset();

  showToast(t("orderSuccess") + " " + order.orderNumber);
}

// ---------- ACCOUNT DEMO ----------

function handleLogin(event) {
  if (event) event.preventDefault();

  const email = document.getElementById("login-email");
  const password = document.getElementById("login-password");

  if (!email || !password) return;

  if (!email.value.trim() || !password.value.trim()) {
    showToast("Please complete the login form.");
    return;
  }

  // Demonstration only: this does not authenticate a real user.
  showToast("Demo login submitted.");

  closeModal("account-modal");
}

// ---------- SAFE HTML TEXT ----------

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    '"':"&quot;",
    "'":"&#039;"
  })[character]);
}

// ---------- DOM HELPERS ----------

function setText(id, value) {
  const element = document.getElementById(id);

  if (element) element.textContent = value;
}

// ---------- LANGUAGE SELECTOR ----------

function changeLanguage(language) {
  if (!translations[language]) return;

  state.language = language;

  document.documentElement.lang = language;
  document.documentElement.dir =
    language === "ar" ? "rtl" : "ltr";

  saveState();
  applyTranslations();
  renderProducts();
  renderCart();
  renderWishlist();
}

function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    element.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    const key = element.dataset.i18nPlaceholder;
    element.placeholder = t(key);
  });

  const search = document.getElementById("search-input");

  if (search) search.placeholder = t("search");
}

// ---------- CURRENCY SELECTOR ----------

function changeCurrency(currency) {
  if (!currencies[currency]) return;

  state.currency = currency;

  saveState();

  renderProducts();
  renderCart();
  renderWishlist();
  updateCartTotals();
}

// ---------- SEARCH ----------

function handleSearch(value) {
  state.search = String(value || "").trim();

  renderProducts();
}

function clearSearch() {
  state.search = "";

  const input = document.getElementById("search-input");

  if (input) input.value = "";

  renderProducts();
}

// ---------- CATEGORY FILTER ----------

function selectCategory(category) {
  state.category = category;

  document.querySelectorAll("[data-category]").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.category === category
    );
  });

  renderProducts();
}

// ---------- SORTING ----------

function changeSort(sort) {
  state.sort = sort || "default";
  renderProducts();
}

// ---------- DRAWERS ----------

function openDrawer(drawerId) {
  const drawer = document.getElementById(drawerId);

  if (!drawer) return;

  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");

  const overlay = document.getElementById("drawer-overlay");

  if (overlay) overlay.classList.add("active");
}

function closeDrawers() {
  document.querySelectorAll(".drawer.open").forEach(drawer => {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
  });

  const overlay = document.getElementById("drawer-overlay");

  if (overlay) overlay.classList.remove("active");
}

// ---------- EVENT DELEGATION ----------

document.addEventListener("click", event => {
  const actionElement = event.target.closest("[data-action]");

  if (actionElement) {
    const action = actionElement.dataset.action;
    const id = Number(actionElement.dataset.id);

    switch (action) {
      case "add":
        addToCart(id);
        break;

      case "wishlist":
        toggleWishlist(id);
        break;

      case "wishlist-remove":
        toggleWishlist(id);
        break;

      case "details":
        openProductDetails(id);
        break;

      case "remove":
        removeFromCart(id);
        break;

      case "increase": {
        const item = state.cart.find(item => item.id === id);
        if (item) updateCartQuantity(id, item.quantity + 1);
        break;
      }

      case "decrease": {
        const item = state.cart.find(item => item.id === id);
        if (item) updateCartQuantity(id, item.quantity - 1);
        break;
      }

      case "close-modal":
        closeModal("product-modal");
        closeModal("checkout-modal");
        break;

      case "open-cart":
        openDrawer("cart-drawer");
        break;

      case "open-wishlist":
        openDrawer("wishlist-drawer");
        break;

      case "close-drawers":
        closeDrawers();
        break;

      case "checkout":
        openCheckout();
        break;
    }
  }

  const categoryButton = event.target.closest("[data-category]");

  if (categoryButton) {
    selectCategory(categoryButton.dataset.category);
  }
});

// ---------- INPUT EVENTS ----------

document.addEventListener("input", event => {
  if (event.target.id === "search-input") {
    handleSearch(event.target.value);
  }
});

document.addEventListener("change", event => {
  const target = event.target;

  if (target.id === "language-select") {
    changeLanguage(target.value);
  }

  if (target.id === "currency-select") {
    changeCurrency(target.value);
  }

  if (target.id === "sort-select") {
    changeSort(target.value);
  }
});

// ---------- FORM EVENTS ----------

document.addEventListener("submit", event => {
  if (event.target.id === "checkout-form") {
    placeDemoOrder(event);
  }

  if (event.target.id === "login-form") {
    handleLogin(event);
  }
});

// ---------- KEYBOARD SUPPORT ----------

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeDrawers();
    closeModal("product-modal");
    closeModal("checkout-modal");
    closeModal("account-modal");
  }
});

// ---------- INITIALIZE ----------

function initializeFreshBasket() {
  loadState();

  const languageSelect =
    document.getElementById("language-select");

  const currencySelect =
    document.getElementById("currency-select");

  if (languageSelect) {
    languageSelect.value = state.language;
  }

  if (currencySelect) {
    currencySelect.value = state.currency;
  }

  const sortSelect = document.getElementById("sort-select");

  if (sortSelect) {
    sortSelect.value = state.sort;
  }

  const searchInput = document.getElementById("search-input");

  if (searchInput) {
    searchInput.value = state.search;
  }

  applyTranslations();
  renderProducts();
  updateCartUI();
  updateWishlistUI();

  console.log("FreshBasket Global initialized successfully.");
}

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initializeFreshBasket
  );
} else {
  initializeFreshBasket();
}
