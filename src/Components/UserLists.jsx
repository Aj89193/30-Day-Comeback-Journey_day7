import React, { useEffect, useState } from 'react'

const UserLists = () => {
    const [user, setUser] = useState([
  {
    name: '',
    email: ''
  }
]);

    const [error,setError]=useState('');
    const [loading,setLoading]=useState(false);
    useEffect(()=>{
        
            const fetchUsers= async()=>{
                try{
                const fetchUser=await fetch('https://jsonplaceholder.typicode.com/users');
                const users=await fetchUser.json();
                
               setUser(users.map(user=>({
                name:user.name,
                email:user.email
               })))
                setError(false);
               
                setLoading(false)
            }catch(error){
                setError(true);
                setLoading(true);
                console.error(error);
            }

            }
            fetchUsers();
    },[])
  return (
    <div>
      <h2>Using UseEffect</h2>
      {loading && <div> ............ loaaaaaddddding </div>}
    { error && <div> Error : {error} </div>}
        {
         user && user.map((each,index)=>(
          <div key={index}>
            <h4>{each.name} -- {each.email}</h4>

             </div>
         ))
        }
        <hr/>
    </div>
  )
}

export default UserLists