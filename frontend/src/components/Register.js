import { useState } from "react";
import axios from "axios";
import "./styles.css";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    address: "",
    otp: ""
  });

  const [otpSent, setOtpSent] = useState(false);
  const [verified, setVerified] = useState(false);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendOtp = async () => {
    await axios.post("http://127.0.0.1:5000/send-otp", { email: form.email });
    alert("OTP sent to email (check terminal)");
    setOtpSent(true);
  };

  const verifyOtp = async () => {
    const res = await axios.post("http://127.0.0.1:5000/verify-otp", {
      email: form.email,
      otp: form.otp
    });

    if (res.data.status === "OTP verified") {
      alert("OTP Verified!");
      setVerified(true);
    }
  };

  const register = async () => {
    await axios.post("http://127.0.0.1:5000/register", form);
    alert("Registration Successful + Face Captured");
  };

  return (
    <div className="auth-card">
      <h2><b>SECURE IDENTITY REGISTRATION</b></h2>

      <input name="name" placeholder="Full Name" onChange={handleChange} />
      <input name="email" placeholder="Email" onChange={handleChange} />
      <input name="phone" placeholder="Phone Number" onChange={handleChange} />
      <input name="age" placeholder="Age" onChange={handleChange} />
      <input name="address" placeholder="Address" onChange={handleChange} />

      {!otpSent && <button onClick={sendOtp}>Send OTP</button>}

      {otpSent && !verified && (
        <>
          <input name="otp" placeholder="Enter OTP" onChange={handleChange} />
          <button onClick={verifyOtp}>Verify OTP</button>
        </>
      )}

      {verified && <button onClick={register}>Register + Capture Face</button>}
    </div>
  );
}
