import Link from 'next/link';
import AnimeRemount from '../components/remount';
import Navbar from '../components/navbar';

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
                            <h1 className="fw-700 text-dark-gray mb-20px ls-minus-2px">Who We Are</h1>
                            <h2 className="fw-400 ls-0px mb-0">Digital experiences agency</h2>
                        </div>
                    </div>
                </div>
            </section>
            {/*<!-- end page title -->*/}
            {/*<!-- start section -->*/}
            <section className="pb-0 pt-0">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-8 about-content"
                            data-anime='{ "el": "childs", "translateX": [15, 0], "opacity": [0,1], "duration": 600, "delay": 100, "staggervalue": 300, "easing": "easeOutQuad" }'>
                            <h3 className="text-dark-gray fw-600 ls-minus-2px">About us</h3>
                            <p className="w-90 md-w-100">Thaver Tech Pvt Ltd was founded in 2011 by two college friends, Pankaj and
                                Sumeet, who shared a vision of revolutionizing the digital world. Their entrepreneurial path
                                began to take shape during their college years, when their combined skills provided a strong
                                basis.</p>
                            <p>Pankaj, a natural marketer with an eye for opportunities, always believed in the power of
                                innovative communication and relationship building. Sumeet, on the other hand, was a technical
                                wizard, passionate about solving problems through technology and crafting seamless digital
                                experiences.</p>
                            <p>The duo combined their strengths to launch Thaver Tech Pvt Ltd. Their mission was simple yet
                                ambitious: to provide exceptional design, digital, and development services that empower
                                businesses to grow and succeed in a fast-evolving world.</p>
                            <p>What began as a startup soon expanded into a reputable brand that serves customers in a variety
                                of industries. The foundation of Thaver Tech's success has been their dedication to excellence,
                                innovation, and customer satisfaction, positioning them as a leader in their industry.
                            </p>

                        </div>
                        <div className="col-xl-4 col-xl-4">
                            <div className="row transition-inner-all mb-6 lg-mb-5"
                                data-anime='{ "el": "childs", "translateY": [-15, 0], "perspective": [1200,1200], "scale": [1.1, 1], "rotateX": [50, 0], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'>
                                {/*<!-- start team member item -->*/}
                                <div className="col-xl-12 col-lg-6 team-style-08 border-radius-6px md-mb-30px"
                                    data-bottom-top="transform: translateY(-40px)"
                                    data-top-bottom="transform: translateY(40px)">
                                    <a target="_blank" href="https://www.thavertech.com/pankaj-thakur-profile.html"><figure className="mb-0 position-relative overflow-hidden border-radius-6px">
                                        <img src="img/pankaj-thakur.png" alt="Co-founder image" />
                                        <figcaption
                                            className="w-100 h-100 d-flex align-items-end p-13 lg-p-8 md-p-13 sm-p-10 bg-gradient-gray-light-dark-transparent border-radius-6px">
                                            <div className="w-100">
                                                <span className="team-member-name fw-500 alt-font text-white d-block">Pankaj Kumar
                                                    Thakur</span>
                                                <span
                                                    className="member-designation fs-15 lh-20 text-white d-block">Co-Founder</span>
                                            </div>
                                        </figcaption>
                                    </figure></a>

                                </div>
                                {/*<!-- end team member item -->*/}
                            </div>
                        </div>

                        <div className="col-xl-4 col-lg-6">
                            <div className="row row-cols-1  transition-inner-all mb-6 lg-mb-5"
                                data-anime='{ "el": "childs", "translateY": [-15, 0], "perspective": [1200,1200], "scale": [1.1, 1], "rotateX": [50, 0], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'>
                                {/*<!-- start team member item -->*/}
                                <div className="col team-style-08 border-radius-6px md-mb-30px mt-2 md-mt-0"
                                    data-bottom-top="transform: translateY(40px)"
                                    data-top-bottom="transform: translateY(-40px)">
                                    <a target="_blank" href="https://www.thavertech.com/sumeet-verma-profile.html"> <figure className="mb-0 position-relative overflow-hidden border-radius-6px">
                                        <img src="img/sumit-varma.png" alt="Co-founder image" />
                                        <figcaption
                                            className="w-100 h-100 d-flex align-items-end p-13 lg-p-8 md-p-13 sm-p-10 bg-gradient-gray-light-dark-transparent border-radius-6px">
                                            <div className="w-100">
                                                <span className="team-member-name fw-500 alt-font text-white d-block">Sumeet
                                                    Varma</span>
                                                <span
                                                    className="member-designation fs-15 lh-20 text-white d-block">Co-Founder</span>
                                            </div>
                                        </figcaption>
                                    </figure></a>

                                </div>
                                {/*<!-- end team member item -->*/}
                            </div>
                        </div>
                        <div className="col-xl-7 ms-8">
                            <div className="row row-cols-auto row-cols-sm-2"
                                data-anime='{ "el": "childs", "translateX": [50, 0], "opacity": [0,1], "duration": 600, "delay":300, "staggervalue": 150, "easing": "easeOutQuad" }'>
                                {/*<!-- start features box item -->*/}
                                <div className="col align-self-start">
                                    <div className="feature-box text-start ps-30px">
                                        <div className="feature-box-icon position-absolute left-0px top-10px">
                                            <h1
                                                className="fs-85 text-outline text-outline-width-1px text-outline-color-dark-gray fw-700 ls-minus-1px opacity-2 mb-0">
                                                01</h1>
                                        </div>
                                        <div className="feature-box-content last-paragraph-no-margin pt-25 md-pt-17 sm-pt-40px">
                                            <span className="text-dark-gray fs-19 d-inline-block fw-600 mb-5px">Client
                                                Satisfaction</span>
                                            <p>Exceeding expectations, delivering excellence—your satisfaction is our success!
                                            </p>
                                            <span className="w-40px h-3px bg-base-color d-inline-block"></span>
                                        </div>
                                    </div>
                                </div>
                                {/*<!-- end features box item -->*/}
                                {/*<!-- start features box item -->*/}
                                <div className="col align-self-end mt-20 xs-mt-15px">
                                    <div className="feature-box text-start ps-30px">
                                        <div className="feature-box-icon position-absolute left-0px top-10px">
                                            <h1
                                                className="fs-85 text-outline text-outline-width-1px text-outline-color-dark-gray fw-700 ls-minus-1px opacity-2 mb-0">
                                                02</h1>
                                        </div>
                                        <div className="feature-box-content last-paragraph-no-margin pt-25 md-pt-17 sm-pt-40px">
                                            <span className="text-dark-gray fs-19 d-inline-block fw-600 mb-5px">Empower
                                                Growth</span>
                                            <p>We help businesses scale with cutting-edge technology and strategic digital
                                                marketing.</p>
                                            <span className="w-40px h-3px bg-base-color d-inline-block"></span>
                                        </div>
                                    </div>
                                </div>
                                {/*<!-- end features box item -->*/}
                                {/*<!-- start features box item -->*/}
                                <div className="col align-self-start mt-minus-12 xs-mt-15px">
                                    <div className="feature-box text-start ps-30px">
                                        <div className="feature-box-icon position-absolute left-0px top-10px">
                                            <h1
                                                className="fs-85 text-outline text-outline-width-1px text-outline-color-dark-gray fw-700 ls-minus-1px opacity-2 mb-0">
                                                03</h1>
                                        </div>
                                        <div className="feature-box-content last-paragraph-no-margin pt-25 md-pt-17 sm-pt-40px">
                                            <span className="text-dark-gray fs-19 d-inline-block fw-600 mb-5px">Lead Digitally
                                            </span>
                                            <p>We shape the future of digital transformation with expertise and innovation.</p>
                                            <span className="w-40px h-3px bg-base-color d-inline-block"></span>
                                        </div>
                                    </div>
                                </div>
                                {/*<!-- end features box item -->*/}
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/*<!-- end section -->*/}
            {/*<!-- start section -->*/}
            <section style={{ paddingBottom: "0" }}>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-5 md-mb-10px"
                            data-anime='{ "translateY": [0, 0], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'>
                            <div className="icon-with-text-style-08 mb-25px">
                                <div className="feature-box feature-box-left-icon-middle">
                                    <div
                                        className="feature-box-icon feature-box-icon-rounded w-50px h-50px rounded-circle bg-base-color me-15px">
                                        <i className="bi bi-star-fill text-dark-gray"></i>
                                    </div>
                                    <div className="feature-box-content">
                                        <span
                                            className="d-inline-block fs-15 lh-24 fw-700 text-dark-gray text-uppercase text-decoration-line-bottom">5
                                            star rating Digital Marketing agency </span>
                                    </div>
                                </div>
                            </div>
                            <h3 className="text-dark-gray fw-600 ls-minus-2px">We're a creative <br />digital agency.</h3>
                        </div>
                        <div className="col-lg-7"
                            data-anime='{ "el": "childs", "translateY": [15, 0], "opacity": [0,1], "duration": 300, "delay": 0, "staggervalue": 100, "easing": "easeOutQuad" }'>
                            <div className="row">
                                <div className="col-md-3">
                                    <div className="fs-19 fw-600 text-dark-gray">Our vision</div>
                                </div>
                                <div className="col-md-9 last-paragraph-no-margin">
                                    <p>To become a world leader in offering cutting-edge design, digital, and development
                                        solutions that enable companies to turn concepts into reality and experience long-term
                                        success in the digital age.</p>
                                </div>
                            </div>
                            <div className="separator-line-2px bg-dark-gray mt-35px mb-35px"></div>
                            <div className="row">
                                <div className="col-md-3">
                                    <div className="fs-19 fw-600 text-dark-gray">Our mission</div>
                                </div>
                                <div className="col-md-9 last-paragraph-no-margin mission">
                                    <p>To provide outstanding, customer-focused services by combining strategy, technology, and
                                        creativity.</p>
                                    <p>To build enduring relationships by surpassing customer expectations by creativity and
                                        excellence.</p>
                                    <p>To make a difference by helping companies prosper in a cutthroat, constantly changing
                                        digital environment.</p>
                                    <p>To stay ahead of the curve in the fields of marketing and technology by always
                                        innovating, learning, and adapting.</p>
                                </div>
                            </div>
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
            </div></div>
    )
}

export default page