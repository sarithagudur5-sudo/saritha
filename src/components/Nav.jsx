import React from 'react'
import {Link} from 'react-router-dom'
import "../styles/Nav.css"
const Nav = () => {
  return (
    <nav>
         <Link to='/'>Home</Link>
        
        <Link to='/cart'>Cart</Link>
        <Link to='/kids'>Kids</Link>
        <Link to='/mens'>Mens</Link>
        <Link to='/womens'>Womens</Link>

          <Link to='/login'>
          <button>Login</button>
          </Link>
          <Link to='/register'>
          <button>Register</button>
          </Link>
    </nav>      
  );
};

export default Nav;
