const FinalAmount = document.querySelector(".display-amount");
let billamount = 0
const Products = [
    {
        name:"t-shirt",
        price:199
    },
    {
        name:"shorts",
        price:399
    },
    {
        name:"sunglasses",
        price:99
    },
    {
        name:"shoes",
        price:399
    }
]

Products.forEach(product => {
    const name = document.getElementById(`${product.name}`)
    name.addEventListener("click", ()=>{
        billamount += product.price
    })
});

const displybtn = document.querySelector(".calculate-bill");

displybtn.addEventListener("click", ()=>{
    FinalAmount.innerText = billamount
})