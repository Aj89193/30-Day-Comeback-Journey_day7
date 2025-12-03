import React, { useRef } from 'react'

const FocusInput = () => {

  const InputRef=useRef(null);

  const handleFocus=()=>{
    InputRef.current.focus();
  }
  return (
    <div>
      <h2>Using UseRef</h2>
      <input type='text' ref={InputRef} name='text'/>
      <button onClick={handleFocus}>Focus Input</button>
      <br/>
      <hr/>
    </div>
  )
}

export default FocusInput