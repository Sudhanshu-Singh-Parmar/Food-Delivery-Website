var swiper = new Swiper(".mySwiper", {
    loop: true,
    navigation: {
        nextEl: "#next",
        prevEl: "#prev",
    },
});



const cartIcon = document.querySelector(".cart-icon");
const cartTab = document.querySelector(".cart-tab");
const cartValue = document.querySelector('.cart-value');
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu')
const icon = hamburger.querySelector('i');

cartIcon.addEventListener('click', () => {
    cartTab.classList.add('cart-tab-active');
})

const closeBtn = document.querySelector(".close-btn");
closeBtn.addEventListener('click', () => {
    cartTab.classList.remove('cart-tab-active');
});


hamburger.addEventListener('click', (e)=>{
    e.preventDefault();

    mobileMenu.classList.toggle('mobile-menu-active');

    if (icon.classList.contains('fa-bars')) {
        icon.classList.replace('fa-bars', 'fa-xmark');
    } else {
        icon.classList.replace('fa-xmark', 'fa-bars');
    }
})

let productList = []
let cartProduct = []

const cartTotal = document.querySelector('.cart-total');
const updateTotals = () => {
    let totalPrice = 0;
    let totalQuantity = 0;
    
    document.querySelectorAll('.item').forEach(item => {
        const quantity = parseInt(item.querySelector('.quantity-value').textContent);
        const price = parseFloat(item.querySelector('.item-total').textContent.replace('$', ''));
        
        totalPrice += price;
        totalQuantity += quantity;
    });
    cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
    cartValue.textContent = totalQuantity;
}

const cardList = document.querySelector('.card-list');
const showCard = () => {
    productList.forEach(product => {
        const orderCard = document.createElement('div');
        orderCard.classList.add('order-card');

        orderCard.innerHTML = `
        <div class="card-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <h4>${product.name}</h4>
        <h4 class="price">${product.price}</h4>
        <a href="#" class="btn card-btn">Add to Cart</a>`

        cardList.appendChild(orderCard);

        const cardBtn = orderCard.querySelector('.card-btn');
        cardBtn.addEventListener('click', (e) => {
            e.preventDefault();     // it prevents the page from being reload each time the button is clicked(i.e. the event which is named as e here is initiated)
            addToCart(product);
        })
    });
}

const cartList = document.querySelector('.cart-list');
const addToCart = (product) => {
    const existingProduct = cartProduct.find(item => item.id === product.id);
    if (existingProduct) {
        
        return
    }

    cartProduct.push(product);

    let quantity = 1;
    let price = parseFloat(product.price.replace('$', ''));

    const cartItem = document.createElement('div');
    cartItem.classList.add('item');
    cartItem.innerHTML = `
    <div class="item-image">
        <img src="${product.image}" alt="${product.name}">
    </div>
    <div class="detail">
        <h4>${product.name}</h4>
        <h4 class="item-total">${product.price}</h4>
    </div>
    <div class="flex">
        <a href="#" class="quantity-btn minus">
            <i class="fa-solid fa-minus"></i>
        </a>
        <h4 class="quantity-value">${quantity}</h4>
        <a href="#" class="quantity-btn plus">
            <i class="fa-solid fa-plus"></i>
        </a>
    </div>`

    cartList.append(cartItem);
    updateTotals();

    const plusBtn = cartItem.querySelector('.plus');
    const minusBtn = cartItem.querySelector('.minus');
    const quantityValue = cartItem.querySelector('.quantity-value');
    const itemTotal = cartItem.querySelector('.item-total');

    plusBtn.addEventListener('click', (e) => {
        e.preventDefault();
        quantity++;
        quantityValue.textContent = quantity;
        itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
        updateTotals();
    })

    minusBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (quantity > 1) {
            quantity--;
            quantityValue.textContent = quantity;
            itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
            updateTotals();
        }
        else {
            cartItem.classList.add('item-slide-out')
            setTimeout(() => {
                cartItem.remove();
                cartProduct = cartProduct.filter(item => item.id !== product.id)
                updateTotals();
            }, 300)
            
        }
    })
}

const initApp = () => {
    fetch('products.json').then
        (response => response.json()).then
        (data => {
            productList = data;
            showCard();
        })
}

initApp();
