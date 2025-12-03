import React, { useState } from 'react'

const ToggleMessage = () => {
  const[toggle,setToogle]=useState(false);



  return (
    
    <div>
      <h2>Using UseState</h2>
      <button onClick={()=>setToogle((prev)=> !prev)}>{toggle?<p>Hide</p>:<p>Show</p>}</button>
      {toggle && <p>These message is toggling</p>}
      <hr/>
    </div>
  )
}

export default ToggleMessage