import  Axios from 'axios'
import React, { useEffect, useState } from 'react'

export default function Service() {
  const [service,setService]=useState([])
  useEffect(() => {
      Axios.get("https://portfolio-backend-five-ochre.vercel.app/service")
        .then(res => { setService(res.data.data) })
    }, [])
  return (
    <>
      <div className="container-fluid" id="pigraService">
        <div className="container">
          <div className="row g-0">

            {/* Header */}
            <div className="col-lg-3">
              <div className="service-header h-100 bg-dark pt-6 pe-6 pb-6">
                <div className="text-start d-flex flex-column justify-content-center wow fadeInUp">
                  <p className="text-white sub-title">My Services</p>
                  <h1 className="display-6 text-white mb-0">
                    What I do for you
                  </h1>
                </div>
              </div>
            </div>


            {/* Services */}
            <div className="col-lg-9">
              <div className="service-content h-100 pt-6 ps-6 pb-6">

                <div className="row g-4">


                  {/* Service 1 */}
                 {
                  service.map((v)=>{
                    return(
                       <div className="col-12">
                    <div className="service-item p-4 wow fadeInUp">
                      <div className="row g-4 align-items-center">

                        <div className="col-xl-2">
                          <i className={v.icon1}></i>
                        </div>

                        <div className="col-xl-3">
                          <h4 className="mb-0">
                           {v.title1}
                          </h4>
                        </div>

                        <div className="col-xl-4">
                          <p className="mb-0">
                           {v.para1}
                          </p>
                        </div>

                        <div className="col-xl-3">
                          <p><i className="fa fa-check me-2"></i>{v.name1}</p>
                          <p><i className="fa fa-check me-2"></i>{v.name2}</p>
                          <p className="mb-0"><i className="fa fa-check me-2"></i>{v.name3}</p>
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
      </div>
    </>
  )
}