import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';
import { toast } from 'react-toastify';
import { useEffect } from 'react';

const CartTotal = () => {

     const {currency, delivery_fee, cartItems,getCartAmount} = useContext(ShopContext);

     useEffect(() => {
        if (Object.keys(cartItems).length > 0) {
          toast.info("You have items in your cart.");
        }
      }, []);
      

  return (
    <div className='w-full'>
        <div className='text-2xl'>
            <Title text1={'CART'} text2={'TOTALS'}/>

        </div>

        <div className='flex flex-col gap-2 mt-2 text-sm '>
            <div className='flex flex-col gap-2 mt-2 text-sm '>
            <div className='flex justify-between'>
                <p>Subtotal</p>
                <p>{currency} {getCartAmount()}.00</p>

            </div>
            <hr />
            <div className='flex justify-between'>
                <p>Shipping Fee</p>
                <p>{currency} {delivery_fee}.00</p>

        </div>
        <hr />
        <div className='flex justify-between'>
            <b>Total</b>
            <b>{currency} {getCartAmount() === 0 ? 0 : getCartAmount() + delivery_fee}.00  </b>

        </div>
            </div>

        </div>
    </div>
  )
}

export default CartTotal