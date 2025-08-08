import React, { useState } from 'react'

export default function Product() {
    const [counter,setCounter] = useState(0);

  return (
  <div className='text-center'>
    <div className='text-3xl font-bold mt-4'>Counter Value:{counter} </div>
    <button onClick={()=>setCounter(counter+1)} className='bg-blue-700 rounded-lg p-2 mt-4'>Increase Counter</button>
    {/* <button onClick={()=>setCounter(counter-1)} className='bg-blue-700 rounded-lg p-2 mt-4'>Decrease Counter</button> */}
  </div>
  )
}


export function DecreaseCounter() {
  const [count,decreaseCounter] = useState(10);

  return (
    <div className='text-center'>
      <div className='text-3xl font-bold mt-4'> Counter value:{count}</div>
      <button onClick={()=>decreaseCounter(count-1)} className='bg-blue-700 rounded-lg p-2 mt-4'>Decrease Counter</button>
    </div>
  )
}
