// ===== Custom Dialog Functions =====

function showCustomAlert(message, icon = 'ℹ️', title = '') {
    return new Promise((resolve) => {
        const overlay = document.createElement('div');
        overlay.className = 'custom-dialog-overlay';
        overlay.innerHTML = `
            <div class="custom-dialog">
                <div class="custom-dialog-icon">${icon}</div>
                ${title ? `<div class="custom-dialog-title">${title}</div>` : ''}
                <div class="custom-dialog-message">${message}</div>
                <div class="custom-dialog-buttons">
                    <button class="btn btn-primary custom-dialog-ok">Зрозуміло</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);
        overlay.querySelector('.custom-dialog-ok').addEventListener('click', () => {
            overlay.remove();
            resolve();
        });
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) { overlay.remove(); resolve(); }
        });
    });
}

function showCustomConfirm(message, icon = '❓', confirmText = 'Так', cancelText = 'Скасувати') {
    return new Promise((resolve) => {
        const overlay = document.createElement('div');
        overlay.className = 'custom-dialog-overlay';
        overlay.innerHTML = `
            <div class="custom-dialog">
                <div class="custom-dialog-icon">${icon}</div>
                <div class="custom-dialog-message">${message}</div>
                <div class="custom-dialog-buttons">
                    <button class="btn btn-secondary custom-dialog-cancel">${cancelText}</button>
                    <button class="btn btn-primary custom-dialog-confirm">${confirmText}</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);
        overlay.querySelector('.custom-dialog-confirm').addEventListener('click', () => {
            overlay.remove();
            resolve(true);
        });
        overlay.querySelector('.custom-dialog-cancel').addEventListener('click', () => {
            overlay.remove();
            resolve(false);
        });
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) { overlay.remove(); resolve(false); }
        });
    });
}

// Field validation helpers
function showFieldError(field, message) {
    clearFieldError(field);
    field.classList.add('input-error');
    const error = document.createElement('div');
    error.className = 'field-error';
    error.textContent = message;
    field.parentNode.appendChild(error);
}

function clearFieldError(field) {
    field.classList.remove('input-error');
    const existing = field.parentNode.querySelector('.field-error');
    if (existing) existing.remove();
}

// Products Data
const products = [
    // Laptops - Gaming
    {
        id: 1,
        name: 'MacBook Pro 16" M3 Max',
        category: 'laptops',
        price: 89990,
        description: 'Найпотужніший ноутбук для професіоналів',
        image: 'ReleasePhotos/Macbook 16.webp',
        priceRange: 'premium',
        purpose: 'professional'
    },
    {
        id: 2,
        name: 'ASUS ROG Strix G16',
        category: 'laptops',
        price: 65990,
        description: 'Топовий ігровий ноутбук з RTX 4070',
        image: 'ReleasePhotos/Asus Rog.webp',
        priceRange: 'premium',
        purpose: 'gaming'
    },
    {
        id: 3,
        name: 'Dell XPS 15',
        category: 'laptops',
        price: 59990,
        description: 'Ідеально для творчості та роботи',
        image: 'ReleasePhotos/DELL XPS 15.webp',
        priceRange: 'premium',
        purpose: 'professional'
    },
    {
        id: 4,
        name: 'ASUS TUF Gaming A15',
        category: 'laptops',
        price: 42990,
        description: 'Ігровий ноутбук з RTX 4060',
        image: 'ReleasePhotos/Asus Rog.webp',
        priceRange: 'medium',
        purpose: 'gaming'
    },
    {
        id: 5,
        name: 'Lenovo ThinkPad X1',
        category: 'laptops',
        price: 45990,
        description: 'Преміум бізнес-ноутбук',
        image: 'ReleasePhotos/Lenovo ThinkPad.webp',
        priceRange: 'medium',
        purpose: 'office'
    },
    {
        id: 6,
        name: 'HP Pavilion 15',
        category: 'laptops',
        price: 28990,
        description: 'Універсальний ноутбук для навчання',
        image: 'ReleasePhotos/HP Victus 16.webp',
        priceRange: 'budget',
        purpose: 'office'
    },
    {
        id: 7,
        name: 'Acer Nitro 5',
        category: 'laptops',
        price: 32990,
        description: 'Бюджетний ігровий ноутбук',
        image: 'ReleasePhotos/Acer Aspire 5.webp',
        priceRange: 'budget',
        purpose: 'gaming'
    },
    {
        id: 8,
        name: 'Lenovo IdeaPad 3',
        category: 'laptops',
        price: 18990,
        description: 'Простий ноутбук для офісних задач',
        image: 'ReleasePhotos/Lenovo ThinkPad.webp',
        priceRange: 'budget',
        purpose: 'office'
    },
    
    // Phones - Flagship
    {
        id: 9,
        name: 'iPhone 15 Pro Max',
        category: 'phones',
        price: 54990,
        description: 'Найкращий флагман від Apple',
        image: 'ReleasePhotos/Iphone 15 pro.webp',
        priceRange: 'premium',
        purpose: 'professional'
    },
    {
        id: 10,
        name: 'Samsung Galaxy S24 Ultra',
        category: 'phones',
        price: 49990,
        description: 'Топовий Android з S Pen',
        image: 'ReleasePhotos/Samsung Galaxy S24.webp',
        priceRange: 'premium',
        purpose: 'professional'
    },
    {
        id: 11,
        name: 'iPhone 15',
        category: 'phones',
        price: 39990,
        description: 'Класичний iPhone для щодня',
        image: 'ReleasePhotos/Iphone 15 pro.webp',
        priceRange: 'medium',
        purpose: 'everyday'
    },
    {
        id: 12,
        name: 'Samsung Galaxy S24',
        category: 'phones',
        price: 37990,
        description: 'Компактний флагман',
        image: 'ReleasePhotos/Samsung Galaxy S24.webp',
        priceRange: 'medium',
        purpose: 'everyday'
    },
    {
        id: 13,
        name: 'Google Pixel 8 Pro',
        category: 'phones',
        price: 38990,
        description: 'Найкраща камера та AI функції',
        image: 'ReleasePhotos/Google Pixel 8.webp',
        priceRange: 'medium',
        purpose: 'professional'
    },
    {
        id: 14,
        name: 'Xiaomi 14 Pro',
        category: 'phones',
        price: 27990,
        description: 'Потужний флагман за доступну ціну',
        image: 'ReleasePhotos/Xiaomi 14 Pro.webp',
        priceRange: 'medium',
        purpose: 'everyday'
    },
    {
        id: 15,
        name: 'OnePlus 12',
        category: 'phones',
        price: 25990,
        description: 'Швидка зарядка 100W',
        image: 'ReleasePhotos/OnePlus 12.webp',
        priceRange: 'budget',
        purpose: 'everyday'
    },
    {
        id: 16,
        name: 'Xiaomi Redmi Note 13 Pro',
        category: 'phones',
        price: 12990,
        description: 'Бюджетний з відмінною камерою',
        image: 'ReleasePhotos/Xiaomi Redmi Note 13 Pro.webp',
        priceRange: 'budget',
        purpose: 'everyday'
    },
    {
        id: 17,
        name: 'Samsung Galaxy A54',
        category: 'phones',
        price: 15990,
        description: 'Надійний середнячок від Samsung',
        image: 'ReleasePhotos/Samsung Galaxy S24.webp',
        priceRange: 'budget',
        purpose: 'everyday'
    },
    
    // Tablets
    {
        id: 18,
        name: 'iPad Pro 12.9" M2',
        category: 'tablets',
        price: 49990,
        description: 'Професійний планшет для творчості',
        image: 'ReleasePhotos/iPad Pro 12.9.png',
        priceRange: 'premium',
        purpose: 'professional'
    },
    {
        id: 19,
        name: 'Samsung Galaxy Tab S9 Ultra',
        category: 'tablets',
        price: 42990,
        description: 'Величезний екран для роботи',
        image: 'ReleasePhotos/Samsung Galaxy Tab S9.webp',
        priceRange: 'premium',
        purpose: 'professional'
    },
    {
        id: 20,
        name: 'iPad Air 11"',
        category: 'tablets',
        price: 27990,
        description: 'Ідеальний баланс ціни та якості',
        image: 'ReleasePhotos/iPad Air.webp',
        priceRange: 'medium',
        purpose: 'everyday'
    },
    {
        id: 21,
        name: 'Samsung Galaxy Tab S9',
        category: 'tablets',
        price: 31990,
        description: 'Універсальний планшет для всього',
        image: 'ReleasePhotos/Samsung Galaxy Tab S9.webp',
        priceRange: 'medium',
        purpose: 'everyday'
    },
    {
        id: 22,
        name: 'iPad 10.2"',
        category: 'tablets',
        price: 15990,
        description: 'Базовий iPad для навчання',
        image: 'ReleasePhotos/iPad Air.webp',
        priceRange: 'budget',
        purpose: 'everyday'
    },
    {
        id: 23,
        name: 'Samsung Galaxy Tab A9',
        category: 'tablets',
        price: 8990,
        description: 'Доступний планшет для дому',
        image: 'ReleasePhotos/Samsung Galaxy Tab S9.webp',
        priceRange: 'budget',
        purpose: 'everyday'
    },
    
    // Accessories - Premium
    {
        id: 24,
        name: 'AirPods Pro 2',
        category: 'accessories',
        price: 9990,
        description: 'Преміум навушники з ANC',
        image: 'ReleasePhotos/AirPods Pro 2.webp',
        priceRange: 'premium',
        purpose: 'professional'
    },
    {
        id: 25,
        name: 'Apple Watch Ultra 2',
        category: 'accessories',
        price: 32990,
        description: 'Екстремальний смарт-годинник',
        image: 'ReleasePhotos/Apple Watch Series 9.webp',
        priceRange: 'premium',
        purpose: 'professional'
    },
    {
        id: 26,
        name: 'Magic Keyboard для iPad',
        category: 'accessories',
        price: 12990,
        description: 'Професійна клавіатура з тачпадом',
        image: 'ReleasePhotos/Magic Keyboard.webp',
        priceRange: 'premium',
        purpose: 'professional'
    },
    {
        id: 27,
        name: 'Apple Watch Series 9',
        category: 'accessories',
        price: 17990,
        description: 'Розумний годинник для здоров\'я',
        image: 'ReleasePhotos/Apple Watch Series 9.webp',
        priceRange: 'medium',
        purpose: 'everyday'
    },
    {
        id: 28,
        name: 'Logitech MX Master 3S',
        category: 'accessories',
        price: 4590,
        description: 'Преміум миша для професіоналів',
        image: 'ReleasePhotos/Logitech MX Master 3.webp',
        priceRange: 'medium',
        purpose: 'office'
    },
    {
        id: 29,
        name: 'Samsung Portable SSD T7',
        category: 'accessories',
        price: 5190,
        description: 'Швидкий зовнішній накопичувач 1TB',
        image: 'ReleasePhotos/Samsung Portable SSD.webp',
        priceRange: 'medium',
        purpose: 'professional'
    },
    {
        id: 30,
        name: 'AirPods 3',
        category: 'accessories',
        price: 6990,
        description: 'Бездротові навушники для музики',
        image: 'ReleasePhotos/AirPods Pro 2.webp',
        priceRange: 'medium',
        purpose: 'everyday'
    },
    {
        id: 31,
        name: 'Anker PowerCore 20000',
        category: 'accessories',
        price: 1990,
        description: 'Потужний повербанк 20000mAh',
        image: 'ReleasePhotos/Anker Power Bank.webp',
        priceRange: 'budget',
        purpose: 'everyday'
    },
    {
        id: 32,
        name: 'Logitech K380',
        category: 'accessories',
        price: 1590,
        description: 'Компактна бездротова клавіатура',
        image: 'ReleasePhotos/Magic Keyboard.webp',
        priceRange: 'budget',
        purpose: 'office'
    },
    {
        id: 33,
        name: 'Xiaomi Mi Band 8',
        category: 'accessories',
        price: 1290,
        description: 'Фітнес-браслет з AMOLED',
        image: 'ReleasePhotos/Apple Watch Series 9.webp',
        priceRange: 'budget',
        purpose: 'everyday'
    },
    
    // Додаткові ноутбуки
    {
        id: 34,
        name: 'MacBook Air M2 13"',
        category: 'laptops',
        price: 42990,
        description: 'Легкий та потужний MacBook',
        image: 'ReleasePhotos/MacBook Air M2 13.webp',
        priceRange: 'medium',
        purpose: 'professional'
    },
    {
        id: 35,
        name: 'MSI Katana 15',
        category: 'laptops',
        price: 38990,
        description: 'Ігровий ноутбук з RTX 4050',
        image: 'ReleasePhotos/MSI Katana 15.webp',
        priceRange: 'medium',
        purpose: 'gaming'
    },
    {
        id: 36,
        name: 'HP Victus 16',
        category: 'laptops',
        price: 34990,
        description: 'Ігровий ноутбук для початківців',
        image: 'ReleasePhotos/HP Victus 16.webp',
        priceRange: 'medium',
        purpose: 'gaming'
    },
    {
        id: 37,
        name: 'Dell Inspiron 15',
        category: 'laptops',
        price: 22990,
        description: 'Універсальний ноутбук для сім\'ї',
        image: 'ReleasePhotos/Dell Inspiron 15.webp',
        priceRange: 'budget',
        purpose: 'office'
    },
    {
        id: 38,
        name: 'Acer Aspire 5',
        category: 'laptops',
        price: 19990,
        description: 'Бюджетний ноутбук для навчання',
        image: 'ReleasePhotos/Acer Aspire 5.webp',
        priceRange: 'budget',
        purpose: 'office'
    },
    {
        id: 39,
        name: 'MacBook Pro 14" M3',
        category: 'laptops',
        price: 69990,
        description: 'Компактний MacBook Pro',
        image: 'ReleasePhotos/MacBook Pro 14 M3.webp',
        priceRange: 'premium',
        purpose: 'professional'
    },
    {
        id: 40,
        name: 'ASUS ZenBook 14',
        category: 'laptops',
        price: 37990,
        description: 'Стильний ультрабук',
        image: 'ReleasePhotos/ASUS ZenBook 14.webp',
        priceRange: 'medium',
        purpose: 'office'
    },
    
    // Додаткові смартфони
    {
        id: 41,
        name: 'iPhone 14 Pro',
        category: 'phones',
        price: 44990,
        description: 'Попередній флагман Apple',
        image: 'ReleasePhotos/iPhone 14 Pro.webp',
        priceRange: 'premium',
        purpose: 'professional'
    },
    {
        id: 42,
        name: 'Samsung Galaxy S23 Ultra',
        category: 'phones',
        price: 42990,
        description: 'Потужний флагман з S Pen',
        image: 'ReleasePhotos/Samsung Galaxy S23 Ultra.webp',
        priceRange: 'premium',
        purpose: 'professional'
    },
    {
        id: 43,
        name: 'Google Pixel 8',
        category: 'phones',
        price: 31990,
        description: 'Чистий Android та відмінна камера',
        image: 'ReleasePhotos/Google Pixel 8.webp',
        priceRange: 'medium',
        purpose: 'everyday'
    },
    {
        id: 44,
        name: 'Xiaomi 13T Pro',
        category: 'phones',
        price: 22990,
        description: 'Швидка зарядка 120W',
        image: 'ReleasePhotos/Xiaomi 13T Pro.webp',
        priceRange: 'budget',
        purpose: 'everyday'
    },
    {
        id: 45,
        name: 'Nothing Phone 2',
        category: 'phones',
        price: 24990,
        description: 'Унікальний дизайн з LED',
        image: 'ReleasePhotos/Nothing Phone 2.webp',
        priceRange: 'budget',
        purpose: 'everyday'
    },
    {
        id: 46,
        name: 'Samsung Galaxy A34',
        category: 'phones',
        price: 11990,
        description: 'Надійний середнячок',
        image: 'ReleasePhotos/Samsung Galaxy A34.webp',
        priceRange: 'budget',
        purpose: 'everyday'
    },
    {
        id: 47,
        name: 'iPhone SE 2024',
        category: 'phones',
        price: 19990,
        description: 'Компактний iPhone',
        image: 'ReleasePhotos/iPhone SE 2024.jpg',
        priceRange: 'budget',
        purpose: 'everyday'
    },
    {
        id: 48,
        name: 'Realme GT 5',
        category: 'phones',
        price: 21990,
        description: 'Геймерський смартфон',
        image: 'ReleasePhotos/Realme GT 5.webp',
        priceRange: 'budget',
        purpose: 'gaming'
    },
    
    // Додаткові планшети
    {
        id: 49,
        name: 'iPad Pro 11" M2',
        category: 'tablets',
        price: 42990,
        description: 'Компактний профі планшет',
        image: 'ReleasePhotos/iPad Pro 11M2.webp',
        priceRange: 'premium',
        purpose: 'professional'
    },
    {
        id: 50,
        name: 'Samsung Galaxy Tab S8',
        category: 'tablets',
        price: 27990,
        description: 'Планшет з S Pen',
        image: 'ReleasePhotos/Samsung Galaxy Tab S8.webp',
        priceRange: 'medium',
        purpose: 'professional'
    },
    {
        id: 51,
        name: 'iPad mini 8.3"',
        category: 'tablets',
        price: 22990,
        description: 'Компактний iPad',
        image: 'ReleasePhotos/Pad mini 8.3.webp',
        priceRange: 'medium',
        purpose: 'everyday'
    },
    {
        id: 52,
        name: 'Lenovo Tab P11 Pro',
        category: 'tablets',
        price: 14990,
        description: 'Планшет для розваг',
        image: 'ReleasePhotos/Lenovo Tab P11 Pro.webp',
        priceRange: 'budget',
        purpose: 'everyday'
    },
    {
        id: 53,
        name: 'Xiaomi Pad 6',
        category: 'tablets',
        price: 12990,
        description: 'Бюджетний планшет з гарним екраном',
        image: 'ReleasePhotos/Xiaomi Pad 6.webp',
        priceRange: 'budget',
        purpose: 'everyday'
    },
    
    // Додаткові аксесуари
    {
        id: 54,
        name: 'Sony WH-1000XM5',
        category: 'accessories',
        price: 12990,
        description: 'Топові навушники з шумозаглушенням',
        image: 'ReleasePhotos/Sony WH-1000XM5.webp',
        priceRange: 'premium',
        purpose: 'professional'
    },
    {
        id: 55,
        name: 'AirPods Max',
        category: 'accessories',
        price: 19990,
        description: 'Преміум навушники від Apple',
        image: 'ReleasePhotos/AirPods Max.webp',
        priceRange: 'premium',
        purpose: 'professional'
    },
    {
        id: 56,
        name: 'Samsung Galaxy Buds2 Pro',
        category: 'accessories',
        price: 5990,
        description: 'Бездротові навушники Samsung',
        image: 'ReleasePhotos/Samsung Galaxy Buds2 Pro.webp',
        priceRange: 'medium',
        purpose: 'everyday'
    },
    {
        id: 57,
        name: 'Xiaomi Redmi Buds 5',
        category: 'accessories',
        price: 1290,
        description: 'Бюджетні TWS навушники',
        image: 'ReleasePhotos/Xiaomi Redmi Buds 5.webp',
        priceRange: 'budget',
        purpose: 'everyday'
    },
    {
        id: 58,
        name: 'Apple Watch SE',
        category: 'accessories',
        price: 9990,
        description: 'Доступний Apple Watch',
        image: 'ReleasePhotos/Apple Watch SE.webp',
        priceRange: 'medium',
        purpose: 'everyday'
    },
    {
        id: 59,
        name: 'Samsung Galaxy Watch 6',
        category: 'accessories',
        price: 8990,
        description: 'Розумний годинник Samsung',
        image: 'ReleasePhotos/Samsung Galaxy Watch 6.webp',
        priceRange: 'medium',
        purpose: 'everyday'
    },
    {
        id: 60,
        name: 'Logitech MX Keys',
        category: 'accessories',
        price: 3990,
        description: 'Преміум клавіатура',
        image: 'ReleasePhotos/Logitech MX Keys.webp',
        priceRange: 'medium',
        purpose: 'office'
    },
    {
        id: 61,
        name: 'Keychron K2',
        category: 'accessories',
        price: 4990,
        description: 'Механічна клавіатура',
        image: 'ReleasePhotos/Keychron K2.webp',
        priceRange: 'medium',
        purpose: 'gaming'
    },
    {
        id: 62,
        name: 'Razer DeathAdder V3',
        category: 'accessories',
        price: 2990,
        description: 'Ігрова миша',
        image: 'ReleasePhotos/Razer DeathAdder V3.webp',
        priceRange: 'budget',
        purpose: 'gaming'
    },
    {
        id: 63,
        name: 'WD My Passport 2TB',
        category: 'accessories',
        price: 2990,
        description: 'Зовнішній HDD 2TB',
        image: 'ReleasePhotos/WD My Passport 2TB.webp',
        priceRange: 'budget',
        purpose: 'office'
    },
    {
        id: 65,
        name: 'Belkin MagSafe Stand',
        category: 'accessories',
        price: 2490,
        description: 'Підставка для iPhone з зарядкою',
        image: 'ReleasePhotos/Belkin MagSafe Stand.webp',
        priceRange: 'budget',
        purpose: 'everyday'
    },
    {
        id: 66,
        name: 'Anker 65W Charger',
        category: 'accessories',
        price: 1490,
        description: 'Швидка зарядка для ноутбука',
        image: 'ReleasePhotos/Anker 65W Charger.webp',
        priceRange: 'budget',
        purpose: 'everyday'
    },
    {
        id: 67,
        name: 'Samsung 25W Charger',
        category: 'accessories',
        price: 890,
        description: 'Швидка зарядка для телефону',
        image: 'ReleasePhotos/Samsung 25W Charger.webp',
        priceRange: 'budget',
        purpose: 'everyday'
    },
    {
        id: 68,
        name: 'Apple MagSafe Battery',
        category: 'accessories',
        price: 3990,
        description: 'Бездротова зарядка для iPhone',
        image: 'ReleasePhotos/Apple MagSafe Battery.webp',
        priceRange: 'medium',
        purpose: 'everyday'
    },
    {
        id: 69,
        name: 'Xiaomi Power Bank 10000',
        category: 'accessories',
        price: 990,
        description: 'Компактний повербанк',
        image: 'ReleasePhotos/Xiaomi Power Bank 10000.webp',
        priceRange: 'budget',
        purpose: 'everyday'
    },
    {
        id: 70,
        name: 'HyperX Cloud Alpha',
        category: 'accessories',
        price: 2990,
        description: 'Ігрові навушники',
        image: 'ReleasePhotos/HyperX Cloud Alpha.webp',
        priceRange: 'budget',
        purpose: 'gaming'
    }
];

// Cart State
let cart = [];
let currentCategory = 'all';
let currentSort = 'default';
let currentMinPrice = 0;
let currentMaxPrice = 90000;
let currentPurposes = [];
let currentUser = null;

const PRICE_MAX = 90000;

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    loadUser();
    displayProducts(products);
    initializeEventListeners();
});

// Event Listeners
function initializeEventListeners() {
    // Category radio buttons (sidebar)
    document.querySelectorAll('input[name="sideCategory"]').forEach(radio => {
        radio.addEventListener('change', () => {
            currentCategory = radio.value;
            filterAndDisplayProducts();
        });
    });

    // Purpose checkboxes (sidebar)
    document.querySelectorAll('input[name="sidePurpose"]').forEach(cb => {
        cb.addEventListener('change', () => {
            currentPurposes = Array.from(
                document.querySelectorAll('input[name="sidePurpose"]:checked')
            ).map(el => el.value);
            filterAndDisplayProducts();
        });
    });

    // Price range slider
    const rangeMin = document.getElementById('rangeMin');
    const rangeMax = document.getElementById('rangeMax');
    const priceMinInput = document.getElementById('priceMinInput');
    const priceMaxInput = document.getElementById('priceMaxInput');

    function updatePriceSlider() {
        let minVal = parseInt(rangeMin.value);
        let maxVal = parseInt(rangeMax.value);
        if (minVal >= maxVal) {
            if (document.activeElement === rangeMin) {
                rangeMin.value = maxVal - 500;
                minVal = maxVal - 500;
            } else {
                rangeMax.value = minVal + 500;
                maxVal = minVal + 500;
            }
        }
        currentMinPrice = minVal;
        currentMaxPrice = maxVal;
        priceMinInput.value = minVal;
        priceMaxInput.value = maxVal;
        const minPct = (minVal / PRICE_MAX) * 100;
        const maxPct = (maxVal / PRICE_MAX) * 100;
        const fill = document.getElementById('rangeTrackFill');
        if (fill) {
            fill.style.left  = minPct + '%';
            fill.style.width = (maxPct - minPct) + '%';
        }
        filterAndDisplayProducts();
    }

    rangeMin.addEventListener('input', updatePriceSlider);
    rangeMax.addEventListener('input', updatePriceSlider);

    priceMinInput.addEventListener('change', () => {
        let v = Math.max(0, Math.min(parseInt(priceMinInput.value) || 0, currentMaxPrice - 500));
        priceMinInput.value = v;
        rangeMin.value = v;
        currentMinPrice = v;
        updatePriceSlider();
    });
    priceMaxInput.addEventListener('change', () => {
        let v = Math.min(PRICE_MAX, Math.max(parseInt(priceMaxInput.value) || PRICE_MAX, currentMinPrice + 500));
        priceMaxInput.value = v;
        rangeMax.value = v;
        currentMaxPrice = v;
        updatePriceSlider();
    });

    // Init slider fill on load
    updatePriceSlider();

    // Reset all filters
    document.getElementById('resetFiltersBtn').addEventListener('click', () => {
        currentCategory  = 'all';
        currentMinPrice  = 0;
        currentMaxPrice  = PRICE_MAX;
        currentPurposes  = [];
        currentSort      = 'default';
        document.querySelector('input[name="sideCategory"][value="all"]').checked = true;
        document.querySelectorAll('input[name="sidePurpose"]').forEach(cb => cb.checked = false);
        rangeMin.value = 0;
        rangeMax.value = PRICE_MAX;
        priceMinInput.value = 0;
        priceMaxInput.value = PRICE_MAX;
        document.getElementById('sortSelect').value = 'default';
        updatePriceSlider();
    });

    // Mobile sidebar toggle
    document.getElementById('sidebarToggleBtn').addEventListener('click', () => {
        document.getElementById('catalogSidebar').classList.toggle('open');
    });

    // Sort select
    const sortSelect = document.getElementById('sortSelect');
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        filterAndDisplayProducts();
    });

    // Cart icon
    const cartIcon = document.getElementById('cartIcon');
    cartIcon.addEventListener('click', openCart);

    // User icon
    const userIcon = document.getElementById('userIcon');
    userIcon.addEventListener('click', openUserMenu);

    // Close modals
    const closeButtons = document.querySelectorAll('.close-modal');
    closeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modalId = e.target.dataset.modal;
            if (modalId) {
                closeModal(modalId);
            }
        });
    });

    // Click outside modal to close
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });

    // Clear cart button
    const clearCartBtn = document.getElementById('clearCartBtn');
    clearCartBtn.addEventListener('click', clearCart);

    // Checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    checkoutBtn.addEventListener('click', checkout);

    // Auth form switches
    document.getElementById('showRegister').addEventListener('click', showRegisterForm);
    document.getElementById('showLogin').addEventListener('click', showLoginForm);

    // Auth forms
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegister);

    // Logout button
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);

    // Custom form validation (override browser messages)
    document.querySelectorAll('input[required]').forEach(input => {
        input.addEventListener('invalid', (e) => {
            e.preventDefault();
            const field = e.target;
            const validity = field.validity;
            let message = 'Будь ласка, заповніть це поле';
            if (validity.typeMismatch && field.type === 'email') {
                message = 'Введіть коректну адресу email (наприклад: name@mail.com)';
            } else if (validity.tooShort) {
                message = `Мінімальна довжина — ${field.minLength} символів`;
            } else if (validity.patternMismatch) {
                message = 'Введіть коректний номер телефону';
            }
            showFieldError(field, message);
        });
        input.addEventListener('input', () => clearFieldError(input));
    });

    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Pluralize Ukrainian items count
function pluralizeItems(n) {
    const mod10  = n % 10;
    const mod100 = n % 100;
    if (mod100 >= 11 && mod100 <= 14) return `${n} товарів`;
    if (mod10 === 1)                   return `${n} товар`;
    if (mod10 >= 2 && mod10 <= 4)      return `${n} товари`;
    return `${n} товарів`;
}

// Filter and Display Products
function filterAndDisplayProducts() {
    let filteredProducts = products;

    if (currentCategory !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === currentCategory);
    }

    filteredProducts = filteredProducts.filter(
        p => p.price >= currentMinPrice && p.price <= currentMaxPrice
    );

    if (currentPurposes.length > 0) {
        filteredProducts = filteredProducts.filter(p => currentPurposes.includes(p.purpose));
    }

    switch (currentSort) {
        case 'price-asc':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name, 'uk'));
            break;
    }

    displayProducts(filteredProducts);

    const countEl = document.getElementById('resultsCount');
    if (countEl) countEl.textContent = `Знайдено ${pluralizeItems(filteredProducts.length)}`;

    if (filteredProducts.length === 0) {
        const productsGrid = document.getElementById('productsGrid');
        productsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: #aaaaaa;">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                <h3>Товари не знайдено</h3>
                <p>Спробуйте змінити фільтри або скинути їх</p>
            </div>
        `;
    }
}

// Display Products
function displayProducts(productsToDisplay) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    productsToDisplay.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Create Product Card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-info">
            <div class="product-category">${getCategoryName(product.category)}</div>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-footer">
                <span class="product-price">${formatPrice(product.price)}</span>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> У кошик
                </button>
            </div>
        </div>
    `;
    return card;
}

// Get Category Name in Ukrainian
function getCategoryName(category) {
    const categories = {
        'laptops': 'Ноутбуки',
        'phones': 'Смартфони',
        'tablets': 'Планшети',
        'accessories': 'Аксесуари'
    };
    return categories[category] || category;
}

// Format Price
function formatPrice(price) {
    return price.toLocaleString('uk-UA') + ' ₴';
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    updateCartCount();
    showNotification('Товар додано до кошика!');
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    displayCart();
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            displayCart();
        }
    }
}

// Open Cart
function openCart() {
    const modal = document.getElementById('cartModal');
    modal.classList.add('active');
    displayCart();
}

// Close Cart
function closeCart() {
    const modal = document.getElementById('cartModal');
    modal.classList.remove('active');
}

// Close Modal
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('active');
    if (modalId === 'profileModal') closeProfileModal();
}

// Display Cart
function displayCart() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Кошик порожній</div>';
        cartTotal.textContent = '0 ₴';
        return;
    }

    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">
                    <img src="${item.image}" alt="${item.name}" style="width: 40px; height: 40px; object-fit: contain; margin-right: 10px; vertical-align: middle; background: white; padding: 5px; border-radius: 5px;">
                    ${item.name}
                </div>
                <div class="cart-item-price">${formatPrice(item.price)} × ${item.quantity}</div>
            </div>
            <div class="cart-item-controls">
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        cartItems.appendChild(cartItem);
        total += item.price * item.quantity;
    });

    cartTotal.textContent = formatPrice(total);
}

// Update Cart Count
function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Clear Cart
async function clearCart() {
    const confirmed = await showCustomConfirm('Ви впевнені, що хочете очистити кошик?', '🗑️', 'Очистити', 'Скасувати');
    if (confirmed) {
        cart = [];
        saveCart();
        updateCartCount();
        displayCart();
        showNotification('Кошик очищено');
    }
}

// Checkout
async function checkout() {
    if (cart.length === 0) {
        await showCustomAlert('Ваш кошик порожній.\nДодайте товари перед оформленням.', '🛒', 'Кошик порожній');
        return;
    }

    if (!currentUser) {
        closeCart();
        openAuthModal();
        showNotification('Увійдіть в акаунт для оформлення замовлення');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    const deliveryDuration = Math.floor(Math.random() * (DELIVERY_MAX_MS - DELIVERY_MIN_MS + 1)) + DELIVERY_MIN_MS;
    const order = {
        id: Date.now(),
        date: new Date().toLocaleDateString('uk-UA'),
        items: [...cart],
        total: total,
        itemsCount: itemsCount,
        orderTime: Date.now(),
        deliveryDuration: deliveryDuration
    };

    saveOrder(order);
    startDelivery();

    await showCustomAlert(
        `Товарів: ${itemsCount} шт.\nРазом: ${formatPrice(total)}\n\nМи зв'яжемося з вами для підтвердження.`,
        '✅',
        `Дякуємо, ${currentUser.name}!`
    );

    cart = [];
    saveCart();
    updateCartCount();
    closeCart();
}

// Save Cart to LocalStorage
function saveCart() {
    localStorage.setItem('techstore_cart', JSON.stringify(cart));
}

// Load Cart from LocalStorage
function loadCart() {
    const savedCart = localStorage.getItem('techstore_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
}

// Show Notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: #ffffff;
        color: #000000;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: 0 4px 15px rgba(255, 255, 255, 0.3);
        z-index: 3000;
        animation: slideInRight 0.3s ease-out;
        border: 2px solid #000000;
        font-weight: 600;
    `;
    notification.textContent = message;

    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease-out reverse';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// ========== AUTH FUNCTIONS ==========

// Load User from LocalStorage
function loadUser() {
    const savedUser = localStorage.getItem('techstore_user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUserIcon();
    }
}

// Save User to LocalStorage
function saveUser(user) {
    currentUser = user;
    localStorage.setItem('techstore_user', JSON.stringify(user));
    updateUserIcon();
}

// Update User Icon
function updateUserIcon() {
    const userIcon = document.getElementById('userIcon');
    if (currentUser) {
        userIcon.innerHTML = '<i class="fas fa-user-check"></i>';
        userIcon.style.color = '#4CAF50';
    } else {
        userIcon.innerHTML = '<i class="fas fa-user"></i>';
        userIcon.style.color = '#ffffff';
    }
}

// Open User Menu
function openUserMenu() {
    if (currentUser) {
        openProfileModal();
    } else {
        openAuthModal();
    }
}

// Open Auth Modal
function openAuthModal() {
    const modal = document.getElementById('authModal');
    modal.classList.add('active');
    showLoginForm();
}

// Open Profile Modal
function openProfileModal() {
    const modal = document.getElementById('profileModal');
    modal.classList.add('active');
    displayProfile();
    initDeliveryTracker();
}

function closeProfileModal() {
    if (deliveryInterval) clearInterval(deliveryInterval);
}

// Show Login Form
function showLoginForm() {
    document.getElementById('loginForm').style.display = 'flex';
    document.getElementById('registerForm').style.display = 'none';
    document.getElementById('authTitle').textContent = 'Вхід';
}

// Show Register Form
function showRegisterForm() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'flex';
    document.getElementById('authTitle').textContent = 'Реєстрація';
}

// Handle Login
async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('techstore_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        saveUser(user);
        closeModal('authModal');
        showNotification(`Ласкаво просимо, ${user.name}!`);
        document.getElementById('loginForm').reset();
    } else {
        await showCustomAlert('Перевірте правильність введених даних та спробуйте ще раз.', '🔐', 'Невірний email або пароль');
    }
}

// Handle Register
async function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const phone = document.getElementById('registerPhone').value;

    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('techstore_users') || '[]');
    
    if (users.some(u => u.email === email)) {
        await showCustomAlert('Обліковий запис з таким email вже існує.\nСпробуйте увійти або використайте інший email.', '⚠️', 'Email вже використовується');
        return;
    }

    // Create new user
    const newUser = {
        id: Date.now(),
        name,
        email,
        password,
        phone,
        orders: []
    };

    users.push(newUser);
    localStorage.setItem('techstore_users', JSON.stringify(users));
    
    saveUser(newUser);
    closeModal('authModal');
    showNotification(`Вітаємо, ${name}! Акаунт створено успішно!`);
    
    // Clear form
    document.getElementById('registerForm').reset();
}

// Handle Logout
async function handleLogout() {
    const confirmed = await showCustomConfirm('Ви впевнені, що хочете вийти з акаунту?', '👋', 'Вийти', 'Залишитися');
    if (confirmed) {
        currentUser = null;
        localStorage.removeItem('techstore_user');
        localStorage.removeItem('techstore_delivery');
        updateUserIcon();
        closeProfileModal();
        closeModal('profileModal');
        showNotification('Ви вийшли з акаунту');
    }
}

// Display Profile
function displayProfile() {
    if (!currentUser) return;

    document.getElementById('profileName').textContent = currentUser.name;
    document.getElementById('profileEmail').textContent = currentUser.email;
    document.getElementById('profilePhone').textContent = currentUser.phone;

    displayOrderHistory();
}

// Display Order History
function getOrderDeliveryState(order) {
    if (!order.orderTime || !order.deliveryDuration) {
        return { progress: 1, remaining: 0, done: true };
    }
    const elapsed = Date.now() - order.orderTime;
    if (elapsed >= order.deliveryDuration) {
        return { progress: 1, remaining: 0, done: true };
    }
    return {
        progress: elapsed / order.deliveryDuration,
        remaining: order.deliveryDuration - elapsed,
        done: false
    };
}

function buildOrderTrackerHTML(order) {
    const state = getOrderDeliveryState(order);
    const pct = Math.min(state.progress * 100, 100);
    const truckLeft = 4 + pct * 0.76;
    const etaText = state.done ? 'Доставлено! ✓' : formatEta(state.remaining);
    const arrivedClass = state.done ? 'truck-arrived' : '';
    const etaClass = state.done ? 'delivered' : '';
    return `
        <div class="order-tracker">
            <div class="order-road-scene">
                <div class="order-sky">
                    <div class="order-cloud order-cloud-1"></div>
                    <div class="order-cloud order-cloud-2"></div>
                    <div class="order-sun"></div>
                </div>
                <div class="order-ground">
                    <div class="order-road-strip">
                        <div class="order-road-dashes"></div>
                    </div>
                </div>
                <div class="order-road-icon order-road-start"><i class="fas fa-store"></i></div>
                <div class="order-road-icon order-road-end"><i class="fas fa-home"></i></div>
                <div class="order-truck-wrap" style="left:${truckLeft}%">
                    <div class="order-truck-exhaust" style="${state.done ? 'animation:none' : ''}"></div>
                    <i class="fas fa-truck order-truck-icon ${arrivedClass}"></i>
                </div>
            </div>
            <div class="order-progress-bar">
                <div class="order-progress-fill" style="width:${pct}%"></div>
            </div>
            <div class="order-eta-row">
                <span class="order-eta-label">${state.done ? '' : 'Очікуйте за:'}</span>
                <span class="order-eta-time ${etaClass}">${etaText}</span>
            </div>
        </div>
    `;
}

function displayOrderHistory() {
    const orderHistory = document.getElementById('orderHistory');
    const orders = JSON.parse(localStorage.getItem(`techstore_orders_${currentUser.id}`) || '[]');

    if (orders.length === 0) {
        orderHistory.innerHTML = '<div class="empty-orders">Ви ще не зробили жодного замовлення</div>';
        return;
    }

    orderHistory.innerHTML = [...orders].reverse().map(order => `
        <div class="order-item" data-order-id="${order.id}">
            <div class="order-header">
                <span>Замовлення #${order.id}</span>
                <span class="order-date">${order.date}</span>
            </div>
            <div class="order-products">
                ${(order.items || []).map(item => `
                    <div class="order-product-row">
                        <span class="order-product-name">${item.name}</span>
                        <span class="order-product-qty">× ${item.quantity}</span>
                        <span class="order-product-price">${formatPrice(item.price * item.quantity)}</span>
                    </div>
                `).join('')}
            </div>
            <div class="order-meta order-meta-total">
                Разом: <strong>${formatPrice(order.total)}</strong>
            </div>
            ${buildOrderTrackerHTML(order)}
        </div>
    `).join('');
}

// Save Order
function saveOrder(order) {
    if (!currentUser) return;

    const orders = JSON.parse(localStorage.getItem(`techstore_orders_${currentUser.id}`) || '[]');
    orders.push(order);
    localStorage.setItem(`techstore_orders_${currentUser.id}`, JSON.stringify(orders));
}

// ===== Delivery Tracker =====
const DELIVERY_MAX_MS = 90 * 60 * 1000; // 90 minutes
const DELIVERY_MIN_MS = 20 * 60 * 1000; // 20 minutes
let deliveryInterval = null;

function startDelivery() {
    const duration = Math.floor(Math.random() * (DELIVERY_MAX_MS - DELIVERY_MIN_MS + 1)) + DELIVERY_MIN_MS;
    const delivery = {
        startTime: Date.now(),
        duration: duration
    };
    localStorage.setItem('techstore_delivery', JSON.stringify(delivery));
}

function getDeliveryState() {
    const raw = localStorage.getItem('techstore_delivery');
    if (!raw) return null;
    const delivery = JSON.parse(raw);
    const elapsed = Date.now() - delivery.startTime;
    if (elapsed >= delivery.duration) {
        return { progress: 1, remaining: 0, done: true };
    }
    return {
        progress: elapsed / delivery.duration,
        remaining: delivery.duration - elapsed,
        done: false
    };
}

function formatEta(ms) {
    if (ms <= 0) return '00:00';
    const totalSec = Math.ceil(ms / 1000);
    const min = Math.floor(totalSec / 60);
    const sec = totalSec % 60;
    return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

function updateDeliveryWidget() {
    const state = getDeliveryState();
    const widget     = document.getElementById('deliveryWidget');
    const truckWrap  = document.getElementById('deliveryTruckWrap');
    const fill       = document.getElementById('deliveryProgressFill');
    const etaTime    = document.getElementById('deliveryEtaTime');
    const badge      = document.getElementById('deliveryBadge');

    if (!widget) return;

    // Hide if no delivery state or user has no orders
    const userOrders = currentUser
        ? JSON.parse(localStorage.getItem(`techstore_orders_${currentUser.id}`) || '[]')
        : [];

    if (!state || userOrders.length === 0) {
        widget.style.display = 'none';
        return;
    }

    widget.style.display = 'block';

    const pct = Math.min(state.progress * 100, 100);
    // Truck: from 4% to 82% (leaves room for icon width)
    const truckLeft = 4 + pct * 0.78;

    if (truckWrap) truckWrap.style.left = truckLeft + '%';
    if (fill)      fill.style.width = pct + '%';

    if (state.done) {
        if (etaTime) etaTime.textContent = 'Доставлено!';
        if (badge) {
            badge.textContent = 'Доставлено ✓';
            badge.classList.add('delivered');
        }
        const truckIcon = truckWrap ? truckWrap.querySelector('.delivery-truck-icon') : null;
        if (truckIcon) truckIcon.style.animation = 'none';
        const exhaust = truckWrap ? truckWrap.querySelector('.truck-exhaust') : null;
        if (exhaust) exhaust.style.animation = 'none';
        if (deliveryInterval) clearInterval(deliveryInterval);
        return;
    }

    if (etaTime) etaTime.textContent = formatEta(state.remaining);
}

function updateAllOrderTrackers() {
    if (!currentUser) return;
    const orders = JSON.parse(localStorage.getItem(`techstore_orders_${currentUser.id}`) || '[]');
    orders.forEach(order => {
        const el = document.querySelector(`[data-order-id="${order.id}"]`);
        if (!el) return;
        const state = getOrderDeliveryState(order);
        const pct = Math.min(state.progress * 100, 100);
        const truckLeft = 4 + pct * 0.76;

        const truckWrap = el.querySelector('.order-truck-wrap');
        const fill      = el.querySelector('.order-progress-fill');
        const etaTime   = el.querySelector('.order-eta-time');
        const etaLabel  = el.querySelector('.order-eta-label');
        const exhaust   = el.querySelector('.order-truck-exhaust');
        const truckIcon = el.querySelector('.order-truck-icon');

        if (truckWrap) truckWrap.style.left = truckLeft + '%';
        if (fill)      fill.style.width = pct + '%';
        if (state.done) {
            if (etaTime)   { etaTime.textContent = 'Доставлено! ✓'; etaTime.classList.add('delivered'); }
            if (etaLabel)  etaLabel.textContent = '';
            if (exhaust)   exhaust.style.animation = 'none';
            if (truckIcon) truckIcon.classList.add('truck-arrived');
        } else {
            if (etaTime)  etaTime.textContent = formatEta(state.remaining);
            if (etaLabel) etaLabel.textContent = 'Очікуйте за:';
        }
    });
}

function initDeliveryTracker() {
    if (deliveryInterval) clearInterval(deliveryInterval);
    updateDeliveryWidget();
    updateAllOrderTrackers();
    deliveryInterval = setInterval(() => {
        updateDeliveryWidget();
        updateAllOrderTrackers();
    }, 1000);
}

