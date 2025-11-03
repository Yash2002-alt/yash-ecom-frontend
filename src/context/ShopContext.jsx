import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";


export const ShopContext = createContext();

const ShopContextProvider = (props)=> {
    const currency = '$';
    const delivery_fee = 10;
    const backendurl = import.meta.env.VITE_BACKEND_URL
    const[search, setSearch] = useState('');
    const[showSearch, setShowSearch] = useState(true);
    const[cartItems, setCartItems] = useState([]);
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const[token , setToken] = useState('');

    const addToCart = async (itemId,size) =>{
        if(!size){
            toast.error('Select Product Size');
            return;
        }


        let cartDate = structuredClone(cartItems);
        if(cartDate[itemId]){
            if(cartDate[itemId][size]){
                cartDate[itemId][size] += 1;
            }
            else{
                cartDate[itemId][size] = 1;
            }
            }
            else{
                cartDate[itemId] = {};
                cartDate[itemId][size] = 1;
            }
        
        setCartItems(cartDate);

        if(token){
            try {

                await axios.post(backendurl + '/api/cart/add' , {itemId,size},{headers:{token}})
                
            } catch (error) {
                console.log(error);
                toast.error(error.message);
            }
        }

        toast.success('Item added to cart!', {
            position: 'top-right',
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
            style: { background: '#f0f0f0', color: '#333' }
          });
    }

    const getCartCount = () =>{
        let totalCount = 0;
        for (const items in cartItems){
            for (const item in cartItems[items]){
                try {
                    if(cartItems[items][item]>0){
                    totalCount += cartItems[items][item];
                    }
                }catch(error){
                    
                }
            }
        }
        return totalCount;
    }

    const updateQuantity = async (itemId,size,quantity) => {
        let cartData = structuredClone(cartItems);
        cartData[itemId][size] = quantity;
        setCartItems(cartData);

        if(token) {
            try {
                
                await axios.post(backendurl + '/api/cart/update', {itemId, size, quantity}, {headers: {token}});
            } catch (error) {
                console.log(error);
                toast.error(error.message);
                
            }
        }

    }

    const getCartAmount =  () => {
        let totalAmount  = 0;
        for(const items in cartItems){
            let itemInfo = products.find((product) => product._id === items);
            for (const item in cartItems[items]){
                try {
                    if(cartItems[items][item] > 0){
                        totalAmount += itemInfo.price * cartItems[items][item];
                    }
                    
                } catch (error) {
                    
                }
            }
        }
        return totalAmount;
    }

// show this is for connection frontend to backend
    const getProductsData = async () => {
        try {
            const response = await axios.get(backendurl + '/api/product/list'); 
            
            if(response.data.success){
                setProducts(response.data.products);

            }
            else{
                toast.error(response.data.message);
                 console.error("Error fetching products from backend:", response.data.message); 
            }
        } catch (error) {
            console.log(error);
             toast.error(error.response?.data?.message || "Failed to fetch products.");
             
        }
    }
    
    // this function use to show cart data if we refresh the page
    const getUserCart = async (token) => {
        try {
            const response = await axios.post(backendurl + '/api/cart/get',{}, { headers: { token } });
            if (response.data.success) {
                setCartItems(response.data.cartData);
            }
        } catch (error) {
             console.log(error);
             toast.error(error.message);
        }
    }


    useEffect(()=>{
        getProductsData();
    },[])


    useEffect(() => {
        if(!token && localStorage.getItem('token')){
            setToken(localStorage.getItem('token'));
            getUserCart(localStorage.getItem('token'));
        }
    },[]);

    const value = {
        products , currency , delivery_fee ,
        search, setSearch, showSearch, setShowSearch,
        cartItems, addToCart, setCartItems,
        getCartCount , updateQuantity,
        getCartAmount, navigate , backendurl, 
        setToken, token
    }
    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    )
}
export default ShopContextProvider;