import React, { useState , useEffect } from "react";
import { Link , useLocation , useNavigate} from "react-router-dom";
import './navbar.css'
import axios from "axios";

function Navbar(){
    const [isOpen, setIsOpen] = useState(false);

    const toggleSidebar = () => setIsOpen(!isOpen);



    const location = useLocation(); 
    const navigator = useNavigate()
    
    const [userInfo,setUserInfo] = useState({});
    const [permission,setPermission] = useState([]);

    useEffect(() => {
        if (location.state?.userInfo) {
            localStorage.setItem("userInfo", JSON.stringify(location.state.userInfo));
            setUserInfo(location.state.userInfo);
        } else {
            const storedUser = localStorage.getItem("userInfo");
            if (storedUser) setUserInfo(JSON.parse(storedUser));
        }
    }, [location.state]);

    const handleLogout = () => {
        setIsOpen(false)
        localStorage.clear()
        setUserInfo({});
        navigator("/",{state: {}}); 
    };

    useEffect(() => {
    const perid = userInfo[0]?.perid;

    if (!perid) return;


    axios
        .post("http://localhost:5000/navbar", { perid })
        .then((res) => {
            setPermission(res.data.data);
        })
        .catch((err) => {
            console.log("API error:", err);
        });
    }, [userInfo]);

    const linkToPage = (id)=>{
        switch(id){
            case '01' :
                return '/ManageEmp';
            
            case '02':
                return '/Route';

            case '03' :
                return '/Booking';
            
            case '04':
                return '/BookingPage';

            case '05' :
                return '/History';
            
            case '06':
                return '/ManageRouteTime';

            case '07' :
                return '/ManageRoute';
            
            case '08':
                return '/ManageWorkDriver';

            case '09' :
                return '/Profile';
            
            case '10':
                return '/DriverWork';

            case '11' :
                return '/QrCode';

        }
    }


    return (
        <>
            <nav className="navbar">
                <div className="logo">Gather together</div>
                <ul className="nav-right">
                <Link to="/"><li>หน้าหลัก</li></Link>
                {
                    userInfo[0]
                    ? <li className="dropdown" onClick={toggleSidebar}>
                        {userInfo[0].fname} <span className="arrow">{isOpen ? "▲" : "▼"}</span>
                        </li>
                    : <Link to="/login"><button className='signin-btn'>SIGN IN</button></Link>
                }
                </ul>
            </nav>

            {isOpen && <div className="overlay" onClick={toggleSidebar}></div>}

            <div className={`sidebar ${isOpen ? "open" : ""}`}>
                <ul>
                {
                    permission?.map(p => (
                        <Link to={linkToPage(p.ID)}><li key={p.ID}>{p.NAME}</li></Link>
                    ))
                }
                </ul>
                <div className="logout-btn" onClick={handleLogout}>ออกจากระบบ</div>
            </div>
        </>
    )
}

export default Navbar