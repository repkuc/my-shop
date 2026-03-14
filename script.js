console.log("JavaScript работает!")

let cartCount = 0
let cartItems = []

const cart = document.querySelector('.header-cart')
const cartPanel = document.getElementById('cart-panel')
const cartItemContainer = document.getElementById('cart-items')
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

        cartItems.push({ name: name, price: price })

        console.log('Добавлен товар:', name, 'Цена:', price)

        cartCount += 1;
        cart.textContent = '🛒 Корзина (' + cartCount + ')';

        renderCart()
    })
})

function renderCart() {
    let total = 0
    cartItems.forEach(function (item) {
        total += item.price
    })

    if (cartItems.length === 0) {
        cartItemContainer.innerHTML = '<p class="cart-empty">Корзина пуста</p>'
        cartTotalPrice.textContent = '0€'
        return
    }

    let html = ''
    cartItems.forEach(function (item) {
        html += '<div class="cart-item">'
        html += '<span>' + item.name + '</span>'
        html += '<span>' + item.price + '€</span>'
        html += '</div>'
    })

    cartItemContainer.innerHTML = html
    cartTotalPrice.textContent = total.toFixed(2) + '€'
}