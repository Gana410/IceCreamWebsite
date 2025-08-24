document.addEventListener('DOMContentLoaded',function(){
    const addToCartButton=document.querySelectorAll('.btn-custom');
    let cartCount=0;
    addToCartButton.forEach(button=> {
        button.addEventListener('click',function(){
            cartCount++;
            const cartButton=document.querySelector('.btn-custom:first-child');
            cartButton.innerHTML=`<i class="fas fa-shopping-cart me-2"></i>My Cart (${cartCount})`;
            const productName=this.closest('.card-body').querySelector('.card-title').textContent;
            alert(`${productName} has been added to your cart successfully!`);
        });
    });
});

