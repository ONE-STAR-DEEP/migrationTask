import Navbar from '@/app/components/navbar'

const page = () => {
  return (
    <div>
        <Navbar />
        <section className="p-0 page-title-center-alignment">
        <div className="container">
            <div className="row align-items-center justify-content-center extra-very-small-screen">
                <div className="col-xl-8 col-lg-10 text-center position-relative page-title-extra-large"
                    data-anime='{ "el": "childs", "translateY": [-10, 0], "opacity": [0,1], "duration": 300, "delay": 0, "staggervalue": 300, "easing": "easeOutQuad" }'>
                    <h1 className="fw-700 text-dark-gray mb-20px ls-minus-2px">Design</h1>
                    <h2 className="fw-400 ls-0px mb-0">Perfect solution for your business</h2>
                </div>
            </div>
        </div>
    </section>
    {/*<!-- end page title -->*/}
    {/*<!-- start section -->*/}
    <section className="services-padding">
        <div className="container-fluid">
            <div className="row">
                <div className="col-xl-5 col-lg-6"
                    data-anime='{ "el": "childs", "translateX": [50, 0], "opacity": [0,1], "duration": 1200, "delay": 0, "staggervalue": 150, "easing": "easeOutQuad" }'>

                    <h2 className=" fw-600 " style={{ color: "#ffcb47" }}>Dream it, <br/> We’ll Create it.</h2>
                    <span className="fs-14 fw-600 text-dark-gray text-uppercase d-block mb-15px"><i
                            className="bi bi-patch-check-fill fs-15 text-dark-gray me-5px"></i> Result driven digital
                        marketing agency</span>
                    <span
                        className="ps-15px pe-15px m-5px text-uppercase text-dark-gray fs-12 fw-600 border-radius-100px bg-white box-shadow-small d-inline-block">UI/UX</span>
                    <span
                        className="ps-15px pe-15px m-5px text-uppercase text-dark-gray fs-12 fw-600 border-radius-100px bg-white box-shadow-small d-inline-block">Landing
                        pages</span>
                    <span
                        className="ps-15px pe-15px m-5px text-uppercase text-dark-gray fs-12 fw-600 border-radius-100px bg-white box-shadow-small d-inline-block">Wireframes</span>
                    <span
                        className="ps-15px pe-15px m-5px text-uppercase text-dark-gray fs-12 fw-600 border-radius-100px bg-white box-shadow-small d-inline-block">Redisigns</span>
                    <span
                        className="ps-15px pe-15px m-5px text-uppercase text-dark-gray fs-12 fw-600 border-radius-100px bg-white box-shadow-small d-inline-block">Responsive
                        design</span>
                    <span
                        className="ps-15px pe-15px m-5px text-uppercase text-dark-gray fs-12 fw-600 border-radius-100px bg-white box-shadow-small d-inline-block">Website
                        AMC</span>

                </div>
                <div className="col-xl-6 col-lg-6 offset-xl-1"
                    data-anime='{ "el": "childs", "translateX": [-50, 0], "opacity": [0,1], "duration": 1200, "delay": 0, "staggervalue": 150, "easing": "easeOutQuad" }'>
                    <p className="w-100 lg-w-100 fs-sm-16 fs-20 ">We specialize in designing visually appealing and
                        high-performing websites
                        tailored to your needs. Our Website Design services offer a range of solutions, from static and
                        dynamic website design to responsive and custom website design, ensuring a seamless user
                        experience across all devices. Whether you're looking for a website redesign or an upgrade, we
                        bring your vision to life with creativity and precision.</p>



                </div>
            </div>
        </div>
    </section>
    {/*<!-- end section -->*/}

    {/*<!-- start section -->*/}
    <section className="p-0 services-padding">
        <div className="container-fluid pb-5 xs-pb-8">
            <div className="row justify-content-center text-center text-lg-start">
                <div className="col-lg-6 col-md-9 col-sm-8 md-mb-4 text-center">
                    <h3 className="alt-font fw-700  lg-w-100 m-0 ls-minus-1px"
                        data-anime='{ "el": "lines", "translateY": [30, 0], "translateX": [30, 0], "opacity": [0,1], "delay": 0, "staggervalue": 250, "easing": "easeOutQuad" }'>
                        Design Services</h3>
                </div>
            </div>
        </div>
        <div className="container-fluid">
            <div className="row row-cols-1 mt-5 row-cols-lg-3 row-cols-md-2 m-0 justify-content-center"
                data-anime='{ "el": "childs", "translateY": [40, 0], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'>
                {/*<!-- start process step item -->*/}
                <div className="col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box">
                    <div className="process-step-icon-box position-absolute top-minus-2px right-25px md-left-0px">
                        <div
                            className="number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray">
                            01</div>
                    </div>
                    <span className="fs-25 fw-600 text-dark-gray mb-5px d-block position-relative">Website Creation</span>
                    <div className="position-relative last-paragraph-no-margin">

                        <ul className="ps-0 mb-0">
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Static Website Design</li>
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Dynamic Website Design</li>
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Responsive Website Design</li>
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Custom Website Design</li>
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Website Redesign</li>
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Website Upgrade</li>
                        </ul>

                        <a href="/services/design/websiteCreation"
                            className="btn btn-large mt-40px btn-expand-ltr text-dark-gray btn-rounded fw-700"><span
                                className="bg-base-color"></span>read more..</a>
                    </div>
                </div>
                {/*<!-- end process step item -->*/}
                {/*<!-- start process step item -->*/}
                <div className="col process-step-style-10 ps-5 pe-5  position-relative  md-mt-0 hover-box">
                    <div className="process-step-icon-box position-absolute top-minus-2px right-25px md-left-0px">
                        <div
                            className="number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray">
                            02</div>
                    </div>
                    <span className="fs-25 fw-600 text-dark-gray mb-5px d-block position-relative">AMC</span>
                    <div className="position-relative last-paragraph-no-margin">
                        <ul className="ps-0 mb-0">
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Website Maintenance</li>
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Image and Text Change</li>
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Data Backup</li>
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Bug/Error Mixup</li>
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Browser Compatibility Check</li>
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Website Security Audit</li>
                        </ul>

                        <a href="/services/design/amc"
                            className="btn btn-large mt-40px btn-expand-ltr text-dark-gray btn-rounded fw-700"><span
                                className="bg-base-color"></span>read more..</a>
                    </div>
                </div>
                {/*<!-- end process step item -->*/}

            </div>
        </div>
    </section>
    {/*<!-- end section -->*/}

    {/*<!-- start section -->*/}
    <section className="pb-0 ">
        <div className="container-fluid ps-0 pe-0">
            <div className="row g-0">
                <div className="col-12 bg-img skrollr-parallax mx-auto p-8 position-relative" data-bottom-top="width: 100%"
                    data-center-top="width: 100%;" data-parallax-background-ratio="0.5"
                    style={{ backgroundImage: "url(/img/services/service-img-2.png)" }}
                    data-anime='{ "el": "childs", "translateY": [15, 0], "translateX": [15, 0], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'>
                    <div className="overlap-content">
                        <div className="row">
                            <div className="col-12">
                                <div className="fs-22 fw-600 ">Why is Thaver Tech recognized as the best
                                    web designing company in Delhi NCR</div>
                            </div>
                            <div className="col-12 last-paragraph-no-margin">
                                <p>Thaver Tech is recognized as the best website design company for its expertise in
                                    creating stunning, user-friendly, and high-performing websites. Our team specializes
                                    in static and dynamic website design, responsive web design, and custom website
                                    development, ensuring a seamless and engaging user experience. Whether it's a
                                    website redesign or an upgrade, we craft websites that are visually appealing and
                                    functionally superior. Our commitment to innovation and excellence makes us the
                                    preferred choice for businesses looking to establish a strong online presence.</p>
                            </div>
                        </div>
                        <div className="separator-line-1px bg-dark-gray mt-35px mb-35px"></div>
                        <div className="row">
                            <div className="col-12">
                                <div className="fs-22 fw-600 ">How Thaver Tech helped a client achieve a
                                    remarkable website transformation – A success story from a leading web designing
                                    company in Delhi NCR</div>
                            </div>
                            <div className="col-12 mt-2 last-paragraph-no-margin">
                                <b>Thaver Tech View :-</b>
                                <p>Orangedmc, a premier travel guide company, needed a modern and highly functional
                                    website to showcase its diverse travel packages and services. Our custom website
                                    design and responsive development helped them create a visually appealing and
                                    easy-to-navigate platform. With optimized performance, fast loading speeds, and
                                    mobile compatibility, Orangedmc saw a 70% increase in website traffic and a 50% rise
                                    in customer inquiries.</p>

                                <b>Client View :-</b>
                                <p>Partnering with Thaver Tech was the best decision for our travel business. Their
                                    expert website design services gave us a stunning and functional platform that
                                    attracted more travelers and increased engagement. With a 70% boost in website
                                    traffic and a 50% increase in customer inquiries, our business is thriving. We
                                    highly recommend Thaver Tech for professional website design solutions!</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    </section>
    {/*<!-- end section -->*/}

    {/*<!-- start faq section -->*/}


    <section className="big-section">
        <div className="container">
            <div className="row">
                <div className="col-xxl-4 col-lg-5 position-relative md-mb-25px"
                    data-anime='{ "el": "childs", "translateX": [-50, 0], "opacity": [0,1], "duration": 1200, "delay": 0, "staggervalue": 150, "easing": "easeOutQuad" }'>
                    <h2 style={{ lineHeight: "4.5rem" }} className="fw-700 alt-font text-dark-gray ls-minus-2px">Frequently
                        Asked Questions</h2>

                    <div><span
                            className="text-dark-gray fs-30 me-5px align-middle fancy-text-style-4 ls-minus-1px">&#128075;
                            Say <span className="fw-600"
                                data-fancy-text='{ "effect": "rotate", "string": ["hello!", "hi!"] }'></span></span>
                    </div>
                </div>
                <div className="col-xxl-7 col-lg-7 offset-xxl-1">

                    <div className="accordion">
                        <div className="accordion-item">
                            <button id="accordion-button-1" aria-expanded="false">
                                <span className="accordion-title">What does a web design company do?</span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                    A web design company like ThaverTech crafts visually appealing, user-friendly, and
                                    responsive websites. We ensure your site reflects your brand and works seamlessly
                                    across
                                    devices.
                                </p>
                            </div>
                        </div>


                        <div className="accordion-item">
                            <button id="accordion-button-14" aria-expanded="false">
                                <span className="accordion-title">Why should I hire a professional web design company?
                                </span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                    Hiring a professional ensures your website is modern, fast, mobile-optimized, and
                                    SEO-friendly—key factors for converting visitors into customers.
                                </p>
                            </div>
                        </div>
                        <div className="accordion-item">
                            <button id="accordion-button-15" aria-expanded="false">
                                <span className="accordion-title">What is the cost of web design?
                                </span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                    Costs vary depending on project size and features. At ThaverTech, we offer
                                    customized
                                    packages starting at budget-friendly rates tailored to your goals.
                                </p>
                            </div>
                        </div>
                        <div className="accordion-item">
                            <button id="accordion-button-16" aria-expanded="false">
                                <span className="accordion-title">Will my website be mobile-friendly?
                                </span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                    Yes. We design fully responsive websites that adapt smoothly to all screen sizes,
                                    from
                                    desktops to smartphones.
                                </p>
                            </div>
                        </div>
                        <div className="accordion-item">
                            <button id="accordion-button-17" aria-expanded="false">
                                <span className="accordion-title">Can I update my website myself after it's built?
                                </span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                    Absolutely. We build websites using user-friendly CMS platforms, such as WordPress,
                                    enabling
                                    you to easily update content without requiring technical skills.
                                </p>
                            </div>
                        </div>
                        <div className="accordion-item">
                            <button id="accordion-button-18" aria-expanded="false">
                                <span className="accordion-title">How long does it take to design a website?
                                </span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                    Most websites take 1 to 4 weeks, depending on features and client feedback. We
                                    always stick
                                    to the timeline discussed during the consultation.
                                </p>
                            </div>
                        </div>
                        <div className="accordion-item">
                            <button id="accordion-button-19" aria-expanded="false">
                                <span className="accordion-title">Will my website be SEO-optimized?
                                </span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                    Yes. ThaverTech ensures your website is designed with SEO best practices—from fast
                                    loading
                                    speed to keyword-optimized structure—for better Google rankings.
                                </p>
                            </div>
                        </div>
                        <div className="accordion-item">
                            <button id="accordion-button-20" aria-expanded="false">
                                <span className="accordion-title">What if I already have a website? Can you redesign it?
                                </span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                    Of course. We offer redesign services to enhance outdated websites with fresh
                                    designs,
                                    better UX, and improved functionality.
                                </p>
                            </div>
                        </div>
                        <div className="accordion-item">
                            <button id="accordion-button-20" aria-expanded="false">
                                <span className="accordion-title">Do you offer support after the website is live?
                                </span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                    Yes, we offer ongoing support and maintenance plans to ensure your website stays
                                    secure,
                                    updated, and high-performing.
                                </p>
                            </div>
                        </div>
                        <div className="accordion-item">
                            <button id="accordion-button-20" aria-expanded="false">
                                <span className="accordion-title">How does a well-designed website benefit my business?
                                </span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                    A professionally designed site boosts brand trust, keeps users engaged longer,
                                    improves
                                    conversions, and gives your business a competitive digital edge.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </section>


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
                    <a href="#" className="footer-logo d-inline-block"><img src="/img/logo.jpg" data-at2x="/img/logo.jpg"
                            alt="Thaver tech logo"/></a>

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
                        43, Faridabad, <br/>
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