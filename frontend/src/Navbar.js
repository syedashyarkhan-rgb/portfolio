import React from 'react'

export default function Navbar() {
  return (
   <>
     <div className="container-fluid nav-section border-0">
                <nav className="navbar navbar-light">
                    <div className="navbar-nav flex-column">
                        <a href="/" className="nav-item nav-link active"><span className="fa fa-home"></span> Home</a>
                        <a href="/about" className="nav-item nav-link"><span className="far fa-address-card"></span> About</a>
                        <a href="/education" className="nav-item nav-link"><span className="fab fa-servicestack"></span> Education</a>
                        <a href="/experience" className="nav-item nav-link"><span className="fa fa-blog"></span> Experience</a>
                        <a href="/service" className="nav-item nav-link"><span className="fas fa-address-book"></span> Service</a>
                        <a href="/portfolio" className="nav-item nav-link"><span className="fas fa-address-book"></span> Portfolio</a>
                        <a href="/contact" className="nav-item nav-link"><span className="fas fa-address-book"></span> Contact</a>
                    </div>
                </nav>
            </div>
   
   </>
  )
}
