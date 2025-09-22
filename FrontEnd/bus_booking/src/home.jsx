import { useLocation } from "react-router-dom";
import { useState , useEffect } from 'react'
import { useNavigate } from "react-router-dom";

function Home(){
    const location = useLocation();
    const userInfo = location.state?.userInfo || {};
    console.log(userInfo)
    const navigate = useNavigate()
    if(location.state?.userInfo == {}){
        navigate('/')
    }
    
    return (
        <>
            <h1>Home page</h1>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Fname</th>
                        <th>Lname</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        userInfo.map( u => (
                            <tr key={u.id}>
                                <td>{u.id}</td>
                                <td>{u.fname}</td>
                                <td>{u.lname}</td>
                            </tr>
                        ))
                    }
                    
                </tbody>
            </table>
        </>
    )
}

export default Home