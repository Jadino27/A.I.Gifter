import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import axios from 'axios';
import { useRouter } from 'next/router';
import Cookies from 'js-cookie';


const Header = () => {

  const [user, setUser] = useState(null);
  const [mail, setMail] = useState(null);
  const [role, setRole] = useState(null);
  const router = useRouter();
  
  useEffect(() => {
    const userCookie = Cookies.get("user")
    const mailCookie = Cookies.get("mail")
    const roleCookie = Cookies.get("role")
    console.log("User cookie: " + userCookie);
    console.log("Mail cookie: " + mailCookie);
    console.log("Role cookie: " + roleCookie);
    if(userCookie && mailCookie && roleCookie)
    {
      setUser(JSON.parse(userCookie));
      setMail(JSON.parse(mailCookie));
      setRole(JSON.parse(roleCookie));

      console.log('User is logged in, although it may be a temporary guest account');
    } 
    else 
    {
      console.log('User is not logged in, providing tmporary guest access');
      // Set a cookie that expires in 7 days  
      Cookies.set('user', JSON.stringify('guest'+Math.floor(Math.random()*100000000)), { expires: 2 });
      Cookies.set('mail', JSON.stringify('guest'), { expires: 7 });
      Cookies.set('role', JSON.stringify('guest'), { expires: 7 });
    }
  }, []);

  const handleRegister = () => {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const data = { email: email, password: password };
    axios.post('/api/register', data)
    .then((response) => {
      console.log(response);
      // Set a cookie that expires in 7 days
      Cookies.set('user', JSON.stringify(response.data.data._id), { expires: 7 });
      Cookies.set('mail', JSON.stringify(response.data.data.email), { expires: 7 });
      Cookies.set('role', JSON.stringify(response.data.data.role), { expires: 7 });
      router.reload();
    })
    .catch((error) => {
      console.log(error);
    });
  }
  
  // test credentials
  // email: Allison68@yahoo.com
  // password:
  
  const handleLogin = () => {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const data = { email: email, password: password };
    axios.post('/api/login', data)
    .then((response) => {
      // Set a cookie that expires in 7 days
      Cookies.set('user', JSON.stringify(response.data.data._id), { expires: 7 });
      Cookies.set('mail', JSON.stringify(response.data.data.email), { expires: 7 });
      Cookies.set('role', JSON.stringify(response.data.data.role), { expires: 7 });
      router.reload();

      /*
      for (let key in response) //Debug miracle
      {
        console.log(`${key}: `, response.data[key]);
      }
      */
  
      console.log(response);
    })
    .catch((error) => {
      console.log(error);
    });
  }  

  const handleLogout = () => {
    Cookies.remove('user');
    setUser(null); // Update the state to reflect the user is logged out
    router.reload();
    router.push('/'); // Redirect to home page or login page
  };

  

  
  return (
    <>
      <header className='header'>
        
        <nav className="header-nav">
            <ul>
                <li>
                    <Link className={router.pathname == "/" ? "active" : "" } href="/"> Home </Link>
                </li>
                {role && role === 'admin' && (
                  <li>
                    <Link href="/admin">Admin</Link>
                  </li>
                )}
                <li>
                    <Link className={router.pathname == "/wishlists" ? "active" : "" } href="/wishlists"> Wishlists </Link>
                </li>
                {role && (role === 'customer' || role === 'admin' || role === 'advertiser') && (
                  <li>
                      <Link className={router.pathname == "/settings" ? "active" : "" } href="/settings"> Settings </Link>
                  </li>
                )}
                {role && role === 'customer' && (
                  <li>
                      <Link className={router.pathname == "/reservations" ? "active" : "" } href="/reservations"> Reservations </Link>
                  </li>
                )}
            </ul>
        </nav>
        <div className='header-auth'>{(user && role!='guest') ? (
            // Show user info and logout button if logged in
            <div>
              <span className='welcome-msg'>Welcome back, {mail}!</span>
              <button className='button' onClick={handleLogout}>Logout</button>
            </div>
          ) : (
            <div>
              <div className='auth-fields'>
                <input required={true} autofill="true" id="email" type="mail" placeholder="Email" /> 
                <input required={true} autofill="true" id="password" type="password" placeholder="Password" />
              </div>
              <div className='auth-buttons'>
                <button className='button' onClick = {handleLogin} >Login</button>
                <button className='button' onClick = {handleRegister} >Register</button>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
};


export default Header;
