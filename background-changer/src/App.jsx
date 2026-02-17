import { useState } from 'react'

import './App.css'

function App() {
  const [color, setColor] = useState("pink")

  return (
    <>
      <div className="w-full h-screen duration-150"
      style = {{backgroundColor : color}}
      >
        <div className='fixed flex flex-wrap inset-x-2 py-1 top-14 justify-center'>
          <div className='flex flex-wrap gap-4 justify-center rounded-4xl px-3 py-2 shadow-2xl'
          style={{backgroundColor: 'white'}}>
            <button 
            onClick={()=> {setColor("red")}}
            className='rounded-full justify-center px-3 py-1 bg-red-600 text-white shadow-xl'>
              Red
            </button>

            <button 
            onClick={()=>{setColor("black")}}
            className='rounded-full justify-center px-3 py-1 bg-black text-white shadow-xl'>
              Black
            </button>

            <button 
            onClick={()=>{setColor("white")}}
            className='rounded-full justify-center px-3 py-1 bg-white text-black shadow-xl'>
              White
            </button>

            <button 
            onClick={()=>{setColor("yellow")}}
            className='rounded-full justify-center px-3 py-1 bg-yellow-400 text-white shadow-xl'>
              Yellow
            </button>

            <button 
            onClick={()=>{setColor("purple")}}
            className='rounded-full justify-center px-3 py-1 bg-purple-500 text-white shadow-xl'>
              Purple
            </button>

            <button 
            onClick={()=>{setColor("blue")}}
            className='rounded-full justify-center px-3 py-1 bg-blue-00 text-white shadow-xl'>
              Blue
            </button>

            <button 
            onClick={()=>{setColor("pink")}}
            className='rounded-full justify-center px-3 py-1 bg-pink-300 text-white shadow-xl'>
              Pink
            </button>
          </div>
          
        </div>
        
      </div>
    </>
  )
}

export default App
