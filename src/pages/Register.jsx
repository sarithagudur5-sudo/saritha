import React, { useState } from 'react'
import '../styles/register.css'
import axios from 'axios';

const Register = () => {
  let [name, setname] = useState("");
  let [email, setemail] = useState("");
  let [gender, setgender] = useState("");
  let [country, setcountry] = useState("");
  let [password, setpassword] = useState("");
  let [confirmpassword, setconfirmpassword] = useState("");

  let url = "http://localhost:5000/users";

  let data = {
    name,
    email,
    gender,
    country,
    password
  }
  let regname = / ^[a-zA-Z0-9]{3,16}$/
  let regemail = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/
  let regnumber = /^(\+91[\-\s]?)?[0]?(91)?[789]\d{9}$/
  let regpassword = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9])(?!.*\s).{8,15}$/


 const validation = ()=>{

    // all the fieldes are required
    if(!name || !email || !number || !password || !confirmpassword){
      alert("Please enter all the fields");
      return false;
    }

    // name validation
    if(!regname.test(name)){
      alert("Invalid Name");
      return false;
    }

    // email validation
      if(!regemail.test(email)){
      alert("Invalid email");
      return false;
    }

    // number validation
    if(!regnumber.test(number)){
      alert("Invalid number");
      return false;
    }

    // password validation
    if(!regpassword.test(password)){
      alert("Invalid password");
      return false;
    }

    // password and confirm password should be same
    if(password !== confirmpassword){
      alert("Password and confirm password should be same");
      return false;
    }



    return true;
  }

  const registeruser = (x) => {
    x.preventDefault();

    

    axios.post(url, data)
      .then(res => {
        alert("Register Successful");
      })
      .catch(err => {
        alert("Registration Failed");
      });
  };

  console.log(data);

  return (
    <div>
      <form onSubmit={registeruser}>

        <label>Name</label>
        <input
          type="text"
          onChange={x => setname(x.target.value)}
        />

        <label>Email</label>
        <input
          type="email"
          onChange={x => setemail(x.target.value)}
        />

        <label>Gender</label>

        <label>Male</label>
        <input
          type="radio"
          name="gender"
          value="Male"
          onChange={x => setgender(x.target.value)}
        />

        <label>Female</label>
        <input
          type="radio"
          name="gender"
          value="Female"
          onChange={x => setgender(x.target.value)}
        />

        <label>Others</label>
        <input
          type="radio"
          name="gender"
          value="Others"
          onChange={x => setgender(x.target.value)}
        />

        <label>Country</label>
        <select onChange={x => setcountry(x.target.value)}>
          <option value="">Select Country</option>
          <option value="India">India</option>
          <option value="USA">USA</option>
          <option value="France">France</option>
          <option value="Japan">Japan</option>
        </select>

        <label>Password</label>
        <input
          type="password"
          onChange={x => setpassword(x.target.value)}
        />

        <label>Confirm Password</label>
        <input
          type="password"
          onChange={x => setconfirmpassword(x.target.value)}
        />

        <button type="submit">Register</button>

      </form>
    </div>
  )
}

export default Register
