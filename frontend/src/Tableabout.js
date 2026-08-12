import  Axios  from 'axios';
import React, { useEffect, useState } from 'react'


export default function Tableabout() {
    const [tabout,setTabout]=useState([]);
         useEffect(() => {
    Axios.get("https://portfolio-backend-five-ochre.vercel.app/about",
                 {
        headers: {
            Authorization: localStorage.getItem("token")
        }
    })
      .then(res => { setTabout(res.data.data) })
  }, [])

  const dodel = (ind) => {
  const newlist = tabout.filter(v => v._id !== ind);
  setTabout(newlist);

  Axios.delete("https://portfolio-backend-five-ochre.vercel.app/delabout/" + ind,
                 {
        headers: {
            Authorization: localStorage.getItem("token")
        }
    })
  .then(() => console.log("Record has been Deleted"))
  .catch(err => console.log(err));
}
  return (
    <>
    <div className="background"></div>
    <div className="orb orb-1"></div>
    <div className="orb orb-2"></div>
    <div className="orb orb-3"></div>

    <div className="dashboard">
        {/* <!-- Sidebar --> */}
        <aside className="sidebar" id="sidebar">
            <div className="sidebar-header">
                <div className="logo">G</div>
                <span className="logo-text">GlassDash</span>
            </div>

           <ul className="nav-menu">
                <li className="nav-section">
                    <span className="nav-section-title">Main Menu</span>
                    <ul>
                        <li className="nav-item">
                            <a href="index.html" className="nav-link active">
                                <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                  
                                </svg>
                                Dashboard
                            </a>
                        </li>
                       
                         <li className="nav-item">
                            <a href="/tuser" className="nav-link">
                                <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    
                                </svg>
                                Users
                            </a>
                        </li> 
                        <li className="nav-item">
                            <a href="/thero" className="nav-link">
                                <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    
                                </svg>
                                Hero
                            </a>
                        </li>
                        <li className="nav-item">
                            <a href="/tabout" className="nav-link">
                                <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    
                                </svg>
                                About
                            </a>
                        </li>
                        <li className="nav-item">
                            <a href="/teducation" className="nav-link">
                                <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    
                                </svg>
                                Education
                            </a>
                        </li>
                        <li className="nav-item">
                            <a href="/texperience" className="nav-link">
                                <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    
                                </svg>
                                Experience
                            </a>
                        </li>
                        <li className="nav-item">
                            <a href="/tservice" className="nav-link">
                                <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    
                                </svg>
                                Service
                            </a>
                        </li>
                        <li className="nav-item">
                            <a href="/tportfolio" className="nav-link">
                                <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    
                                </svg>
                                Portfolio
                            </a>
                        </li>
                  
                       
                    </ul>
                </li>

               
            </ul>

            <div className="sidebar-footer">
                <div className="user-profile">
                    <div className="user-avatar">TM</div>
                    <div className="user-info">
                        <div className="user-name">TemplateMo</div>
                        <div className="user-role">Administrator</div>
                    </div>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="6 9 12 15 18 9"/>
                    </svg>
                </div>
            </div>
        </aside>

        {/* <!-- Main Content --> */}
        <main className="main-content">
            {/* <!-- Top Navbar --> */}
            <nav className="navbar">
                <h1 className="page-title">Dashboard Overview</h1>
                <div className="navbar-right">
                    <div className="search-box">
                        <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="11" cy="11" r="8"/>
                            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                        </svg>
                        <input type="text" className="search-input" placeholder="Search anything..."/>
                    </div>
                    <button className="nav-btn">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                        </svg>
                        <span className="notification-dot"></span>
                    </button>
                    <button className="nav-btn" id="theme-toggle" title="Toggle Light/Dark Mode">
                        <svg className="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="4"/>
                            <path d="M12 2v2"/><path d="M12 20v2"/>
                            <path d="M4.93 4.93l1.41 1.41"/><path d="M17.66 17.66l1.41 1.41"/>
                            <path d="M2 12h2"/><path d="M20 12h2"/>
                            <path d="M6.34 17.66l-1.41 1.41"/><path d="M19.07 4.93l-1.41 1.41"/>
                        </svg>
                        <svg className="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style={{display: "none"}}>
                            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                        </svg>
                    </button>
                </div>
            </nav>

            {/* <!-- Stats Cards --> */}
            <section className="stats-grid">
                <div className="glass-card glass-card-3d stat-card">
                    <div className="stat-card-inner">
                        <div className="stat-info">
                            <h3>Total Revenue</h3>
                            <div className="stat-value">$84,254</div>
                            <span className="stat-change positive">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/></svg>
                                +12.5%
                            </span>
                        </div>
                        <div className="stat-icon cyan">
                            <svg viewBox="0 0 24 24" fill="none" stroke="var(--emerald-light)" stroke-width="2">
                                <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                            </svg>
                        </div>
                    </div>
                </div>

                <div className="glass-card glass-card-3d stat-card">
                    <div className="stat-card-inner">
                        <div className="stat-info">
                            <h3>Active Users</h3>
                            <div className="stat-value">24,521</div>
                            <span className="stat-change positive">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/></svg>
                                +8.2%
                            </span>
                        </div>
                        <div className="stat-icon magenta">
                            <svg viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2">
                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
                                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                            </svg>
                        </div>
                    </div>
                </div>

                <div className="glass-card glass-card-3d stat-card">
                    <div className="stat-card-inner">
                        <div className="stat-info">
                            <h3>Total Orders</h3>
                            <div className="stat-value">8,461</div>
                            <span className="stat-change negative">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/></svg>
                                -3.1%
                            </span>
                        </div>
                        <div className="stat-icon purple">
                            <svg viewBox="0 0 24 24" fill="none" stroke="var(--coral)" stroke-width="2">
                                <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                            </svg>
                        </div>
                    </div>
                </div>

                <div className="glass-card glass-card-3d stat-card">
                    <div className="stat-card-inner">
                        <div className="stat-info">
                            <h3>Conversion Rate</h3>
                            <div className="stat-value">3.24%</div>
                            <span className="stat-change positive">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/></svg>
                                +2.4%
                            </span>
                        </div>
                        <div className="stat-icon success">
                            <svg viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2">
                                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                            </svg>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- Content Grid --> */}
            <section className="content-grid">
                <div className="glass-card table-card">
                    <div className="card-header">
                        <div>
                            <h2 className="card-title">Recent Transactions</h2>
                            <p className="card-subtitle">Latest orders and payments</p>
                        </div>
                        <div className="card-actions">
                            <button className="card-btn">View All</button>
                            <button className="card-btn">Export</button>
                        </div>
                    </div>
                    <div className="table-wrapper">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>TITLE</th>
                                    <th>PARAGRAPH</th>
                                    <th>TITLE1</th>
                                    <th>PHONE</th>
                                    <th>TITLE2</th>
                                    <th>ADRESS</th>
                                    <th>TITLE3</th>
                                    <th>NATIONALITY</th>
                                    <th>TITLE4</th>
                                    <th>EMAIL</th>
                                    <th>BUTTON</th>
                                    
                                </tr>
                            </thead>
                            <tbody>
                                {
            tabout.map((v) => {
              return (

                <tr>
                  <td> {v._id} </td><td>{v.src}</td><td>{v.title}</td><td>{v.para}</td><td>{v.title1}</td><td>{v.phone}</td><td>{v.title2}</td><td>{v.adress}</td><td>{v.title3}</td><td>{v.nationality}</td><td>{v.title4}</td><td>{v.email}</td><td>{v.button}</td>
                  <td><button type="button" onClick={() => dodel(v._id)} style={{background:"transparent",border:"none",padding:0,margin:0,color:"#0d6efd",textDecoration:"underline",cursor:"pointer"}}>delete</button></td>
                  <td><a href={"/uabout/" + v._id}>Edit</a></td>



                </tr>
              )

            })
          }
                
                
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            
        </main>
    </div>

    {/* <!-- Mobile Menu Toggle --> */}
    <button className="mobile-menu-toggle">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
    </button>

    {/* <!-- Footer --> */}
    <footer className="site-footer">
        <p>Copyright © 2026 Your Company. Designed by <a href="https://templatemo.com" target="_blank" rel="noreferrer">TemplateMo</a></p>
    </footer>

    </>
  )
}
