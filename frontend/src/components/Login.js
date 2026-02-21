import axios from "axios";
import "./styles.css";

export default function Login() {

  const faceLogin = async () => {
    const res = await axios.get("http://127.0.0.1:5000/face-login");
    alert(res.data.status);
  };

  return (
    <div className="auth-card">
      <h2>Secure AI Face Login</h2>
      <button onClick={faceLogin}>Scan Face</button>
    </div>
  );
}
