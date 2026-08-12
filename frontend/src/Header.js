import Axios from 'axios'
import React, { useEffect, useState } from 'react'

export default function Header() {
    const [hero, setHero] = useState([])
    useEffect(() => {
        Axios.get("https://portfolio-backend-five-ochre.vercel.app/hero")
            .then(res => { setHero(res.data.data) })
    }, [])
    return (
        <>
            <div className="container-fluid" id="pigraHome">
                <div className="container">
                    <div className="row g-0">
                        <div className="col-12 col-lg-3">
                            <div className="header-content bg-dark h-100 pt-6 pe-6 pb-6">

                                <a
                                    href="/"
                                    className="navbar-brand d-inline-flex pb-5 wow fadeInUp"
                                    data-wow-delay="0.1s"
                                >
                                    <h1 className="display-6 text-white mb-0">SHR</h1>
                                </a>

                                <div
                                    className="text-start d-flex flex-column justify-content-center wow fadeInUp"
                                    data-wow-delay="0.3s"
                                >
                                    <p className="text-primary sub-title">
                                        👋 Hello, I'm
                                    </p>

                                    <h1 className="display-5 text-white mb-3">
                                        Syed Hassan Raza
                                    </h1>

                                    <h4 className="text-primary mb-3">
                                        Full Stack Developer
                                    </h4>

                                    <p className="text-light mb-0">
                                        React.js • Node.js • Express.js • MySQL • MongoDB
                                    </p>
                                </div>

                            </div>
                        </div>

                        <div className="col-12 col-lg-9">
                            <div className="header-img d-flex h-100 pt-6 ps-6 pb-6">


                                {
                                    hero.map((v) => {
                                        return (
                                            <div className="row g-5">

                                                <div className="col-xl-6 wow fadeInUp" data-wow-delay="0.1s">
                                                    <div
                                                        className="bg-light p-4"
                                                        style={{ borderRadius: "68% 32% 100% 0% / 0% 75% 25% 100%" }}
                                                    >
                                                        <img
                                                            src={"img/" + v.src}
                                                            className="img-fluid w-100"
                                                            style={{ borderRadius: "68% 32% 100% 0% / 0% 75% 25% 100%" }}
                                                            alt="Syed Hassan Raza"
                                                        />
                                                    </div>
                                                </div>

                                                <div className="col-xl-6 wow fadeInUp" data-wow-delay="0.3s">

                                                    <h1 className="display-6 mb-4">
                                                        {v.title}
                                                    </h1>

                                                    <p className="mb-4">
                                                        {v.para}
                                                    </p>

                                                    <div className="d-flex align-items-center mb-2">
                                                        <i className={v.icon1}></i>
                                                        <p className="text-dark mb-0">
                                                            {v.location}
                                                        </p>
                                                    </div>

                                                    <div className="d-flex align-items-center mb-2">
                                                        <i className={v.icon2}></i>
                                                        <p className="text-dark mb-0">
                                                            {v.email}
                                                        </p>
                                                    </div>

                                                    <div className="d-flex align-items-center mb-2">
                                                        <i className={v.icon3}></i>
                                                        <p className="text-dark mb-0">
                                                            {v.phone}
                                                        </p>
                                                    </div>

                                                    <div className="d-flex align-items-center mb-4">
                                                        <i className={v.icon4}></i>
                                                        <a
                                                            href="https://website-course-rhp5susp2-syedhassan1.vercel.app/"
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="text-dark text-decoration-none"
                                                        >
                                                            {v.link}
                                                        </a>
                                                    </div>
                                                    <div className="d-flex">
                                                        <a
                                                            className="btn btn-primary btn-sm-square me-3"
                                                            href="https://github.com/"
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                        >
                                                            <i className="fab fa-github text-white"></i>
                                                        </a>

                                                        <a
                                                            className="btn btn-primary btn-sm-square me-3"
                                                            href="https://www.linkedin.com/"
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                        >
                                                            <i className="fab fa-linkedin-in text-white"></i>
                                                        </a>

                                                        <a
                                                            className="btn btn-primary btn-sm-square me-3"
                                                            href="https://www.facebook.com/"
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                        >
                                                            <i className="fab fa-facebook-f text-white"></i>
                                                        </a>

                                                        <a
                                                            className="btn btn-primary btn-sm-square me-3"
                                                            href="https://www.instagram.com/"
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                        >
                                                            <i className="fab fa-instagram text-white"></i>
                                                        </a>
                                                    </div>





                                                </div>

                                            </div>
                                        )
                                    })
                                }


                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}
