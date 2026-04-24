import React from 'react'
import './Register.css'
import { useState } from 'react'
import { toast } from "react-toastify";
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { userRegister } from '../../redux_toolkit/userAuth';

const Register = () => {
     const [name , setName] = useState("")
     const [email , setEmail] = useState("")
     const [password , setPassword] = useState("")

    const { error} = useSelector((state) => state.userAuth)
    const dispatch = useDispatch();

    const navigate = useNavigate()

     const handleSubmit = async(e) => {
        e.preventDefault();

        if(!name || !email || !password) {
            return toast.error("Something Missing, please try again")
        }
        
        try{
            await dispatch(userRegister({name , email , password})).unwrap();
                navigate("/list");
        }catch(error) {
            toast.error(error || "Login failed");
        }
     }

  return (
    <div className="reg-body">
        <div className="reg-main">
            <form onSubmit={handleSubmit}>
                <h1>Register</h1>
            <div className="reg-input">
                <div className="reg-inp">
                    <label>Name</label>
                    <input 
                    value={name}
                    type='text'
                    onChange={(e) => setName(e.target.value)}
                    />
                </div>

                <div className="reg-inp">
                    <label>Email</label>
                    <input 
                    value={email}
                    type='text'
                    onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div className="reg-inp">
                    <label>Password</label>
                    <input 
                    value={password}
                    type='password'
                    onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
            </div>
            
            <div className="reg-button">
                <button type='submit'>Submit</button>
            </div>
            
                <div className="reg-text">
                <h2>Do You Have an Account <span onClick={() => navigate('/login')}>Sign In</span></h2>
                </div>
            </form>
        </div>
    </div>
  )
}

export default Register