import './App.css'
// React CRUD using JSONPlaceholder with Router
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Users from "./Components/Users";
import EditUser from "./Components/EditUser";
import CreateUser from "./Components/CreateUser"

function App() {


  return (
    <Router>
      <Routes>
        {/* Home page */}
        <Route path="/" element={<Users />} />
        
        {/* for Creating new user */}
        <Route path ="/create" element= {<CreateUser/>}/>

        {/* Edit user page */}
        <Route path="/edit/:id" element={<EditUser />} />
      </Routes>
    </Router>
  )
}

export default App
