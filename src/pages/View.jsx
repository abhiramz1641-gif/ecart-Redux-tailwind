import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToWishlist } from '../redux/slices/wishlistSlice'
import { addToCart } from '../redux/slices/cartSlice'

const View = () => {
  const [product, setProduct] = useState(null)
  const [mainImage, setMainImage] = useState(null)
  const { id } = useParams()

  const dispatch = useDispatch()
  const userwishlist = useSelector(state => state.wishlistReducer)
  const userCart = useSelector(state => state.cartReducer)



  const handleWishlist = () => {

    const existingProduct = userwishlist?.find(item => item?.id == id)
    if (existingProduct) {
      alert("Product already exist")
    } else {
      dispatch(addToWishlist(product))
      alert("Product Added")
    }

  }


  const handleCart = () => {

    dispatch(addToCart(product))
    const existingProduct = userCart?.find(item => item?.id == id)
    if (existingProduct) {
      alert("Product quantity incremented...")
    } else {
      alert("Product added to cart")
    }

  }



  useEffect(() => {
    const allProductsRaw = sessionStorage.getItem('allProducts')
    if (!allProductsRaw) {
      setProduct(null)
      return
    }

    try {
      const allProducts = JSON.parse(allProductsRaw)
      const found = allProducts.find(p => String(p.id) === String(id))
      setProduct(found || null)
      setMainImage(found ? (found.thumbnail || found.image || found.images?.[0]) : null)
    } catch (err) {
      console.error('Failed to parse allProducts from sessionStorage', err)
      setProduct(null)
      setMainImage(null)
    }
  }, [id])

  return (
    <>
      <Header />
      <div className='flex flex-col mx-5'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-5 items-start py-10'>

          {product ? (
            <>
              <div className='flex flex-col items-center'>
                <img
                  width={350}
                  src={mainImage || 'https://via.placeholder.com/350'}
                  alt={product.title || 'product'}
                  className='object-cover rounded'
                />

                <div className='flex justify-between mt-5 w-full max-w-xs'>
                  <button onClick={handleWishlist} className='bg-blue-600 text-white p-2 rounded-2xl'>Add to Wishlist</button>
                  <button onClick={handleCart} className='bg-green-600 text-white p-2 rounded-2xl'>Add to cart</button>
                </div>
              </div>

              <div>
                <h3 className='font-bold'>PID: {product.id}</h3>
                <h1 className='font-bold text-3xl md:text-5xl my-4'>{product.title}</h1>
                <h2 className='font-bold text-red-500 text-xl mb-2'>${product.price ?? 'N/A'}</h2>
                <h4 className='font-semibold'>Brand: {product.brand ?? 'N/A'}</h4>
                <h4 className='font-semibold mb-4'>Category: {product.category ?? 'N/A'}</h4>
                <p>
                  <span className='font-bold'>Description: </span>
                  {product.description ?? 'No description available.'}
                </p>
                <h3 className='mt-6 mb-2 font-bold'>Client Reviews :</h3>
                {product?.reviews?.length > 0 ? (
                  product.reviews.map((r, i) => (
                    <div key={r?.id ?? i} className='shadow border rounded p-2 mb-2'>
                      <h5>
                        <span className='font-bold'>{r?.reviewerName ?? 'Anonymous'}</span>: {r?.comment ?? ''}
                      </h5>
                      <p>{r?.rating}⭐</p>
                    </div>
                  ))
                ) : (
                  <div className='text-red-600 font-bold'>No Reviews yet</div>
                )}
              </div>
            </>
          ) : (
            <div className='text-center col-span-2'>
              <p className='text-gray-600'>Product not found or still loading. Make sure sessionStorage contains "allProducts".</p>
            </div>
          )}

        </div>
      </div>
    </>
  )
}

export default View