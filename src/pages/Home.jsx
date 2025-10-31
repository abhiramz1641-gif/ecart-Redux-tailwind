import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProduct } from '../redux/slices/productSlice'

const Home = () => {

  // const [p, setP] = useState([])
  // const [search, setSearch] = useState(false)
  const dispatch = useDispatch()
  const { allProducts, loading, errmsg } = useSelector(state => state.productReducer)


  // paging
  const [currentPage,setCurrentPage]=useState(1)
  const productPerPage=8
  const totalPages=Math.ceil(allProducts?.length / productPerPage)
  const currentPagelastIndex=currentPage * productPerPage
  const currentPageFirstIndex=currentPagelastIndex-productPerPage
  const visibleProducts=allProducts?.slice(currentPageFirstIndex,currentPagelastIndex)


  const navigateNext=()=>{
    if(currentPage!=totalPages){
      setCurrentPage(currentPage+1)
    }
  }

  const navigateBack=()=>{
    if(currentPage!=1){
      setCurrentPage(currentPage-1)
    }
  }




  useEffect(() => {
    dispatch(fetchProduct())
    // setSearch(false)
  }, [dispatch])


// Np slice method
  // const handleSearch = (item) => {
  //   if (item.length > 0) {
  //     setSearch(true)
  //     const newArr = sessionStorage.getItem("allProducts")
  //     const products = JSON.parse(newArr)
  //     console.log(products);
  //     console.log(item);
  //     // const arr=products.map(i=>i.title)
  //     console.log(products.filter(e => e.title.toLowerCase().startsWith(item.toLowerCase())));
  //     const arr = products.filter(e => e.title.toLowerCase().startsWith(item.toLowerCase()))
  //     setP(arr)
  //   }
  //   else{
  //     setSearch(false)
  //   }
  // }


  return (
    <div>
      <Header insideHome={true} />
      <div style={{ paddingTop: '100px' }} className="container px-4 mx-auto py-4">

        {
          //No slice method
          // search == true ? (
            
          //     p?.length>0?(
          //       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          //       {p.map(item => (
          //         <div key={item.id} className=" border w-72 h-96 p-5 max-w-sm bg-white rounded-xl overflow-hidden shadow-lg mx-auto hover:shadow-2xl transition-shadow duration-300">
          //           <img
          //             className="w-full h-48 object-cover"
          //             src={item.thumbnail}
          //             alt={item.title}
          //           />
          //           <div className="p-4 text-center">
          //             <h3 className="text-lg font-semibold mb-3">{item.title}</h3>
          //             <Link
          //               to={`/${item.id}/view`}
          //               className="bg-violet-500 hover:bg-violet-600 text-white px-4 py-2 rounded-lg inline-block transition duration-200"
          //             >
          //               View More
          //             </Link>
          //           </div>
          //         </div>
          //       ))}
          //     </div>
          //     ):
          //     (
          //       <div className=' grid justify-center text-center'>
          //           <h1 className=' text-red-600 text-3xl font-bold'>No such items found !!!</h1>
          //           <img className=' w-72' src="https://img.freepik.com/premium-vector/vector-illustration-about-concept-no-items-found-no-results-found_675567-6643.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
          //       </div>
          //     )
            
          // ) :
            loading ? (
              <div className="flex justify-center items-center">
                <img
                  className="w-16 h-16"
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnFhyAO-DWi8KFbOaTi3C-roMDcQ9aHO1xBQ&s"
                  alt="loading"
                />
              </div>
            ) : errmsg ? (
              <div className="text-center text-red-600">
                <h1>{errmsg}</h1>
              </div>
            ) : allProducts?.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {visibleProducts.map(item => (
                  <div key={item.id} className=" border w-72 h-96 p-5 max-w-sm bg-white rounded-xl overflow-hidden shadow-lg mx-auto hover:shadow-2xl transition-shadow duration-300">
                    <img
                      className="w-full h-48 object-cover"
                      src={item.thumbnail}
                      alt={item.title}
                    />
                    <div className="p-4 text-center">
                      <h3 className="text-lg font-semibold mb-3">{item.title}</h3>
                      <Link
                        to={`/${item.id}/view`}
                        className="bg-violet-500 hover:bg-violet-600 text-white px-4 py-2 rounded-lg inline-block transition duration-200"
                      >
                        View More
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center text-red-600">
                <h1>Products Not Found</h1>
              </div>
            )

        }
      </div>
      <div className=' mt-10 text-center w-full'>
        <span onClick={navigateBack} className=' border rounded-xl p-1 me-2'><i className='fa-solid fa-backward'></i></span>
        <span>{currentPage} of {totalPages}</span>
        <span onClick={navigateNext} className=' border rounded-xl p-1 ms-2'><i className=' fa-solid fa-forward'></i></span>
      </div>
    </div>
  )
}

export default Home