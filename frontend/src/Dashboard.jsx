
import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import './styles.css'

function Dashboard() {

    const location = useLocation()
    const navigate = useNavigate()

    const email = location.state?.email || 'admin@gmail.com'

    function handleLogout() {
        navigate('/')
    }

    return (

        <div className="dashboard-layout">

            {/* SIDEBAR */}

            <aside className="sidebar">

                <div className="sidebar-brand">
                    <div className="brand-icon">N</div>
                    <h2>NOVA</h2>
                </div>

                <p className="menu-title">MAIN MENU</p>

                <nav className="sidebar-menu">

                    <a href="#overview" className="menu-item active">
                        <span>▦</span> Overview
                    </a>

                    <a href="#analytics" className="menu-item">
                        <span>▥</span> Analytics
                    </a>

                    <a href="#activity" className="menu-item">
                        <span>◷</span> Activity
                    </a>

                    <a href="#profile" className="menu-item">
                        <span>♙</span> My Profile
                    </a>

                </nav>

                <div className="sidebar-bottom">

                    <div className="help-card">
                        <div className="help-icon">✦</div>
                        <h4>Need Help?</h4>
                        <p>We're here to help you anytime.</p>
                        <button onClick={() => window.location.href = 'mailto:support@nova.example'}>
                            Contact Support
                        </button>
                    </div>

                    <button className="logout-btn" onClick={handleLogout}>
                        <span>↪</span> Logout
                    </button>

                </div>

            </aside>


            {/* MAIN CONTENT */}

            <main className="dashboard-main" id="overview">

                {/* TOP NAVBAR */}

                <header className="dashboard-navbar">

                    <div>
                        <p className="breadcrumb">Pages / Overview</p>
                        <h2>Dashboard</h2>
                    </div>

                    <div className="navbar-right">

                        <div className="online-status">
                            <span></span> Online
                        </div>

                        <div className="profile-avatar">
                            {email.charAt(0).toUpperCase()}
                        </div>

                    </div>

                </header>


                {/* WELCOME BANNER */}

                <section className="welcome-banner">

                    <div className="welcome-content">

                        <span className="welcome-tag">
                            ✦ YOUR PERSONAL SPACE
                        </span>

                        <h1>Welcome Back!</h1>

                        <p>
                            Great to see you again. Everything you need
                            to manage your workspace is right here.
                        </p>

                        <div className="welcome-user">
                            <span>✉</span> {email}
                        </div>

                    </div>

                    <div className="welcome-decoration">
                        <div className="decoration-circle circle-one"></div>
                        <div className="decoration-circle circle-two"></div>
                        <div className="decoration-card">
                            <span>✦</span>
                            <h2>N</h2>
                            <p>YOUR SPACE</p>
                        </div>
                    </div>

                </section>


                {/* STATISTICS */}

                <section className="stats-section" id="analytics">

                    <div className="section-heading">
                        <div>
                            <h2>Overview</h2>
                            <p>Here's what's happening with your account.</p>
                        </div>

                        <span className="date-label">
                            ◷ Today
                        </span>
                    </div>


                    <div className="stats-grid">

                        <div className="stat-card">

                            <div className="stat-top">
                                <div className="stat-icon purple">♙</div>
                                <span className="stat-label">ACCOUNT</span>
                            </div>

                            <h2>Active</h2>
                            <p>Your account status</p>

                            <span className="stat-footer">✓ All systems normal</span>

                        </div>


                        <div className="stat-card">

                            <div className="stat-top">
                                <div className="stat-icon blue">▦</div>
                                <span className="stat-label">PROFILE</span>
                            </div>

                            <h2>Verified</h2>
                            <p>Your profile status</p>

                            <span className="stat-footer">✓ Profile accessible</span>

                        </div>


                        <div className="stat-card">

                            <div className="stat-top">
                                <div className="stat-icon orange">◷</div>
                                <span className="stat-label">SESSION</span>
                            </div>

                            <h2>Active</h2>
                            <p>Current login session</p>

                            <span className="stat-footer">✓ Successfully logged in</span>

                        </div>


                        <div className="stat-card">

                            <div className="stat-top">
                                <div className="stat-icon green">✦</div>
                                <span className="stat-label">SECURITY</span>
                            </div>

                            <h2>Protected</h2>
                            <p>Dashboard access</p>

                            <span className="stat-footer">✓ Login completed</span>

                        </div>

                    </div>

                </section>


                {/* BOTTOM CONTENT */}

                <section className="dashboard-bottom" id="activity">

                    <div className="activity-card">

                        <div className="card-heading">
                            <div>
                                <h3>Recent Activity</h3>
                                <p>Your latest account activity</p>
                            </div>

                            <span className="activity-badge">LIVE</span>
                        </div>


                        <div className="activity-item">
                            <div className="activity-icon purple">✓</div>
                            <div>
                                <h4>Login Successful</h4>
                                <p>You successfully logged into NOVA.</p>
                            </div>
                            <span className="activity-time">Just now</span>
                        </div>


                        <div className="activity-item">
                            <div className="activity-icon blue">♙</div>
                            <div>
                                <h4>Dashboard Accessed</h4>
                                <p>Your dashboard is ready to use.</p>
                            </div>
                            <span className="activity-time">Now</span>
                        </div>


                        <div className="activity-item">
                            <div className="activity-icon green">✦</div>
                            <div>
                                <h4>Session Started</h4>
                                <p>Your current session is active.</p>
                            </div>
                            <span className="activity-time">Today</span>
                        </div>

                    </div>


                    {/* PROFILE CARD */}

                    <div className="profile-card" id="profile">

                        <div className="profile-card-top">
                            <span>YOUR PROFILE</span>
                            <div className="profile-large">
                                {email.charAt(0).toUpperCase()}
                            </div>
                        </div>

                        <h3>Welcome to NOVA</h3>

                        <p className="profile-email">{email}</p>

                        <div className="profile-divider"></div>

                        <div className="profile-detail">
                            <span>Account Status</span>
                            <strong className="verified">● Active</strong>
                        </div>

                        <div className="profile-detail">
                            <span>Access Level</span>
                            <strong>Standard</strong>
                        </div>

                        <button
                            className="profile-logout"
                            onClick={handleLogout}
                        >
                            Sign Out →
                        </button>

                    </div>

                </section>


                {/* FOOTER */}

                <footer className="dashboard-footer">
                    <p>© 2026 NOVA. Crafted with creativity.</p>
                    <p>Made for a better experience ✦</p>
                </footer>

            </main>

        </div>

    )

}

export default Dashboard
