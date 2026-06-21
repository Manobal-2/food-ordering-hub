import { useState } from "react"
import MenuGrid from "./components/MenuGrid"
import CartSidebar from "./components/CartSidebar"
import "./index.css"


function App(){

const foods=[

{
id:1,
name:"Pizza",
price:250,
image:"/images/pizza.jpg"
},

{
id:2,
name:"Burger",
price:150,
image:"/images/burger.jpg"
},

{
id:3,
name:"Pasta",
price:200,
image:"/images/pasta.jpg"
},

{
id:4,
name:"Momos",
price:120,
image:"/images/momos.jpg"
},

{
id:5,
name:"Fries",
price:100,
image:"/images/fries.jpg"
},

{
id:6,
name:"Coke",
price:60,
image:"/images/coke.jpg"
}

]


const [cart,setCart]=useState(
JSON.parse(localStorage.getItem("cart")) || []
)


function addToCart(food){


let item = cart.find(
x=>x.id===food.id
)


if(item){


let updated = cart.map(x=>

x.id===food.id

?

{
...x,
quantity:x.quantity+1
}

:

x

)


setCart(updated)

localStorage.setItem(
"cart",
JSON.stringify(updated)
)


}

else{


let updated=[

...cart,

{
...food,
quantity:1
}

]


setCart(updated)

localStorage.setItem(
"cart",
JSON.stringify(updated)
)


}


}


return(

<div>


<h1>
Foodie Hub 🍕
</h1>


<MenuGrid

foods={foods}

addToCart={addToCart}

/>


<CartSidebar

cart={cart}

/>


</div>

)

}


export default App