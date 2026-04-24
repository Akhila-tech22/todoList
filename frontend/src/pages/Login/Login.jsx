import React from 'react'
import './Login.css'
import { useState } from 'react'
import {toast} from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { userLogin } from '../../redux_toolkit/userAuth'
const Login = () => {

    const [email , setEmail] = useState("")
    const [password , setPassword] = useState("")
    const navigate = useNavigate();

    const dispatch = useDispatch();
    const handleSub = async (e) => {
        e.preventDefault();
        if(!email || !password) {
            toast.error("Something Missing")
        }
        try{
            await dispatch(userLogin({email , password})).unwrap();
            navigate('/list')
        }catch(err){
              toast.error(err || "Login failed");
        }
    }

  return (
    <div className="login">

            <div className="log-main">
            <h1>Login</h1>
            <div className="log-input">
                <div className="log-div">
                    <label>Email</label>
                    <input 
                    type='text'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div className="log-div">
                    <label>Password</label>
                    <input 
                    type='password'
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
            </div>

            <div className="log-btn">
                <button onClick={handleSub}>Submit</button>
            </div>
            <div className="log-text">
                <h2>Create an account ? <span onClick={() => navigate('/register')}>Sign Up</span></h2>
            </div>
        </div>

    
    </div>



  )
}

export default Login