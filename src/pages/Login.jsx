import '../styles/login.css'
import React, { useState } from 'react'
import axios from 'axios'

const Login = () => {

  let [Eemail,setemail]=useState("");
  let [password,setpassword]=useState("");

  let url= "http://localhost:5000/users";
  let data={
    email,
    password,
  }
   const loginuser = (x) => {
    x.preventDefault();


    axios.get(url)
      .then(res => {
        console.log(res.data);

        let user=res.data.find((x)=>{x.email === Eemail && x.password === Epassword})
      })
      .catch(err => {
        alert("Login failed")
       
      });
  };
  console.log(data);
  return (

    <div>
       <form action="" onSubmit={loginuser}>
      <label htmlFor="">email</label>
      <input type="email" onChange={x=>setemail(x.target.value)} />
      <label htmlFor="">Password</label>
      <input type="password" onChange={x=>setpassword(x.target.value)}/>
      <button type="submit">Login</button>
    </form>
  

    </div>
  )
}

export default Login
