import Axios from "axios";
import React, { useEffect, useState } from "react";

export default function Portfolio() {

    const [portfolio, setPortfolio] = useState([]);

    useEffect(() => {
        Axios.get("https://portfolio-backend-five-ochre.vercel.app/portfolio")
            .then(res => {
                setPortfolio(res.data.data);
            })
            .catch(error => {
                console.log("Portfolio Error:", error);
            });
    }, []);

    return (
        <section className="portfolio-section" id="pigraPortfolio">

            <div className="container">

                {/* Section Heading */}
                <div className="portfolio-heading">
                    <div>
                        <span className="portfolio-subtitle">
                            MY PORTFOLIO
                        </span>

                        <h2>My Recent Works</h2>

                        <p>
                            Explore some of my latest projects and development work.
                        </p>
                    </div>
                </div>

                {/* Portfolio Projects */}
                <div className="row g-4">

                    {portfolio.map((v, index) => (

                        <div className="col-lg-6 col-md-6" key={v._id || index}>

                            <div className="portfolio-card">

                                {/* Project Image */}
                                <div className="portfolio-image">

                                    <img
                                        src={"img/" + v.src}
                                        alt={v.name}
                                    />

                                    <span className="project-number">
                                        0{index + 1}
                                    </span>

                                </div>

                                {/* Project Details */}
                                <div className="portfolio-details">

                                    <span className="project-category">
                                        {v.title}
                                    </span>

                                    <h3>
                                        {v.name}
                                    </h3>

                                    <div className="project-footer">

                                        <span className="project-type">
                                            Full Stack Project
                                        </span>

                                        <a
                                            href={v.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="project-link"
                                        >
                                            View Project
                                            <i className="fas fa-arrow-right"></i>
                                        </a>

                                    </div>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    );
}
