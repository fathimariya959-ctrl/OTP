import axios from 'axios';
import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';

const VerifyOtp = () => {
    const [otp,setOtp] = useState("");
    const location = useLocation();
    const navigate = useNavigate();

    // Email recieved from login page 
    const email= location.state?.email;

    // if usef opens this page directly , redirect back to login 
    if (!email){
        navigate("/");
    }
const handleVerifyotp = async () => {
    try {
        await axios.post("http://localhost:5000/api/verify-otp",{
            email,
            otp,
        });

        alert("OTP Vertifed");

        //navigate to react password page 
        navigate("/reset-password",{state:{email}});

    } catch (error) {
        console.error("OTP vertication failed",error);
        alert("Invalid or expired OTP ")
    }
};

  return (
    <div>
      <h2>Verify OTP</h2>
      <p>enter the OTP sent to <b>{email}</b></p>
    
    <input 
    placeholder='Enter OTP'
    value={otp}
    onChange={(e)=> setOtp(e.target.value)}
    />
    <br></br>
<button onClick={handleVerifyotp}>Verify OTP</button>
    </div>
  )
}

export default VerifyOtp;
