import React from 'react'

export default function Footer() {
  return (
    <>
     <div className="container-fluid footer bg-dark border-bottom-0">
                <div className="container wow fadeIn" data-wow-delay="0.1s">
                    <div className="row g-0">
                        <div className="col-12">
                            <div className="footer-content h-100 pt-6 ps-6 pb-6">
                                <div className="row g-4 align-items-center">
                                    <div className="col-12 text-center">
                                        <div className="d-flex justify-content-center">
                                            <a className="btn btn-light btn-md-square me-3" href="https://www.facebook.com/"><i className="fab fa-facebook-f"></i></a>
                                            <a className="btn btn-light btn-md-square me-3" href="https://twitter.com/"><i className="fab fa-twitter"></i></a>
                                            <a className="btn btn-light btn-md-square me-3" href="https://www.instagram.com/"><i className="fab fa-instagram"></i></a>
                                            <a className="btn btn-light btn-md-square me-0" href="https://www.linkedin.com/"><i className="fab fa-linkedin-in"></i></a>
                                        </div>
                                    </div>
                                    <div className="col-12 text-center">
                                        <span className="text-body"><a href="#" className="border-bottom text-white"><i className="fas fa-copyright text-body me-2"></i>Your Site Name</a>, All right reserved.</span>
                                    </div>
                                    <div className="col-12 text-center text-body">

                                        Designed By <a className="border-bottom text-white" href="https://htmlcodex.com">HTML Codex</a>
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
