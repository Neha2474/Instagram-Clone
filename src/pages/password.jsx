import React from 'react'
import {Link} from "react-router-dom"
import Fb from "../assets/fb.png"
import Arrow from "../assets/arrow.png"

const password = () => {
  return (
    <div className="container d-flex flex flex-col justify-content-center ms-5">
        <div className="row">
                <div className="col col-sm-8 my-5 pass border rounded-3">
                    <Link to="/Login"><img src={Arrow}  className="fbb ms-1 mt-4" alt="Arrow"/></Link>
                    <div className="text-white mt-2">
                        <p style={{fontSize:"2em"}} className="mb-1">Find your account</p>
                        <p className="mb-0" style={{fontSize:"1.2em"}}>Enter your email or username.</p>
                        <Link to="#">Can't reset your passwrord?</Link>
                    </div>
                    <div>
                        <input type="text" placeholder='Email or username' className="inp2 bg-transparent w-100 mt-3 my-2 border border-2 border-secondary rounded-3"/>
                    </div>	
                    <div className="text-secondary">
                        <p>You may receive WhatsApp and SMS notifications from us for security and login purposes.</p>
                    </div>
                    <div>
                        <button className="btn button bg-primary text-white border border-0 rounded-5 w-100">Continue</button>
                    </div>
                    <div className="d-flex flex flex-col justify-content-center my-3">
                        <Link to="/Mobile"><p className="text-white">Search by mobile number instead</p></Link>
                    </div>
                    <div className="hr">
                        <hr className="text-light " />
                        <div className="bg-dark d-flex flex flex-col justify-content-center">
                            <p className=" divv text-white p-1 border border-0 rounded-5">OR</p>
                        </div>
                    </div>
                    <div className="pswrd">
                        <button className="btn bg-transparent text-white border border-secondary rounded-5 w-100 p-0">
                            <img src={Fb}  className="fbb me-1" alt="Facebook"/><span style={{fontSize:"0.7em"}}>Log in with Facebook</span>
                        </button>
                    </div>
                </div>
        </div>
    </div>
  )
}

export default password
