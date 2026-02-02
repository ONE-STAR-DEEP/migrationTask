import Navbar from '@/app/components/navbar'
import React from 'react'

const page = () => {
  return (
    <div>
        <Navbar />
        <section className="p-0 top-space-margin page-title-center-alignment">
        <div className="container">
            <div className="row align-items-center justify-content-center extra-very-small-screen">
                <div className="col-xl-8 col-lg-10 text-center position-relative page-title-extra-large"
                    data-anime='{ "el": "childs", "translateY": [-10, 0], "opacity": [0,1], "duration": 300, "delay": 0, "staggervalue": 300, "easing": "easeOutQuad" }'>
                    <h1 className="fw-700 text-dark-gray mb-20px ls-minus-2px">Development</h1>
                    <h2 className="fw-400 ls-0px mb-0">Crafting Digital Excellence Efficiently</h2>
                </div>
            </div>
        </div>
    </section>
    {/*<!-- end page title -->*/}
    {/*<!-- start section -->*/}
    <section className="services-padding">
        <div className="container-fluid">
            <div className="row">
                <div className="col-xl-6 col-lg-6"
                    data-anime='{ "el": "childs", "translateX": [50, 0], "opacity": [0,1], "duration": 1200, "delay": 0, "staggervalue": 150, "easing": "easeOutQuad" }'>

                    <h2 className=" fw-600  " style={{ color: "#ffcb47" }}>From concept to creation, <br/> We develop it all</h2>
                    <span className="fs-14 fw-600 text-dark-gray text-uppercase d-block mb-15px"><i
                            className="bi bi-patch-check-fill fs-15 text-dark-gray me-5px"></i> Result driven digital
                        marketing agency</span>
                    <span
                        className="ps-15px pe-15px m-5px text-uppercase text-dark-gray fs-12 fw-600 border-radius-100px bg-white box-shadow-small d-inline-block">ERP</span>
                    <span
                        className="ps-15px pe-15px m-5px text-uppercase text-dark-gray fs-12 fw-600 border-radius-100px bg-white box-shadow-small d-inline-block">CMS/CRM</span>
                    <span
                        className="ps-15px pe-15px m-5px text-uppercase text-dark-gray fs-12 fw-600 border-radius-100px bg-white box-shadow-small d-inline-block">AI/ML</span>
                    <span
                        className="ps-15px pe-15px m-5px text-uppercase text-dark-gray fs-12 fw-600 border-radius-100px bg-white box-shadow-small d-inline-block">Mobile
                        Application</span>
                    <span
                        className="ps-15px pe-15px m-5px text-uppercase text-dark-gray fs-12 fw-600 border-radius-100px bg-white box-shadow-small d-inline-block">Ecommerce</span>


                    <span
                        className="ps-15px pe-15px m-5px text-uppercase text-dark-gray fs-12 fw-600 border-radius-100px bg-white box-shadow-small d-inline-block">Web
                        Application</span>

                </div>
                <div className="col-xl-5 col-lg-6 offset-xl-1"
                    data-anime='{ "el": "childs", "translateX": [-50, 0], "opacity": [0,1], "duration": 1200, "delay": 0, "staggervalue": 150, "easing": "easeOutQuad" }'>
                    <p className="w-100 lg-w-100">We provide cutting-edge development solutions to meet your business needs.
                        Our Web Development services ensure a robust online presence with high-performance, scalable,
                        and secure websites. Whether you need a customized application, ERP, or CRM, we design and
                        develop solutions that streamline operations and enhance efficiency.</p>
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
                        Development Services</h3>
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
                    <span className="fs-25 fw-600 text-dark-gray mb-5px d-block position-relative">Web Development & Customized Application</span>
                    <div className="position-relative last-paragraph-no-margin">

                        <ul className="ps-0 mb-0">
                                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Effective customer
                                                interactions
                                            </li>
                                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Streamlined business
                                                operations
                                            </li>
                                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Seamless integration with
                                                third-party tools</li>
                                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Secure access and
                                                Multi-user
                                                access</li>
                                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Content management
                                                capabilities
                                            </li>
                                        </ul>

                        <a href="/services/development/web-dev-company"
                            className="btn btn-large mt-40px btn-expand-ltr text-dark-gray btn-rounded fw-700"><span
                                className="bg-base-color"></span>read more..</a>
                    </div>
                </div>
                {/*<!-- end process step item -->*/}
                {/*<!-- start process step item -->*/}
            <div className="col process-step-style-10 ps-5 pe-5   position-relative  md-mt-0 hover-box">
                    <div className="process-step-icon-box position-absolute top-minus-2px right-25px md-left-0px">
                        <div
                            className="number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray">
                            02</div>
                    </div>
                    <span className="fs-25 fw-600 text-dark-gray mb-5px d-block position-relative">ERP</span>
                    <div className="position-relative last-paragraph-no-margin">
                         <ul className="ps-0 mb-0">
                                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Easy to Navigate</li>
                                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Maintain & Integrate new
                                                functionalities</li>
                                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Email & Sms Responders
                                                for
                                                various Events</li>
                                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Order Management and
                                                Event
                                                Reminders</li>
                                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Content management
                                                capabilities
                                            </li>
                                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Role Managers modules and
                                                much
                                                more</li>
                                        </ul>

                        <a href="/services/development/erp"
                            className="btn btn-large mt-40px btn-expand-ltr text-dark-gray btn-rounded fw-700"><span
                                className="bg-base-color"></span>read more..</a>
                    </div>
                </div>
                {/*<!-- end process step item -->*/}
                {/*<!-- start process step item -->*/}
                <div className="col process-step-style-10 ps-5 pe-5 position-relative  md-mt-0 hover-box">

                    <div>
                        <div className="process-step-icon-box position-absolute top-minus-2px right-25px md-left-0px">
                            <div
                                className="number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray">
                                03</div>
                        </div>
                        <span className="fs-25 fw-600 text-dark-gray mb-5px d-block position-relative">CRM</span>
                        <div className="position-relative last-paragraph-no-margin">
                            <ul className="ps-0 mb-0">
                                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Creating and editing
                                                content
                                            </li>
                                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>User and role-based
                                                administration</li>
                                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Security</li>
                                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Multichannel scalability
                                            </li>
                                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Flexibility, scalability,
                                                and
                                                performance</li>
                                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Personalization and
                                                analytics
                                            </li>
                                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Content and commerce
                                                integration</li>
                                        </ul>

                            <a href="/services/development/crm"
                                className="btn btn-large mt-40px btn-expand-ltr text-dark-gray btn-rounded fw-700"><span
                                    className="bg-base-color"></span>read more..</a>
                        </div>
                    </div>
                </div>
                {/*<!-- end process step item -->*/}
                {/*<!-- start process step item -->*/}
                <div className="col process-step-style-10 ps-5 pe-5   position-relative  md-mt-0 hover-box">
                    <div className="process-step-icon-box position-absolute top-minus-2px right-25px md-left-0px">
                        <div
                            className="number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray">
                            04</div>
                    </div>
                    <span className="fs-25 fw-600 text-dark-gray mb-5px d-block position-relative">Mobile Application</span>
                    <div className="position-relative last-paragraph-no-margin">
                        <ul className="ps-0 mb-0">
                                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Effective customer
                                                interactions
                                            </li>
                                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Streamlined business
                                                operations
                                            </li>
                                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Seamless integration with
                                                third-party tools</li>
                                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Secure access</li>
                                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Multi-user access</li>
                                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Content management
                                                capabilities
                                            </li>
                                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Scalability</li>
                                        </ul>

                        <a href="/services/development/mobile-development"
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
                    style={{ backgroundImage: "url(/img/services/development-banner.jpg)" }}
                    data-anime='{ "el": "childs", "translateY": [15, 0], "translateX": [15, 0], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'>
                    <div className="overlap-content">
                        <div className="row">
                            <div className="col-12">
                                <div className="fs-22 fw-600">Why is Thaver Tech recognized as the best website development
                                    company in Delhi NCR</div>
                            </div>
                            <div className="col-12 last-paragraph-no-margin">
                                <p>Thaver Tech is recognized as a leading website development company for its expertise
                                    in creating high-performance, scalable, and secure web solutions. We specialize in
                                    custom web development, e-commerce solutions, CMS platforms, and enterprise
                                    applications, ensuring businesses get robust digital platforms tailored to their
                                    needs. Our team of expert developers leverages the latest technologies to build
                                    responsive, user-friendly, and feature-rich websites that drive engagement and
                                    conversions.</p>
                                <p>With a strong focus on innovation and seamless functionality, Thaver Tech has
                                    successfully delivered numerous projects across industries, helping businesses
                                    establish a strong online presence and achieve long-term success.</p>
                            </div>
                        </div>
                        <div className="separator-line-1px bg-white mt-35px mb-35px"></div>
                        <div className="row">
                            <div className="col-12">
                                <div className="fs-22 fw-600 ">How Thaver Tech helped a client achieve a remarkable website
                                    transformation – A success story from the best website development company in Delhi
                                    NCR</div>
                            </div>
                            <div className="col-12 mt-2 last-paragraph-no-margin">
                                <b>Thaver Tech View :-</b>
                                <p>Transit Pod Services, a premium sleeping pods provider, partnered with us to develop
                                    a seamless and user-friendly online booking platform. Our expert website development
                                    services helped create a responsive, high-speed, and intuitive website that allows
                                    travelers to book sleeping pods effortlessly. By integrating real-time booking,
                                    secure payment gateways, and an optimized user experience, we enhanced customer
                                    convenience and streamlined business operations. As a result, Transit Pod Services
                                    experienced a 50% increase in online bookings and improved customer satisfaction.
                                </p>

                                <b>Client View :-</b>
                                <p>Partnering with Thaver Tech was the best decision for our business. Their website
                                    development expertise helped us create an easy-to-use and efficient booking platform
                                    for our sleeping pods. Since launching our new website, we've seen a 50% increase in
                                    online bookings and a significant improvement in customer experience. Their team
                                    understood our vision and delivered beyond expectations. Highly recommended!</p>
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
                                <span className="accordion-title">Why does my business need a professionally developed website?</span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                    A well-built website acts as your business's digital identity. It builds trust, attracts potential customers, and allows 24/7 access to your services. Whether you want to increase leads, improve visibility, or sell online, a professionally developed website makes your business more competitive and credible in today's market.
                                </p>
                            </div>
                        </div>


                        <div className="accordion-item">
                            <button id="accordion-button-14" aria-expanded="false">
                                <span className="accordion-title">What makes ThaverTech the best website development company?
                                </span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                    ThaverTech combines cutting-edge design, robust coding, and SEO-ready structures to deliver high-performance websites that meet the needs of modern businesses. We specialize in creating custom, user-friendly, and scalable websites that help companies thrive online.
                                </p>
                            </div>
                        </div>
                        <div className="accordion-item">
                            <button id="accordion-button-15" aria-expanded="false">
                                <span className="accordion-title">What types of websites do you develop?
                                </span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                    We develop all types of websites, including static websites, dynamic websites, e-commerce platforms, CMS websites (such as WordPress), and web portals for industries ranging from education to hospitality and startups.
                                </p>
                            </div>
                        </div>
                        <div className="accordion-item">
                            <button id="accordion-button-16" aria-expanded="false">
                                <span className="accordion-title">Do you provide mobile-responsive website design?
                                </span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                   Yes, every website we create is mobile-responsive, ensuring a seamless experience across smartphones, tablets, and desktops — a must for today's users and search rankings.
                                </p>
                            </div>
                        </div>
                        <div className="accordion-item">
                            <button id="accordion-button-17" aria-expanded="false">
                                <span className="accordion-title">How long does it take to develop a website?
                                </span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                    Website development timelines vary depending on the project scope, but a standard website typically takes between 2 and 4 weeks. We ensure timely delivery without compromising quality.
                                </p>
                            </div>
                        </div>
                        <div className="accordion-item">
                            <button id="accordion-button-18" aria-expanded="false">
                                <span className="accordion-title">Is SEO included in your web development services?
                                </span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                   Absolutely! Our websites are SEO-optimized with clean code, fast load speeds, mobile-friendliness, and proper metadata to help your business rank better on Google.
                                </p>
                            </div>
                        </div>
                        <div className="accordion-item">
                            <button id="accordion-button-19" aria-expanded="false">
                                <span className="accordion-title">Can I update my website content after it has been launched?
                                </span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                   Yes, we offer CMS-based websites (such as WordPress) that allow you to easily update content, images, blogs, and more — no technical skills required.
                                </p>
                            </div>
                        </div>

                        <div className="accordion-item">
                            <button id="accordion-button-20" aria-expanded="false">
                                <span className="accordion-title">Do you offer website redesign services?
                                </span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                   Yes, we specialize in redesigning outdated websites into modern, fast, and conversion-optimized platforms that align with your business goals.
                                </p>
                            </div>
                        </div>
                        <div className="accordion-item">
                            <button id="accordion-button-20" aria-expanded="false">
                                <span className="accordion-title">Will I get support after the website is live?
                                </span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                  Of course! We offer post-launch support, including bug fixes, performance monitoring, minor updates, and hosting guidance so your site always stays up and running.


                                </p>
                            </div>
                        </div>
                        <div className="accordion-item">
                            <button id="accordion-button-20" aria-expanded="false">
                                <span className="accordion-title">Do you also provide hosting and domain services?

                                </span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                  Yes, we help you choose the right hosting and domain provider and can even set it up for you to ensure a smooth deployment and optimal performance.
                                </p>
                            </div>
                        </div>
                         <div className="accordion-item">
                            <button id="accordion-button-20" aria-expanded="false">
                                <span className="accordion-title">How can a professionally developed website benefit my business?

                                </span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                  A professionally developed website builds credibility, attracts leads, and provides a 24/7 online presence. With ThaverTech, you get a site that drives real business results.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </section>
    {/*<!--end faq section -->*/}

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