import { Routes, Route } from "react-router-dom";
import AdminDashboard from "../Components/Pages/AdminDashboard";
import ProtectedRoute from "../Components/Pages/ProtectedRoute";
import Login from "../Components/Pages/Login";
import Feed from "../Components/Pages/Feed";
import AdminRoute from "../Components/Pages/AdminRoute";
import CreatePost from "../Components/Pages/CreatePost";
import Navbar from "../Components/Global/Navbar";
import UserDashboard from "../Components/Pages/UserDashboard";
import MyPosts from "../Components/Pages/MyPosts";
import Register from "../Components/Pages/Register";
import ForgotPassword from "../Components/Pages/ForgotPassword.jsx";
import ResetPassword from "../Components/Pages/ResetPassword";
import Home from "../Components/Pages/HomePage";
import UserProfile from "../Components/Pages/UserProfile";



function App() {
  
  return (
    <>
    <Routes>

      {/* <Route path="/navbar" element={<Navbar/>}/> */}
      {/* <Route path="/" element={<Login/>}/> */}
      <Route path="/login" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/forgot-password" element={<ForgotPassword/>}/>
      <Route path="/reset-password/:token" element={<ResetPassword/>}/>

      <Route path="/" element={<ProtectedRoute><UserDashboard/></ProtectedRoute>}>
      <Route index element={<Home/>}/>
      <Route path="home" element={<Home/>} />
      <Route path="feed" element={<Feed/>}/>
      <Route path="create" element={<CreatePost/>}/>
      <Route path="myposts" element={<MyPosts/>}/>
      <Route path="/profile/:username" element={<UserProfile/>}/>
      
      </Route>


      <Route path="/admin" element={
        <ProtectedRoute>
          <AdminRoute><AdminDashboard/></AdminRoute>
        </ProtectedRoute>
      }/>

      <Route path="/create" element={<ProtectedRoute><CreatePost/></ProtectedRoute>}/>

    </Routes>
      
    </>
  )
}

export default App;
