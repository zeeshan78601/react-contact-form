import React from 'react'
import { useState } from 'react'

import './App.css'
const App = () => {
  const [name, setname] = useState('')
const [email, setemail] = useState('')
const [message, setmessage] = useState('')
const [submit, setsubmit] = useState(null)

const handleSubmit= (e)=>{
e.preventDefault()
if (name.trim().length < 3) {
    alert('Please enter a valid name (at least 3 characters)');
    return; // 🔁 stops here if name is invalid
  }

  if (!email.includes('@')) {
    alert('Please enter a valid email');
    return; // 🔁 stops here if email is invalid
  }
  setsubmit({
  name,
  email,
  message
})
}

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="container">
          <h1>Contact US</h1>
          <label> Enter a Name</label>
          <input type="text" value={name} onChange={(e)=>setname(e.target.value)}/>
          <label> Enter a Email</label>
          <input type="text" value={email}onChange={(e)=>setemail(e.target.value)}/>
          <label> Enter a Message</label>
          <textarea placeholder='enter any qurie' value={message} onChange={(e)=>setmessage(e.target.value)}></textarea>
        <button type='submit'>Submit</button>
        </div>
        </form>
{submit &&(
  <div className="output-box">
  <h3>Name:{name}</h3>
<h3>Email:{email}</h3>
<p>meeage:{message}</p>
</div>
)}
      
    </>
  )
}

export default App
