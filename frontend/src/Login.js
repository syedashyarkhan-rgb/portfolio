import { useContext, useState } from "react";
import AuthContext from "./AuthContext";
import { useNavigate } from "react-router-dom";
import "./Login.css"
import  Axios  from "axios";

export default function Login()
{
    const [name,setName]=useState("")
	const [password,setPassword]=useState("")
	const [email,setEmail]=useState("")

    const navigate = useNavigate()

   
    const {login} = useContext(AuthContext)

    // const handleSubmit = (e) => {
    //     e.preventDefault();
    //     login("DummyToken")
    //     navigate("/dashboard")
        
    // }
    
        const handleLogin = () => {
		Axios.post("https://portfolio-backend-five-ochre.vercel.app/login", {
  name,
  password,
  email
})
.then(res => {
  if (res.data.success) {
      
               login(res.data.token, res.data.role);
            if (res.data.role === "admin") {
                navigate("/admin");
            } else {
                navigate("/dashboard");
            }
    alert("Login Success ✅");
   
  } else {
    alert("Wrong Credentials ❌");
  }
});
	};


    return (
        <>
         
        <div>

    <div className="overlay"></div>

    <div className="container position-relative">

        <div className="row justify-content-center">

            <div className="col-lg-5 col-md-7">

                <div className="card shadow-lg border-0 rounded-4">

                    <div className="card-body p-5">

                        <h2 className="text-center text-primary fw-bold mb-4">
                            Login
                        </h2>

                        <form>

                            <div className="mb-3">

                                <label className="form-label fw-semibold">
                                    Username
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter Username"
                                    value={name}
                                    onChange={(e)=>setName(e.target.value)}
                                />

                            </div>

                            <div className="mb-4">

                                <label className="form-label fw-semibold">
                                    Password
                                </label>

                                <input
                                    type="password"
                                    className="form-control"
                                    placeholder="Enter Password"
                                    value={password}
                                    onChange={(e)=>setPassword(e.target.value)}
                                />

                            </div>
                            	   <div className="mb-4">

                                <label className="form-label fw-semibold">
                                    Email
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter email"
                                    value={email}
                                    onChange={(e)=>setEmail(e.target.value)}
                                />

                            </div>

                            <button
                                type="button"
                                onClick={handleLogin}
                                className="btn btn-primary w-100 py-2"
                            >
                                Login
                            </button>

                        </form>

                        <div className="text-center mt-4"style={{color:"black"}}>

                            Don't have an account?

                            <br/>

                            <a href="/register" className="text-decoration-none fw-bold" style={{color:"black"}}>
                                Create Account
                            </a>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    </div>

</div>
            {/* Same as Above */}
            
            {/* <button onClick={handleSubmit}>Login</button> */}
        </>
    );
}