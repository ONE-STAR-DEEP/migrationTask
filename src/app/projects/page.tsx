import Link from 'next/link'
import React from 'react'
import Navbar from '../components/navbar'

const page = () => {
    return (
        <div>
            <Navbar />
            {/*<!-- end header -->*/}
            {/*<!-- start page title -->*/}
            <section className="p-0 top-space-margin page-title-center-alignment">
                <div className="container">
                    <div className="row align-items-center justify-content-center extra-very-small-screen">
                        <div className="col-xl-8 col-lg-10 text-center position-relative page-title-extra-large"
                            data-anime='{ "el": "childs", "translateY": [-15, 0], "opacity": [0,1], "duration": 300, "delay": 0, "staggervalue": 300, "easing": "easeOutQuad" }'>
                            <h1 className="fw-700 text-dark-gray mb-20px ls-minus-2px">Projects</h1>
                            <h2 className="fw-400 ls-0px mb-0">Explore the some of our finest work</h2>
                        </div>
                    </div>
                </div>
            </section>
            {/*<!-- end page title -->*/}
            {/*<!-- start project section -->*/}
            <section className="pb-0 pt-0 ps-2 pe-2 lg-pt-3 md-pt-7 sm-p-0">
                <div className="container">
                    <div className="row align-items-end mb-6">
                        <div className="col-lg-9 col-md-8 d-none d-md-flex">
                            <div className="outside-box-left-10 md-outside-box-left-50">
                                <div className="fs-200 xl-fs-150 lg-fs-100 text-base-color fw-600 ls-minus-20px position-relative d-inline-block word-break-normal"
                                    data-bottom-top="transform:scale(1, 1) translate3d(0px, 0px, 0px);"
                                    data-top-bottom="transform:scale(1, 1) translate3d(-100px, 0px, 0px);">Work
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="container-fluid">
                    <div className="row justify-content-center m-md-0">
                        <div className="col-12 filter-content">
                            <ul
                                className="portfolio-simple portfolio-wrapper grid-loading grid grid-4col xxl-grid-4col xl-grid-4col lg-grid-3col md-grid-2col sm-grid-2col xs-grid-1col gutter-extra-large text-center">
                                <li className="grid-sizer"></li>
                                {/*<!-- start portfolio item -->*/}
                                <li className="grid-item selected digital transition-inner-all">
                                    <div className="portfolio-box" data-bottom-top="transform: translateY(40px)"
                                        data-top-bottom="transform: translateY(-40px)">
                                        <div className="portfolio-image bg-medium-gray border-radius-6px">
                                            <a href="#"><img style={{ filter: "none" }} src="img/portfolio/zone_by_the_park.jpg"
                                                alt="Zone by the park project" /></a>
                                        </div>
                                        <div className="portfolio-caption pt-35px pb-35px md-pt-25px md-pb-25px">
                                            <a href="#" className="text-dark-gray text-dark-gray-hover fw-600">Zone by the park</a>
                                            <span
                                                className="d-inline-block align-middle w-10px separator-line-1px bg-light-gray ms-10px me-10px"></span>
                                            <div className="d-inline-block">SEO</div>
                                        </div>
                                    </div>
                                </li>
                                {/*<!-- end portfolio item -->*/}
                                {/*<!-- start portfolio item -->*/}
                                <li className="grid-item web selected branding transition-inner-all">
                                    <div className="portfolio-box" data-bottom-top="transform: translateY(-40px)"
                                        data-top-bottom="transform: translateY(40px)">
                                        <div className="portfolio-image bg-medium-gray border-radius-6px">
                                            <a href="#"><img src="img/portfolio/orange_dmc_project.jpg"
                                                alt="Orange DMC project" /></a>
                                        </div>
                                        <div className="portfolio-caption pt-35px pb-35px md-pt-25px md-pb-25px">
                                            <a href="#" className="text-dark-gray text-dark-gray-hover fw-600">Orange DMC</a>
                                            <span
                                                className="d-inline-block align-middle w-10px separator-line-1px bg-light-gray ms-10px me-10px"></span>
                                            <div className="d-inline-block">Design/SEO</div>
                                        </div>
                                    </div>
                                </li>
                                {/*<!-- end portfolio item -->*/}
                                {/*<!-- start portfolio item -->*/}
                                <li className="grid-item web digital selected branding transition-inner-all">
                                    <div className="portfolio-box" data-bottom-top="transform: translateY(40px)"
                                        data-top-bottom="transform: translateY(-40px)">
                                        <div className="portfolio-image bg-medium-gray border-radius-6px">
                                            <a href="#"><img src="img/portfolio/ashwani_kumar_project.jpg"
                                                alt="Dr. Ashwani kumar project image" /></a>
                                        </div>
                                        <div className="portfolio-caption pt-35px pb-35px md-pt-25px md-pb-25px">
                                            <a href="#" className="text-dark-gray text-dark-gray-hover fw-600">Dr. Ashwani kumar</a>
                                            <span
                                                className="d-inline-block align-middle w-10px separator-line-1px bg-light-gray ms-10px me-10px"></span>
                                            <div className="d-inline-block">Website AMC</div>
                                        </div>
                                    </div>
                                </li>
                                {/*<!-- end portfolio item -->*/}
                                {/*<!-- start portfolio item -->*/}
                                <li className="grid-item web selected digital transition-inner-all">
                                    <div className="portfolio-box" data-bottom-top="transform: translateY(-40px)"
                                        data-top-bottom="transform: translateY(40px)">
                                        <div className="portfolio-image bg-medium-gray border-radius-6px">
                                            <a href="#"><img src="img/portfolio/intellitest_project.jpg"
                                                alt="Intellitest Website image" /></a>
                                        </div>
                                        <div className="portfolio-caption pt-35px pb-35px md-pt-25px md-pb-25px">
                                            <a href="#" className="text-dark-gray text-dark-gray-hover fw-600">Intellitest</a>
                                            <span
                                                className="d-inline-block align-middle w-10px separator-line-1px bg-light-gray ms-10px me-10px"></span>
                                            <div className="d-inline-block">Ai based Development</div>
                                        </div>
                                    </div>
                                </li>
                                {/*<!-- end portfolio item -->*/}
                                {/*<!-- start portfolio item -->*/}
                                <li className="grid-item web branding transition-inner-all">
                                    <div className="portfolio-box" data-bottom-top="transform: translateY(-20px)"
                                        data-top-bottom="transform: translateY(-80px)">
                                        <div className="portfolio-image bg-medium-gray border-radius-6px">
                                            <a href="#"><img src="img/portfolio/tripsexotica_project.jpg"
                                                alt="Tripsexotica project image" /></a>
                                        </div>
                                        <div className="portfolio-caption pt-35px pb-35px md-pt-25px md-pb-25px">
                                            <a href="#" className="text-dark-gray text-dark-gray-hover fw-600">Tripsexotica</a>
                                            <span
                                                className="d-inline-block align-middle w-10px separator-line-1px bg-light-gray ms-10px me-10px"></span>
                                            <div className="d-inline-block">Designing</div>
                                        </div>
                                    </div>
                                </li>
                                {/*<!-- end portfolio item -->*/}
                                {/*<!-- start portfolio item -->*/}
                                <li className="grid-item web selected digital transition-inner-all">
                                    <div className="portfolio-box" data-bottom-top="transform: translateY(-40px)"
                                        data-top-bottom="transform: translateY(40px)">
                                        <div className="portfolio-image bg-medium-gray border-radius-6px">
                                            <a href="#"><img src="img/portfolio/kazin_dmc_project.jpg"
                                                alt="Kazindmc dashbord project" /></a>
                                        </div>
                                        <div className="portfolio-caption pt-35px pb-35px md-pt-25px md-pb-25px">
                                            <a href="#" className="text-dark-gray text-dark-gray-hover fw-600">Kazindmc</a>
                                            <span
                                                className="d-inline-block align-middle w-10px separator-line-1px bg-light-gray ms-10px me-10px"></span>
                                            <div className="d-inline-block">DMC/CRM</div>
                                        </div>
                                    </div>
                                </li>
                                {/*<!-- end portfolio item -->*/}
                                {/*<!-- start portfolio item -->*/}
                                <li className="grid-item selected digital transition-inner-all">
                                    <div className="portfolio-box" data-bottom-top="transform: translateY(-20px)"
                                        data-top-bottom="transform: translateY(-80px)">
                                        <div className="portfolio-image bg-medium-gray border-radius-6px">
                                            <a href="#"><img src="img/portfolio/singhania_project.jpg"
                                                alt="Singhania project" /></a>
                                        </div>
                                        <div className="portfolio-caption pt-35px pb-35px md-pt-25px md-pb-25px">
                                            <a href="#" className="text-dark-gray text-dark-gray-hover fw-600">Singhania</a>
                                            <span
                                                className="d-inline-block align-middle w-10px separator-line-1px bg-light-gray ms-10px me-10px"></span>
                                            <div className="d-inline-block">ERP</div>
                                        </div>
                                    </div>
                                </li>
                                {/*<!-- end portfolio item -->*/}
                                {/*<!-- start portfolio item -->*/}
                                <li className="grid-item web branding transition-inner-all">
                                    <div className="portfolio-box" data-bottom-top="transform: translateY(-40px)"
                                        data-top-bottom="transform: translateY(40px)">
                                        <div className="portfolio-image bg-medium-gray border-radius-6px">
                                            <a href="#"><img src="img/portfolio/shrilal_mahal_project.jpg"
                                                alt="Internal Software project" /></a>
                                        </div>
                                        <div className="portfolio-caption pt-35px pb-35px md-pt-25px md-pb-25px">
                                            <a href="#" className="text-dark-gray text-dark-gray-hover fw-600">Shri Lal Mahal</a>
                                            <span
                                                className="d-inline-block align-middle w-10px separator-line-1px bg-light-gray ms-10px me-10px"></span>
                                            <div className="d-inline-block">Internal Software</div>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            {/*<!-- end section -->*/}
            {/*<!-- start top footer section -->*/}
            <section className="pb-3 xl-pt-30px sm-pt-30px xxl-pb-40px xl-pb-30px sm-pb-40px overflow-hidden position-relative">
                <div className="container-fluid">
                    <div className="row"
                        data-anime='{ "el": "childs", "translateY": [0, 0], "opacity": [0,1], "duration": 500, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'>
                        <div className="col-sm-3 text-center text-sm-start">
                            <div className="outside-box-left-0 xl-outside-box-left-10 sm-outside-box-left-0">
                                <div
                                    className="fs-200 xl-fs-150 lg-fs-100 md-fs-170 sm-fs-100 text-dark-gray fw-600 ls-minus-20px word-break-normal">
                                </div>
                            </div>
                        </div>
                        <div className="col-sm-9 text-center text-sm-end">
                            <div className="outside-box-right-0 sm-outside-box-right-0">
                                <div
                                    className="Reach-us fs-200 xl-fs-150 lg-fs-100 md-fs-80 sm-fs-100 text-base-color fw-600 ls-minus-20px position-relative d-inline-block word-break-normal">
                                    Reach Us
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/*<!-- end section -->*/}
            {/*<!-- start footer -->*/}
            <footer className="p-0">
                <div className="container">
                    <div className="row align-items-center mb-3 sm-mb-6">
                        <div className="col-md-8 col-sm-12 text-center text-sm-start xs-mb-25px">
                            <h6 className="work-together mb-0 text-dark-gray fw-400 ls-minus-1px">Let's make something great <a
                                href="contact.html"
                                className="text-decoration-line-bottom-medium fw-600 text-dark-gray text-dark-gray-hover">work
                                together?</a></h6>
                        </div>
                        <div className="col-md-4 col-sm-12 text-center text-md-end text-sm-start">
                            <a href="#" className="footer-logo d-inline-block"><img src="img/logo.jpg" data-at2x="img/logo.jpg"
                                alt="Thaver tech logo" /></a>

                            <ul className="mad-social-icons">
                                <li><a href="https://www.facebook.com/thavertech" target="_blank"><i
                                    className="fab fa-facebook icon" aria-hidden="true"></i></a></li>
                                <li><a href="https://twitter.com/thavertech__" target="_blank"><b>X</b></a></li>
                                <li><a href="https://www.youtube.com/@Thavertech" target="_blank"><i className="fab fa-youtube icon"
                                    aria-hidden="true"></i></a></li>
                                <li><a href="https://www.linkedin.com/company/thavertech" target="_blank"><i
                                    className="fab fa-linkedin icon" aria-hidden="true"></i></a></li>
                                <li><a href="https://www.instagram.com/thavertech__/" target="_blank"><i
                                    className="fab fa-instagram icon" aria-hidden="true"></i></a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="row align-items-end mb-6 sm-mb-40px">
                        {/*<!-- start footer column -->*/}
                        <div className="col-lg-4 col-md-4 col-sm-12  text-center text-sm-start xs-mb-25px last-paragraph-no-margin">
                            <span className="d-block text-dark-gray ls-minus-05px mb-5px fw-600">Thaver Tech Pvt. Ltd.</span>
                            <p className="w-80 lg-w-100 text-medium-gray lg-fs-15 md-fs-14 lg-lh-28 md-lh-24">A - 1524 , Sector -
                                43, Faridabad, <br />
                                Delhi NCR, Haryana - 121010</p>
                        </div>
                        {/*<!-- end footer column -->*/}
                        {/*<!-- start footer column -->*/}
                        <div className="col-lg-4 col-md-4 col-sm-6  text-center text-sm-start xs-mb-25px last-paragraph-no-margin">
                            <span className="d-block text-dark-gray ls-minus-05px mb-5px fw-600">Corporate Office</span>
                            <p className="w-80 lg-w-100 text-medium-gray fs-15 lh-28">12A09, Business Hub,
                                Sector - 81, Faridabad - 121007 (Delhi NCR), India</p>
                        </div>
                        {/*<!-- end footer column -->*/}
                        {/*<!-- start footer column -->*/}
                        <div
                            className="col-lg-3 col-md-4 col-sm-12 col-sm-4 last-paragraph-no-margin ms-auto text-center text-md-end text-sm-start">
                            <a href="tel:+919289816699" className="text-dark-gray d-block lh-18 text-dark-gray-hover">+91 9289816699
                            </a>
                            <a href="mailto:mailus@thavertech.com"
                                className="text-dark-gray text-dark-gray-hover fw-600 text-decoration-line-bottom">mailus@thavertech.com</a>
                        </div>
                        {/*<!-- end footer column -->*/}
                    </div>
                </div>
                <div className="footer-bottom pt-25px pb-25px border-top border-color-charcoal-grey">
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-lg-7 text-center text-lg-start md-mb-10px">
                                <ul className="footer-navbar fw-600 fs-16">
                                    <li className="nav-item"><a href="about.html" className="nav-link">About</a></li>
                                    <li className="nav-item"><a href="projects.html" className="nav-link">Projects</a>
                                    </li>
                                    <li className="nav-item"><a href="clients.html" className="nav-link">Clients</a></li>
                                    <li className="nav-item"><a href="blog.html" className="nav-link">Blog</a></li>
                                    <li className="nav-item"><a href="team.html" className="nav-link">Team</a></li>
                                    <li className="nav-item"><a href="contact.html" className="nav-link">Contact</a>
                                    </li>
                                </ul>
                            </div>
                            <div className="col-lg-5 text-center text-lg-end">
                                <span className="fs-15">&copy; 2025 Thaver Tech</span>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
            {/*<!-- end footer -->*/}
            {/*<!-- start sticky elements -->*/}
            <div className="sticky-wrap z-index-9 d-none d-xl-inline-block" data-animation-delay="100" data-shadow-animation="true">
                <div className="elements-social social-icon-style-10">
                    <ul className="small-icon dark fw-600">
                        <li className="fs-18">Contact Us<span
                            className="separator-line-1px w-30px bg-dark-gray d-inline-block align-middle ms-15px"></span></li>
                        <li><a className="number" href="tel:+919289816699">+91 9289816699</a> </li>
                    </ul>
                </div>
            </div>
            {/*<!-- end sticky elements -->*/}
            {/*<!-- start scroll progress -->*/}
            <div className="scroll-progress d-none d-xxl-block">
                <a href="#" className="scroll-top" aria-label="scroll">
                    <span className="scroll-text">Scroll to top</span><span className="scroll-line"><span
                        className="scroll-point"></span></span>
                </a>
            </div>
        </div>
    )
}

export default page