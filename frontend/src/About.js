import Axios from 'axios';
import React, { useEffect, useState } from 'react'

export default function About() {
    const [about, setAbout] = useState([]);
    useEffect(() => {
        Axios.get("https://portfolio-backend-five-ochre.vercel.app/about")
            .then(res => { setAbout(res.data.data) })
    }, [])


    return (
        <div className="container-fluid" id="pigraAbout">
            <div className="container">
                <div className="row g-0">
                    <div className="col-12 col-lg-3">
                        <div className="about-header bg-dark h-100 pt-6 pe-6 pb-6">
                            <div className="text-start d-flex flex-column justify-content-center wow fadeInUp" data-wow-delay="0.1s">
                                <p className="text-white sub-title">About Me</p>
                                <h1 className="display-6 text-white mb-0">Passionate Full Stack Developer from Hangu, Pakistan</h1>
                            </div>
                        </div>
                    </div>
                    <div className="col-12 col-lg-9">
                        <div className="about-content h-100 pt-6 ps-6 pb-6">
                            {
                                about.map((v) => {
                                    return (
                                        <div className="row g-5">
                                            <div className="col-xl-5">
                                                <div className="about-img bg-light p-4 wow fadeInUp" data-wow-delay="0.1s">
                                                    <img src={"img/" + v.src} className="img-fluid w-100" alt="About" />
                                                    <div className="sosial-icon">
                                                        <a
                                                            className="btn btn-primary btn-sm-square mb-3"
                                                            href="https://www.facebook.com/"
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                        >
                                                            <i className="fab fa-facebook-f text-white"></i>
                                                        </a>

                                                        <a
                                                            className="btn btn-primary btn-sm-square mb-3"
                                                            href="https://twitter.com/"
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                        >
                                                            <i className="fab fa-twitter text-white"></i>
                                                        </a>

                                                        <a
                                                            className="btn btn-primary btn-sm-square mb-3"
                                                            href="https://www.instagram.com/"
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                        >
                                                            <i className="fab fa-instagram text-white"></i>
                                                        </a>

                                                        <a
                                                            className="btn btn-primary btn-sm-square mb-0"
                                                            href="https://www.linkedin.com/"
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                        >
                                                            <i className="fab fa-linkedin-in text-white"></i>
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-xl-7 wow fadeInUp" data-wow-delay="0.3s">
                                                <h4 className="mb-4">{v.title}</h4>
                                                <p className="mb-4">{v.para} </p>
                                                <div className="row g-4 mb-4">
                                                    <div className="col-6">
                                                        <p><strong className="fw-bold text-dark">{v.title1} </strong>{v.phone} </p>
                                                        <p className="mb-0"><strong className="fw-bold text-dark">{v.title2} </strong> {v.adress} </p>
                                                    </div>
                                                    <div className="col-6">
                                                        <p><strong className="fw-bold text-dark">{v.title3} </strong>  {v.nationality}   </p>
                                                        <p><strong className="fw-bold text-dark">{v.title4} </strong>  {v.email}   </p>

                                                    </div>
                                                </div>
                                                <a
                                                    href="/Syed-Hassan-Raza-CV.pdf"
                                                    className="btn btn-primary py-2 px-4"
                                                    download
                                                >
                                                    <i className="fas fa-download me-2"></i>
                                                    {v.button}
                                                </a>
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
    )
}
