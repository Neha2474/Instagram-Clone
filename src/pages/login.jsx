import React from 'react'
import { Link } from 'react-router-dom'
import Logo from "../assets/instaLogo.jpg"
import Meta from "../assets/metaa.png"

const login = () => {
  return (
    <div className="container d-flex flex flex-col justify-content-center ms-5">
        <div className="row">
            <div className="col col-sm-4 col-md-8 my-5 log border rounded-3">
                <div className=" d-flex flex justify-content-center my-5">
                    <select className="bg-transparent text-secondary border-0">
                        <option>English (US)</option>
                        <option>Afrikaans</option>													
                        <option>Magyar</option>
                        <option>Nederlands</option>
                        <option>Dansk</option>
                        <option>Deutsch</option>
                        <option>English (UK)</option>
                        <option>Espanol</option>
                        <option>Romana</option>
                        <option>Filipino</option>
                        <option>Polski</option>
                        <option>Suomi</option>
                        <option>Hrvatski</option>
                        <option>Italiano</option>					
                    </select>
                </div>
                <div className=" d-flex flex justify-content-center my-5">
                    <img src={Logo}  className="imgg" alt="Insta logo" />
                </div>	 
                <div> 
                    <input type="text" placeholder='Username, email or mobile number' className="inp bg-transparent ms-3 border border-1 border-secondary rounded-4"/>
                    <input type="password" placeholder='Password' className="inp bg-transparent ms-3 my-2 border border-1 border-secondary rounded-4"/>
                    <button className="btn button bg-primary text-white border border-0 rounded-5 ms-3">Log in</button>
                </div>
                <div className="my-3 text-center mb-5">
                   {/*} <a href="#" className="text-white">Forgot Password?</a> */}
                    <Link to="/Password" className="text-white">Forgot Password?</Link> 
                </div>
                <div>
                    <Link to="/Create"><button className="btn button bg-transparent text-primary border border-1 border-primary rounded-5 ms-3 mt-5 ">Create new account
                    </button></Link>
                </div>
                <div className="d-flex flex flex-row justify-content-center align-items-center text-white my-2">
                    <img src={Meta}  className="meta mb-3" alt="Meta" />
                    <div><p>Meta</p></div>
                </div>	
            </div>
        </div>
    </div>
  )
}

export default login;
