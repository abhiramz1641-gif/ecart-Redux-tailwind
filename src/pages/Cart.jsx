import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { deleteCart, deleteProduct, quantityDecrement, quantityIncrement } from '../redux/slices/cartSlice'

const Cart = () => {

  const [total,setTotal]=useState(0)

  const userCart = useSelector(state => state.cartReducer)
  const nav=useNavigate()

  const disp=useDispatch()

  const decrementQ=(id)=>{

    const existingProduct = userCart.find(item => item.id == id)
    if(existingProduct.quantity==1){
      disp(deleteProduct(id))
    }else{
      disp(quantityDecrement(id))
    }

  }

  const deleteFull=()=>{

    alert("Cart items will be deleted...")
    disp(deleteCart())

  }


  const handleCheckout=()=>{

    disp(deleteCart())
    alert("Order confirmed , THANK YOU for shopping")
    nav('/')

  }

  // const calcTotal=()=>{
  //   const t=userCart.reduce((a,b)=>a+b.totalPrice,0)
  //   parseFloat(t.toFixed(2))
  //   return t

  // }

useEffect(()=>{

  if(userCart?.length>0){

    const t=userCart.map(item=>item.totalPrice).reduce((a,b)=>a+b)
    setTotal(parseFloat(t.toFixed(2)))

  }
  else{
    setTotal(0)
  }

},[userCart])




  return (
    <>
      <Header />
      <div style={{ paddingTop: '100px' }} className='px-5'>
        <h1 className='text-5xl font-bold text-blue-600'> cart summary </h1>
        <div className='grid grid-cols-3 gap-4 mt-5'>
          <div className='col-span-2 border rounded p-5 shadow'>
            <table className='table-auto w-full'>
              <thead>
                <tr>
                  <th className='font-semibold'>#</th>
                  <th className='font-semibold'>Name</th>
                  <th className='font-semibold'>Image</th>
                  <th className='font-semibold'>Quantity</th>
                  <th className='font-semibold'>Price</th>
                  <th className='font-semibold'>.......</th>
                </tr>
              </thead>
              <tbody>
                {
                  userCart.length > 0 ?

                    userCart.map((item,index) => (
                      
                      <tr key={item.id}>
                        <td className=' text-center'>{index+1}</td>
                        <td className=' text-center'>{item.title}</td>
                        <td className=' flex justify-center content-center'><img width={'70px'} src={item.thumbnail} alt="" /></td>
                        <td>
                          <div className='flex items-center justify-center'>
                            <button onClick={()=>decrementQ(item.id)} style={{height:"20px",width:"20px"}} className=' border rounded flex items-center justify-center'>-</button>
                            <input value={item.quantity} style={{ width: "50px" }} type="text" className='border rounded p-1 m-2 text-center' />
                            <button onClick={()=>disp(quantityIncrement(item.id))} style={{height:"20px",width:"20px"}} className='border rounded flex items-center justify-center'>+</button>
                          </div>
                        </td>
                        <td className=' text-center'>{item.totalPrice}</td>
                        <td className=' text-center'><button onClick={()=>disp(deleteProduct(item.id))} ><i className="fa-solid fa-trash text-red-800" ></i></button></td>
                      </tr>

                    ))

                    :
                    <tr>
                      <td colSpan={6} rowSpan={3} className=' text-center pt-10'>No Product Added</td>
                    </tr>

                }
              </tbody>
            </table>
            <div className='float-right mt-5 ms-2'>
              <button onClick={deleteFull} className='bg-red-500 rounded p-2 text-white'>empty cart</button>
              <Link to={'/'} ><button className='bg-blue-600 ms-3 rounded p-2 text-white'>shop More</button></Link>
            </div>
          </div>

          <div className='col-span-1'>
            <div className='border rounded shadow p-5'>
              <h2 className='text-2xl font-bold my-4'>Total Amount: <span className='text-red-600'>${total}</span></h2>
              <button onClick={handleCheckout} className=' bg-green-600 rounded p-2 text-white w-full mt-4 mb-3'>Checl Out</button>

            </div>
          </div>


        </div>
      </div>
    </>
  )
}

export default Cart