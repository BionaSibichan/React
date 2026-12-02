import Allstudent from "./pages/AllStudents";
import Navbar from "./components/Navbar";
import { Route, Routes } from "react-router-dom";
import StudentDetails from "./pages/StudentDetails";
import Counter from "./components/Counter";

function App() {
    return (
        <div>
            <Navbar />
            <Routes>
        <Route path="/allstudents" element={<Allstudent/>}/>
        <Route path="/studentdetails/:id" element={<StudentDetails/>}/>
        
        </Routes>
        <Counter/>
        </div>
        
    );
}

export default App;