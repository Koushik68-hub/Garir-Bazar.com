import React from 'react'
import { useEffect,useState } from 'react'

const APICall = () => {
    const [users,setUsers] = useState([]);

    useEffect(() => {
        const fetchUsers= async () => {
            const call = await fetch("https://jsonplaceholder.typicode.com/users")
            const data = await call.json();
            setUsers(data)
        }
        fetchUsers()
    },[])

    console.log(users)

  return (
    <div className='grid grid-cols-2 my-10 gap-4 xl:grid-cols-4'>
        {users.map((user) => (
            <div key={user.id} className="grid grid-cols-1  border-[2px] border-green-400 p-3 text-center">
                <h1 className="text-lg font-semibold text-red-600">Name: {user.name}</h1>
                <p>UserName: {user.username}</p>
                <p>Email: {user.email}</p>
                <p>Address: {user.address.street}</p>
                <p>Phone: {user.phone}</p>
                <p>Web: {user.website}</p>

            </div>
        ))}
      
    </div>
  )
}

export default APICall
