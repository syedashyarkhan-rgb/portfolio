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
                                                    className="rounded w-100"
                                                    title="Google Map"
                                                    style={{ height: "400px" }}
                                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387191.33750346623!2d-73.97968099999999!3d40.6974881!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sbd!4v1694259649153!5m2!1sen!2sbd"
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
