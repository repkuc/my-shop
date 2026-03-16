console.log("JavaScript работает!")

let cartCount = 0
let cartItems = []

const cart = document.querySelector('.header-cart')
const cartPanel = document.getElementById('cart-panel')
const cartItemsContainer = document.getElementById('cart-items')
const cartTotalPrice = document.getElementById('cart-total-price')
let buttons = document.querySelectorAll('.product-card button')


cart.addEventListener('click', function () {
    cartPanel.classList.toggle('open');
})
// дальше пиши сам:
// для каждой кнопки повесь addEventListener на клик
buttons.forEach(function (button) {
    // при клике увеличивай cartCount и обновляй текст корзины
    button.addEventListener('click', function () {
        let card = button.closest('.product-card')
        // читаем data атрибуты
        let name = card.dataset.name
        let price = parseFloat(card.dataset.price)
        let found = cartItems.find(function (item) {
            return item.name === name;
        })

        if (found) {
            found.quantity += 1;
        } else {
            cartItems.push({ name: name, price: price, quantity: 1 })
        }

        console.log('Добавлен товар:', name, 'Цена:', price)

        cartCount += 1;
        cart.textContent = '🛒 Корзина (' + cartCount + ')';

        renderCart()
    })
})

function renderCart() {
    let total = 0
    cartItems.forEach(function (item) {
        total += item.price * item.quantity
    })

    if (cartItems.length === 0) {
        cartItemsContainer.innerHTML = '<p class="cart-empty">Корзина пуста</p>'
        cartTotalPrice.textContent = '0€'
        return
    }

    let html = ''
    cartItems.forEach(function (item, index) {
        html += '<div class="cart-item">'
        html += '<span>' + item.name + '</span>'
        html += '<div class="cart-item-controls">'
        html += '<button onclick="decreaseQuantity(' + index + ')">-</button>'
         html += '<span>Qnty: ' + item.quantity + '</span>'
        
        html += '<button onclick="increaseQuantity(' + index + ')">+</button>'
        html += '</div>'
       html += '<span>' + (item.price * item.quantity).toFixed(2) + '€</span>'
        html += '<button onclick="removeItem(' + index + ')">✕</button>'
        html += '</div>'
    })

    cartItemsContainer.innerHTML = html
    cartTotalPrice.textContent = total.toFixed(2) + '€'
}

function removeItem(index) {
    cartCount -= cartItems[index].quantity
    cartItems = cartItems.filter(function (item, i) {
        return i !== index
    })
    cart.textContent = '🛒 Корзина (' + cartCount + ')'
    renderCart()
}

function increaseQuantity(index) {
    cartItems[index].quantity += 1;
    cartCount += 1;
    cart.textContent = '🛒 Корзина (' + cartCount + ')';
    renderCart();
}

function decreaseQuantity(index) {
    if (cartItems[index].quantity > 1) {
        cartItems[index].quantity -= 1;
        cartCount -= 1;
        cart.textContent = '🛒 Корзина (' + cartCount + ')';
        renderCart();
    } else {
        removeItem(index);
    }
}