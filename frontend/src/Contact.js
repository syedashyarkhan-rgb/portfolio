import React from 'react'

export default function Contact() {
    return (
        <>
            <div className="container-fluid" id="pigraContact">
                <div className="container">
                    <div className="row g-0">
                        <div className="col-lg-3">
                            <div className="contact-header h-100 bg-dark pt-6 pe-6 pb-6">
                                <div className="text-start d-flex flex-column justify-content-center wow fadeInUp" data-wow-delay="0.1s">
                                    <p className="text-white sub-title">Contact Me</p>
                                    <h1 className="display-6 text-white mb-0">Let’s Start A New Project</h1>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-9">
                            <div className="contact-content h-100 pt-6 ps-6 pb-6">
                                <div className="bg-light p-4">
                                    <div className="row g-5">
                                        <div className="col-xl-5 wow fadeInUp" data-wow-delay="0.1s">
                                            <h4 className="mb-4">Receive messages instantly with our PHP and Ajax contact form - available in the <a href="https://htmlcodex.com/downloading/?item=3433">Pro Version</a> only.</h4>
                                            <div className="d-flex mb-4">
                                                <div className="btn-xl-square bg-primary text-white me-3">
                                                    <i className="fas fa-map-marker-alt"></i>
                                                </div>
                                                <div>
                                                    <h4>Address</h4>
                                                    <p className="mb-0">123 Street New York.USA</p>
                                                </div>
                                            </div>
                                            <div className="d-flex mb-4">
                                                <div className="btn-xl-square bg-primary text-white me-3">
                                                    <i className="fas fa-envelope"></i>
                                                </div>
                                                <div>
                                                    <h4>Mail Us</h4>
                                                    <p className="mb-0">info@example.com</p>
                                                </div>
                                            </div>
                                            <div className="d-flex">
                                                <div className="btn-xl-square bg-primary text-white me-3">
                                                    <i className="fa fa-phone-alt"></i>
                                                </div>
                                                <div>
                                                    <h4>Telephone</h4>
                                                    <p className="mb-0">(+012) 3456 7890</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xl-7 wow fadeInUp" data-wow-delay="0.3s">
                                            <div>


                                                <form
                                                    action="https://formsubmit.co/syedhassanrazza5@gmail.com"
                                                    method="POST"
                                                >
                                                    <input type="hidden" name="_captcha" value="false" />

                                                    <input
                                                        type="hidden"
                                                        name="_next"
                                                        value="https://website-course-rhp5susp2-syedhassan1.vercel.app/"

                                                    />

                                                    <input
                                                        type="text"
                                                        name="name"
                                                        className="form-control border-0 mb-3"
                                                        placeholder="Your Name"
                                                        required
                                                    />

                                                    <input
                                                        type="email"
                                                        name="email"
                                                        className="form-control border-0 mb-3"
                                                        placeholder="Your Email"
                                                        required
                                                    />

                                                    <input
                                                        type="text"
                                                        name="phone"
                                                        className="form-control border-0 mb-3"
                                                        placeholder="Your Phone"
                                                    />

                                                    <input
                                                        type="text"
                                                        name="project"
                                                        className="form-control border-0 mb-3"
                                                        placeholder="Your Project"
                                                    />

                                                    <input
                                                        type="text"
                                                        name="subject"
                                                        className="form-control border-0 mb-3"
                                                        placeholder="Subject"
                                                        required
                                                    />

                                                    <textarea
                                                        name="message"
                                                        className="form-control border-0 mb-3"
                                                        placeholder="Leave a message here"
                                                        style={{ height: "120px" }}
                                                        required
                                                    ></textarea>

                                                    <button
                                                        type="submit"
                                                        className="btn btn-primary w-100 py-3"
                                                    >
                                                        Send Message
                                                    </button>
                                                </form>
                                            </div>
                                        </div>
                                        <div className="col-12 wow fadeInUp" data-wow-delay="0.5s">
                                            <div className="rounded">
                                                <iframe
                                                    src="https://maps.google.com/maps?q=University%20Town%2C%20Peshawar%2C%20Pakistan&t=&z=15&ie=UTF8&iwloc=&output=embed"
                                                    width="100%"
                                                    height="450"
                                                    style={{ border: 0 }}
                                                    title="University Town Peshawar Location"
                                                    allowFullScreen
                                                    loading="lazy"
                                                    referrerPolicy="no-referrer-when-downgrade"
                                                ></iframe>
                                            </div>
                                        </div>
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
