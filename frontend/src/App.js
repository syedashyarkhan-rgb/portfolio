// import logo from './logo.svg';
import About from './About';
import './App.css';
import Education from './Education';
import Experience from './Experience';
import Home from './Home';
import { BrowserRouter as Router,Routes, Route } from 'react-router-dom';
import Service from './Service';
import Portfolio from './Portfolio';
import Contact from './Contact';
import Addheader from './Addheader';
import Addabout from './Addabout';
import Addeduation from './Addeduation';
import Addexperience from './Addexperience';
import Addservice from './Addservice';
import Addportfolio from './Addportfolio';
import Tableheader from './Tableheader';
import Tableabout from './Tableabout';
import Tableeducation from './Tableeducation';
import Tableexperience from './Tableexperience';
import Tableservice from './Tableservice';
import Tableportfolio from './Tableportfolio';
import Updatehero from './Updatehero';
import Updateabout from './Updateabout';
import UpdateEducation from './UpdateEducation';
import UpdateExperience from './UpdateExperience';
import UpdateService from './UpdateService';
import UpdatePortfolio from './UpdatePortfolio';
import Register from './Register';
import Login from './Login';
import { AuthProvider } from './AuthContext';
import ProtectedRoutes from './ProtectedRoutes';
import Dashboard from './Dashboard';
import Admin from './Admin';
import Tuser from './Tuser';

function App() {
  return (
    <>
    <AuthProvider>
    <Router>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='home' element={<Home/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/education' element={<Education/>}></Route>
        <Route path='/experience' element={<Experience/>}></Route>
        <Route path='/service' element={<Service/>}></Route>
        <Route path='/Portfolio' element={<Portfolio/>}></Route>
        <Route path='/contact' element={<Contact/>}></Route>


        {/* ////////////////////////post api //////////////////////////// */}
        <Route path='/register' element={<Register/>}></Route>
        <Route path='/login' element={<Login/>}></Route>
        
        <Route element={<ProtectedRoutes/>}>
        <Route path='/dashboard' element={<Dashboard/>}></Route>
        <Route path='/admin' element={<Admin/>}></Route>
        <Route path='/addhero' element={<Addheader/>}></Route>
        <Route path='/addabout' element={<Addabout/>}></Route>
        <Route path='/addeducation' element={<Addeduation/>}></Route>
        <Route path='/addexperience' element={<Addexperience/>}></Route>
        <Route path='/addservice' element={<Addservice/>}></Route>
        <Route path='/addportfolio' element={<Addportfolio/>}></Route>
        {/* //////////////////////////table ///////////////////////// */}
        <Route path='/thero' element={<Tableheader/>}></Route>
        <Route path='/tabout' element={<Tableabout/>}></Route>
        <Route path='/teducation' element={<Tableeducation/>}></Route>
        <Route path='/texperience' element={<Tableexperience/>}></Route>
        <Route path='/tservice' element={<Tableservice/>}></Route>
        <Route path='/tportfolio' element={<Tableportfolio/>}></Route>
        <Route path='/tuser' element={<Tuser/>}></Route>
        {/* ///////////////////////////////update .........////////////// */}
        <Route path="/uhero/:id?" element={<Updatehero/>}></Route>
        <Route path="/uabout/:id?" element={<Updateabout/>}></Route>
        <Route path="/ueducation/:id?" element={<UpdateEducation/>}></Route>
        <Route path="/uexperience/:id?" element={<UpdateExperience/>}></Route>
        <Route path="/uservice/:id?" element={<UpdateService/>}></Route>
        <Route path="/uportfolio/:id?" element={<UpdatePortfolio/>}></Route>
      </Route>
        
      </Routes>
    </Router>
    </AuthProvider>
    
    {/* <Home/> */}
    </>
  );
}

export default App;
