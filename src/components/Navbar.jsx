
import {Link} from "react-router-dom"
import {useContext} from "react"
import UserContext from "../UserContent"
import {useTheme} from "../ThemeContext"
function Navbar(){
    const {theme,setTheme} = useTheme();
    const username = useContext(UserContext)
    return(
        <nav>
            <ul>
                <li><Link to="/">HOME</Link></li>
                <li>CONTACT</li>
                <li>ABOUT</li>
                <li><Link to ='/register'>Register</Link></li>
                <li><Link to='/login'>Login</Link></li>
                <li><Link to='/allstudents'>All students</Link></li>

            </ul>
             {theme}<br/>
            {username}
            <button onClick={()=>setTheme(theme==="light"?"dark":"light")}>Change Theme</button>
        </nav>
    )
}
export default Navbar