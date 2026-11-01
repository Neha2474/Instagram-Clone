import React from 'react'
import {Link} from "react-router-dom"
import Arrow from "../assets/arrow.png"

const create = () => {
  return (
    <div className="container d-flex flex flex-col justify-content-center ms-5">
        <div className="row">
            <div className="col col-sm-8 my-5 mob border rounded-3">
                <Link to="/Login"><img src={Arrow} className="fbb ms-1 mt-4" alt="Arrow"/></Link>
                <div className="text-white mt-2">
                    <p style={{fontSize:"1.7em"}} className="mb-1">What's your mobile number?</p>
                    <p className="mb-0" style={{fontSize:"1em"}}>Enter your mobile number where you can be contacted. No one will see this on your profile.</p>
                </div>
                <div>
                    <input type="text" placeholder='Mobile number' className="inp2 bg-transparent w-100 mt-3 my-2 border border-2 border-secondary rounded-3"/>
                </div>	
                <div className="text-secondary">
                    <p>You may receive WhatsApp and SMS notifications from us for security and login purposes.</p>
                </div>
                <div>
                    <button className="btn button bg-primary text-white border border-0 rounded-5 w-100">Next</button>
                </div>
                <div className="pswrd ">
                    <button className="btn bg-transparent border border-secondary rounded-5 w-100 p-1 my-2 mb-5">
                        <Link to="/Email" className="text-white"><span style={{fontSize:"0.8em"}}>Sign up with email</span></Link>
                    </button>
                </div>
                <div className="d-flex flex flex-col justify-content-center m-3 mt-5">
                    <Link to="/Login">I already have an account</Link>
                </div>
            </div>
        </div>
    </div>
  )
}

export default create