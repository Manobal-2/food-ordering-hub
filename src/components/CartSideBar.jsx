function CartSidebar({cart}){


let total = cart.reduce(

(sum,item)=>

sum + item.price*item.quantity,

0

)



return(

<div className="cart">


<h2>
Cart 🛒
</h2>


{

cart.length===0

?

<p>No items</p>


:

cart.map(item=>(

<p key={item.id}>

{item.name} x {item.quantity}

</p>


))


}


<h3>
Total ₹{total}
</h3>


</div>


)

}


export default CartSidebar