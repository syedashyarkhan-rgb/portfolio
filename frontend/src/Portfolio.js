import  Axios  from 'axios';
import React, { useEffect, useState } from 'react'

export default function Portfolio() {
  const [portfolio,setPortfolio]=useState([]);
  useEffect(() => {
    Axios.get("https://portfolio-backend-five-ochre.vercel.app/portfolio")
      .then(res => { setPortfolio(res.data.data) })
  }, [])
  return (
    <>
      <div className="container-fluid" id="pigraPortfolio">
        <div className="container">
          <div className="row g-0">

            <div className="col-lg-3">
              <div className="portfolio-header h-100 bg-dark pt-6 pe-6 pb-6">
                <div className="text-start d-flex flex-column justify-content-center wow fadeInUp">
                  <p className="text-white sub-title">Portfolio</p>
                  <h1 className="display-6 text-white mb-0">
                    My Recent Works
                  </h1>
                </div>
              </div>
            </div>


            <div className="col-lg-9">
              <div className="portfolio-content h-100 pt-6 ps-6 pb-6">


                {/* Project 1 */}
                {
                  portfolio.map((v)=>{
                    return(
                      <div className="portfolio-item py-5 border-bottom wow fadeInUp">
                  <div className="row g-4 align-items-center">

                    <div className="col-xl-6">
                      <h4 className="text-body">
                        {v.title}
                      </h4>

                      <h1 className="display-6 mb-0">
                       {v.name}
                      </h1>
                    </div>


                    <div className="col-9 col-xl-4">
                      <div className="portfolio-img">
                        <div className="portfolio-img-inner">

                          <img 
                            src={"img/"+v.src}
                            className="img-fluid"
                            alt="Online Course Website"
                          />

                        </div>
                      </div>
                    </div>


                    <div className="col-3 col-xl-2">
                      <div className="view-img">

                        <a 
                          href={v.link}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-primary btn-lg-square"
                        >
                          <i className={v.icon}></i>
                        </a>

                      </div>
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