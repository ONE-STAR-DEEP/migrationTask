
const Navbar = () => {
    return (
        <header style={{ position: "static" }}>
            {/*<!-- start navigation -->*/}
            <nav className="navbar navbar-expand-lg header-light header-transparent bg-transparent disable-fixed">
                <div className="container-fluid">
                    <div className="col-auto col-lg-3 col-md-4 me-lg-0 me-auto" style={{ display: "flex", alignItems: "center" }}>
                        <a className="navbar-brand" href="/">
                            <img height="" width="" src="/img/logo.jpg" data-at2x="img/logo.jpg" alt="thavertech logo"
                                className="delogo" />
                        </a>
                        <a className="logo-name" href="/"><span>thaver tech</span>
                            <strong>Your Thought, Our Invention</strong>
                        </a>
                    </div>
                    <div className="col-auto col-lg-7 menu-order position-static">
                        <button className="navbar-toggler float-start" type="button" data-bs-toggle="collapse"
                            data-bs-target="#navbarNav" aria-controls="navbarNav" aria-label="Toggle navigation">
                            <span className="navbar-toggler-line"></span>
                            <span className="navbar-toggler-line"></span>
                            <span className="navbar-toggler-line"></span>
                            <span className="navbar-toggler-line"></span>
                        </button>

                        <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
                            <ul className="navbar-nav">
                                <li className="nav-item"><a href="/" className="nav-link">Home</a></li>
                                <li className="nav-item"><a href="/about" className="nav-link" >About</a></li>
                                <li className="nav-item dropdown dropdown-with-icon">
                                    <a href="#" className="nav-link">Services</a>
                                    <i className="fa-solid fa-angle-down dropdown-toggle" id="navbarDropdownMenuLink"
                                        role="button" data-bs-toggle="dropdown" aria-expanded="false"></i>
                                    <ul className="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
                                        <li>
                                            <a href="/services/design">
                                                <img src="/img/menu-icon/1.png" className="w-40px" alt="Design Service" />
                                                <div className="submenu-icon-content">
                                                    <span>Design</span>
                                                </div>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="/services/development">
                                                <img src="/img/menu-icon/2.png" className="w-40px" alt="Development Service" />
                                                <div className="submenu-icon-content">
                                                    <span>Development</span>
                                                </div>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="/services/digital">
                                                <img src="/img/menu-icon/3.png" className="w-40px" alt="Digital Service" />
                                                <div className="submenu-icon-content">
                                                    <span>Digital</span>
                                                </div>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="/services/itServices">
                                                <img src="/img/menu-icon/4.png" className="w-40px" alt="Managed IT Services" />
                                                <div className="submenu-icon-content">
                                                    <span>Managed IT Services</span>
                                                </div>
                                            </a>
                                        </li>
                                    </ul>
                                </li>

                                    <li className="nav-item">
                                        <a href="/projects" className="nav-link">Projects</a>
                                    </li>

                                    <li className="nav-item">
                                        <a href="/client" className="nav-link">Client</a>
                                    </li>

                                    <li className="nav-item">
                                        <a href="/blog" className="nav-link">Blog</a>
                                    </li>

                                    <li className="nav-item">
                                        <a href="/team" className="nav-link">Team</a>
                                    </li>

                                    <li className="nav-item">
                                        <a href="/career" className="nav-link">Join us</a>
                                    </li>

                                    <li className="nav-item">
                                        <a href="/contact" className="nav-link">Contact</a>
                                    </li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-auto col-lg-2 text-end">
                        <div className="header-icon">
                            <div className="header-button">
                                <a href="/contact"
                                    className="btn btn-rounded btn-dark-gray btn-medium btn-switch-text btn-box-shadow text-transform-none">
                                    <span>
                                        <span className="btn-double-text" data-text="Talk to Us">Talk to Us</span>
                                        <span><i className="fa-solid fa-arrow-right"></i></span>
                                    </span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    )
}

export default Navbar