import { useState, useCallback, useEffect, useRef } from 'react'
// import './App.css'

function App() {
  const[length, setLength] = useState(8)
  const[numberAllowed , setNumberAllowed] = useState(false)
  const[character , setCharacter] = useState(false)
  const[password , setPassword] = useState("")

  //useref hook

  const passwordRef = useRef(null)

  const generatePassword = useCallback(
    () => {
      let pass = ""
      let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
      if(numberAllowed) str += "0123456789"
      if(character) str+="!@#$^&"

      for(let i =1; i<=length ; i++){
        const char = Math.floor(Math.random()*str.length +1)
        pass += str.charAt(char)
      }

      setPassword(pass)
    } 
    , [length , numberAllowed , character , setPassword])

  const copyPasswordToClipboard = useCallback(()=>{
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  },[password])

  useEffect(()=>{generatePassword()},[length, numberAllowed, character, generatePassword])

  return (
    <>
      
      <div className='w-full max-w-md mx-auto rounded-lg justify-center items-center px-5 py-3 my-15 text-red-600 bg-gray-400'>
        <h1 className=' text-black  justify-center text-center py-4 text-2xl mb-4 '> Password Generator</h1>
        <div className='rounded flex overflow-hidden mb-4 shadow-lg'> 
          <input 
            type="text" 
            value={password}
            placeholder='Password'
            className='w-full px-4 py-1 text-gray-700 bg-gray-200 focus:outline-none'
            readOnly 
            ref={passwordRef}
          />
          <button 
          onClick={copyPasswordToClipboard}
          className='bg-blue-600 px-3 py-1 text-white shrink-0 '>Copy</button>
        </div>
        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input 
            type="range" 
            value={length}
            min={8}
            max={50}
            className='cursor-pointer'
            onChange={(e)=>{setLength(e.target.value)}}
            />
            <label >length:{length}</label>
          </div>
          <div className='flex items-center gap-x-2'>
            <input 
            type="checkbox" 
            defaultChecked={numberAllowed}
            id="numberInput"
            onChange={()=> {setNumberAllowed((prev) => (!prev))}}
            />
            <label htmlFor='numberInput'> Numbers</label>
          </div>
          <div className='flex items-center gap-x-2'>
            <input 
            type="checkbox"
            defaultChecked ={character}
            id="characterInput"
            onChange={()=>{setCharacter((prev)=>(!prev))}} 
            />
            <label htmlFor="characterInput"> Characters</label>
          </div>
        </div>
      </div>
      

    </>
  )
}

export default App
