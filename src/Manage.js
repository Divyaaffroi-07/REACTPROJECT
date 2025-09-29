import React, { lazy, Suspense } from 'react';
import { BrowserRouter,Route ,Routes,Link} from "react-router-dom"
// import HomePage from './Context/HomePage';
// import LoginPage from './Context/LoginPage';
// import RegisterPage from './Context/RegisterPage';
const HomePage=lazy(()=>import("./HomePage"))
const LoginPage=lazy(()=>import("./LoginPage"))
const RegisterPage=lazy(()=>import("./RegisterPage"))
const Manage = () => {
  return (
    <>
    <BrowserRouter>
    <Suspense fallback={<h1>Loading.....</h1>}>
    <nav>
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
    </nav>
    <Routes>
        <Route path='/' element={<HomePage/>}></Route>
        <Route path='/login' element={<LoginPage/>}></Route>
        <Route path='/register' element={<RegisterPage/>}></Route>
    </Routes>
    </Suspense>
    </BrowserRouter>

    
    </>
  );
}

export default Manage;
