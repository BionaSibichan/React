import React from 'react'
import { Link } from 'react-router-dom'
import {useTheme} from "../ThemeContext" 
function StudentCard(props) {
    const {theme,setTheme} = useTheme();
  return (
    <div className={`card ${theme}`}>
        <img src={props.profile} alt="Profile" style={{width:"200px",height:"auto"}} />
        <h4> {props.name}</h4>
        <p>Phone:{props.phone}</p>
        <p>Address:{props.address}</p>
        <p>DOB:{props.dob}</p>
        <p>Course:{props.course}</p>
        <Link to={`/studentdetails/${props.id}`}>View Details</Link>
      
    </div>

  )
}

export default StudentCard