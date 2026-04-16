document.addEventListener('DOMContentLoaded',function(){
let products= [
    {
        id:1,
        name: 'Product 1',
        price: 24.49    
    },
    {
        id:2,
        name: 'Product 2',
        price: 21.49    
    },
    {
        id:3,
        name: 'Product 3',
        price: 61.49    
    },
    {
        id:4,
        name: 'Product 4',
        price: 61.49    
    },
    {
        id:5,
        name: 'Product 5',
        price: 61.49    
    }
]
let cart= [];

let productList= document.getElementById('product-list')
let cartItems= document.getElementById('cart-item')
let emptyCartmssg= document.getElementById('empty-cart')
let cartTotalmssg= document.getElementById('cart-total')
let totalPriceDisplay= document.getElementById("total-price")
let checkoutBtn= document.getElementById("checkout")

// Render Product

products.forEach(product=>{
 let productDiv= document.createElement('div')
productDiv.classList.add('product')
productDiv.innerHTML= ` 
<span>${product.name}: ${product.price.toFixed(2)}$</span>
<button data-id="${product.id}">Add to Cart</button>
`

productList.appendChild(productDiv)

})

productList.addEventListener('click',(e)=>{
   if(e.target.tagName === 'BUTTON'){
    let productID=parseInt(e.target.getAttribute('data-id'))
   let product= products.find(p => p.id === productID)
    addToCart(product)
   }
})

function addToCart(product){
    cart.push(product)
    renderCart(cart);
}

function renderCart(){
    cartItems.innerText= ""
    let totalPrice= 0

    if(cart.length>0){
        emptyCartmssg.classList.add('hidden')
        cartTotalmssg.classList.remove('hidden')

        
        cart.forEach((item, index) => {
            totalPrice += item.price
            let cartItem=document.createElement('div')
            cartItem.innerHTML= `${item.name} - $${item.price.toFixed(2)} 
            <button class="delete-btn" data-id="${item.id}">Delete</button>
            `
            
            cartItems.appendChild(cartItem)
            
        })
        totalPriceDisplay.textContent= `$${totalPrice.toFixed(2)}`
    }
    else{
        emptyCartmssg.classList.remove('hidden')
        totalPriceDisplay.textContent= '$0.00'
    }

}

cartItems.addEventListener('click',(e)=>{
    if(e.target.classList.contains('delete-btn')){
         let id = parseInt(e.target.getAttribute('data-id'))
    cart= cart.filter(item=> item.id !== id)
    renderCart()
    }
})


checkoutBtn.addEventListener('click',()=>{
    cart.length= 0
    alert('Checkout Successfully..!!')
    renderCart()
})

})

