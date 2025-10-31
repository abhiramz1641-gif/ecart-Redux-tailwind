import React from 'react'
import Header from '../components/Header'
import { useDispatch, useSelector } from 'react-redux'
import { removeWishlist } from '../redux/slices/wishlistSlice'
import { addToCart } from '../redux/slices/cartSlice'

const Wishlist = () => {

  const userwishlist = useSelector(state => state.wishlistReducer)
  const userCart = useSelector(state => state.cartReducer)


  const dispatch = useDispatch()

  const handleRemove = (id) => {

    dispatch(removeWishlist(id))

  }


  const handleCart = (product) => {

    console.log(userCart);

    dispatch(addToCart(product))
    const existingProduct = userCart.find(item => item?.id == product.id)
    if (existingProduct) {
      alert("Product quantity incremented...")
    } else {
      alert("Product added to cart")
    }

  }


  return (
    <div>
      <Header />
      <div style={{ paddingTop: '100px' }} className='px-5'>
        <h1 className='text-4xl font-bold text-center mb-5'>Wishlist</h1>
        <div className=' grid grid-cols-4 gap-4'>
          {userwishlist?.length > 0 ?

            userwishlist?.map(item => (

              <>
                <div key={item?.id} className="container px-4 mx-auto border rounded-2xl">
                  <div className="max-w-sm bg-white rounded-xl overflow-hidden shadow-lg mx-auto hover:shadow-2xl transition-shadow duration-300">
                    <img
                      className="w-full h-56 object-cover"
                      src={item?.thumbnail}
                      alt="Product"
                    />
                    <div className="p-4 text-center">
                      <h3 className="text-lg font-semibold mb-3">{item?.title}</h3>
                      <div className='flex justify-evenly mt-3'>
                        <button onClick={() => handleRemove(item.id)} className='text-xl'>
                          <i className="fa-solid fa-heart-circle-xmark text-red-600"></i>
                        </button>
                        <button onClick={() => handleCart(item)}>

                          <i className="fa-solid fa-cart-plus text-green-600"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </>

            ))

            :

            <div>
              <img src="https://i.pinimg.com/564x/f6/e4/64/f6e464230662e7fa4c6a4afb92631aed.jpg" alt="" />
              <h2>Wishlist empty</h2>
            </div>

          }
        </div>
      </div>
    </div>
  )
}

export default Wishlist