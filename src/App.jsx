
import { useState } from 'react'
import './App.css'

function App() {

  const[price,setPrice]=useState("")
  const[discount,setDiscount] = useState("")
  const[final,setFinal]=useState("")

  const calculatePrice = ()=>{
    if( price && discount){
      const result = price - ( price * discount ) / 100
      setFinal(result)
    }
  }


  return (
    <>
       <div className="flex items-center justify-center min-h-screen img ">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-96">
        <h1 className='text-2xl text-center text-blue-800 font-bold'>Discount Calculator</h1>
        <div className='my-5'>
          <label className='font-bold text-blue-900' htmlFor="">Enter Price :</label>
          <input onChange={(e)=>setPrice(e.target.value)} className='w-full p-2 border rounded' type="number" placeholder='Enter price'/>
        </div>

        <div className='my-5'>
          <label className='font-bold text-blue-900' htmlFor="">Discount % :</label>
          <input  onChange={(e)=>setDiscount(e.target.value)}  className='w-full p-2 border rounded' type="number" placeholder='discount'/>
          <button onClick={calculatePrice} className="my-4 w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2 rounded-lg">Calculate</button>
        </div>

         {/* result */}
         <p className="m-5 text-center text-xl font-bold text-blue-900">The Price is: {final} Rs</p>

        </div>
      </div>
    </>
  )
}

export default App
