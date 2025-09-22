import { useState , useEffect } from 'react'
import { useNavigate } from "react-router-dom";
import axios from "axios";
import loginStyle from './Login_style.module.css'

function LoginPage() {
  const [user , setUser] = useState({
    ID:"",
    Passwd:""
  })
  
  const [isShow, setIsShow] = useState(false);

  const navigate = useNavigate();
  
  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleChecked = () => {
    setIsShow(prev => !prev);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try{
      const res = await axios.post("http://localhost:5000/login", user);
      localStorage.setItem('token', user.ID)
      navigate("/", { replace: true , state: { userInfo : res.data.userInfo } });
    }catch (err) {
      if (err.response) {
        alert(err.response.data.message); 
      } else {
        alert("Network error or server not responding");
      }
      console.error(err);
    }
  };

  

  return (
    <>
    <div className={loginStyle['Page']}>
        <form className={loginStyle['Form_Login']} onSubmit={handleSubmit}>
          <h1>Login</h1>
          <input id="username" type="text" placeholder="Username" name="ID" value={user.ID} onChange={handleChange} required></input>
          <br />
          <label className={loginStyle['input-password']}>
            <input id="password"type={isShow?"text":"password"} placeholder="Password" name="Passwd" value={user.Passwd} onChange={handleChange} required/>
            <ion-icon
              name={isShow ? 'eye-off-outline' : 'eye-outline'} onClick={handleChecked}
              style={{
                cursor: 'pointer',
                Size: '20px',
              }}/>
          </label>
          <button className={loginStyle['buttonsignin']} type="submit">Sign in</button>

        </form>
      </div>

    </>   
  )
}

export default LoginPage
