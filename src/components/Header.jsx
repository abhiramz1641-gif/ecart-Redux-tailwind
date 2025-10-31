import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { searchProduct } from '../redux/slices/productSlice'

const Header = ({insideHome,handleSearch}) => {

  const dispatch=useDispatch()

  const userwishlist=useSelector(state=>state.wishlistReducer)
  const userCart=useSelector(state=>state.cartReducer)



  return (
    <div>

      <div className=' w-full bg-violet-600 p-5 text-amber-50 flex justify-between'>
        <h1 className=' text-2xl'>Logo</h1>
        <div className=' flex gap-10 me-5 align-middle text-center items-center'>
          { insideHome && <input onChange={e=>dispatch(searchProduct(e.target.value.toLowerCase()))} className=' p-1 bg-white rounded-md text-black' placeholder=' Search' type="text" />}
          <Link to={'/wishlist'}><h4>Wishlist <span className=' bg-black text-white p-1 rounded-2xl'>{userwishlist.length}</span></h4></Link>
          <Link to={'/cart'}><h4>Cart <span className=' bg-black text-white p-1 rounded-2xl'>{userCart.length}</span></h4></Link>
        </div>
      </div>

    </div>
  )
}

export default Header