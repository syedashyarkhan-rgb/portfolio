import React from 'react'
import Navbar from './Navbar'
import Header from './Header'
import About from './About'
import Education from './Education'
import Experience from './Experience'
import Service from './Service'
import Portfolio from './Portfolio'
import Contact from './Contact'
import Footer from './Footer'

export default function Home() {
    return (
        <>
            {/* <!-- Spinner Start --> */}
            {/* <div id="spinner" className="show bg-white position-fixed translate-middle w-100 vh-100 top-50 start-50 d-flex align-items-center justify-content-center">
                <div className="spinner-border text-primary" style={{ width: "3rem", height: "3rem" }} role="status">
                    <span className="sr-only">Loading...</span>
                </div>
            </div> */}
            {/* <!-- Spinner End --> */}


            {/* <!-- Navbar Start --> */}
            <Navbar/>
            {/* <!-- Navbar End --> */}

            {/* <!-- Header Start --> */}
            <Header/>
            {/* <!-- Header End --> */}


            {/* <!-- About Start --> */}
            <About/>
            {/* <!-- About End --> */}


            {/* <!-- Education Start --> */}
            <Education/>
            {/* <!-- Education End --> */}

            {/* <!-- Experience Start --> */}
            <Experience/>
            {/* <!-- Exparience End --> */}


            {/* <!-- Service Start --> */}
           <Service/>
            {/* <!-- Service End --> */}


            {/* <!-- Portfolio Start --> */}
            {/* <!-- Portfolio End --> */}
            <Portfolio/>
            {/* <!-- Contact Start --> */}
           <Contact/>
            {/* <!-- Contact End --> */}


            {/* <!-- Footer Start --> */}
           <Footer/>
            {/* <!-- Footer End --> */}


            {/* <!-- Back to Top --> */}
            <a href="/" className="btn btn-primary btn-lg-square back-to-top"><i className="fa fa-arrow-up"></i></a>

        </>
    )
}
