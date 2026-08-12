import  Axios from 'axios'
import React, { useEffect, useState } from 'react'

export default function Education() {
    const [education,setEducation]=useState([])
    useEffect(() => {
    Axios.get("https://portfolio-backend-five-ochre.vercel.app/education")
      .then(res => { setEducation(res.data.data) })
  }, [])

    return (
        <>
            <div className="container-fluid">
                <div className="container">
                    <div className="row g-0">
                        <div className="col-lg-3">
                            <div className="education-header bg-dark h-100 pt-6 pe-6 pb-6">
                                <div className="text-start d-flex flex-column justify-content-center wow fadeInUp" data-wow-delay="0.1s">
                                    <p className="text-white sub-title">Education</p>
                                    <h1 className="display-6 text-white mb-0">My education qualification</h1>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-9">
                            <div className="education-content h-100 pt-6 ps-6 pb-6">
                                <div className="row g-4">

                                    {/* Full Stack Web Development */}
                                    {
                                     education.map((v)=>{
                                        return(
                                          <div className="col-12">
                                        <div className="education-item rounded p-4 h-100 wow fadeInUp" data-wow-delay="0.3s">
                                            <div className="d-flex align-items-center mb-3">
                                                <p className="fs-5 mb-0 me-4">{v.company}</p>
                                                <div>
                                                    <span className="fa fa-calendar me-1"></span>{v.number}
                                                </div>
                                            </div>

                                            <h4 className="mb-3">{v.title1}</h4>

                                            <p className="mb-0">
                                               {v.para}
                                            </p>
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
