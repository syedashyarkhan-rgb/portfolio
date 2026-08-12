import  Axios  from 'axios';
import React, { useState } from 'react'
import "./Login.css"

export default function Register() {
    
    const [name,setName]=useState("")
	const [password,setPassword]=useState("")
	const [email,setEmail]=useState("")


	const handleRegister = () => {
		Axios.post("https://portfolio-backend-five-ochre.vercel.app/userregister", {
			name,
			password,
			email
		})
		.then(res => {
			if (res.data.success) {
				alert("Registered ✅");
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
                            Register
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
                                onClick={handleRegister}
                                className="btn btn-primary w-100 py-2"
                            >
                                REGISTER
                            </button>

                        </form>

                        <div className="text-center mt-4" style={{color:"black"}}>

                            Don't have an account?

                            <br/>

                            <a href="/login" className="text-decoration-none fw-bold" style={{color:"black"}}>
                               I have already account
                            </a>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    </div>

</div>

    </>
  )
}
