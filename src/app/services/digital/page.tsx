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
                    <h1 className="fw-700 text-dark-gray mb-20px ls-minus-2px">Digital</h1>
                    <h2 className="fw-400 ls-0px mb-0">Transforming Ideas into Digital Experiences</h2>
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

                    <h2 className=" fw-600  " style={{ color: "#ffcb47" }}>Crafting Your Digital Presence</h2>
                    <span className="fs-14 fw-600 text-dark-gray text-uppercase d-block mb-15px"><i
                            className="bi bi-patch-check-fill fs-15 text-dark-gray me-5px"></i> Result driven digital
                        marketing agency</span>
                    <span
                        className="ps-15px pe-15px m-5px text-uppercase text-dark-gray fs-12 fw-600 border-radius-100px bg-white box-shadow-small d-inline-block">SEO</span>
                    <span
                        className="ps-15px pe-15px m-5px text-uppercase text-dark-gray fs-12 fw-600 border-radius-100px bg-white box-shadow-small d-inline-block">SMO
                    </span>
                    <span
                        className="ps-15px pe-15px m-5px text-uppercase text-dark-gray fs-12 fw-600 border-radius-100px bg-white box-shadow-small d-inline-block">ORM</span>
                    <span
                        className="ps-15px pe-15px m-5px text-uppercase text-dark-gray fs-12 fw-600 border-radius-100px bg-white box-shadow-small d-inline-block">PPC</span>

                    <span
                        className="ps-15px pe-15px m-5px text-uppercase text-dark-gray fs-12 fw-600 border-radius-100px bg-white box-shadow-small d-inline-block">CRM</span>

                    <span
                        className="ps-15px pe-15px m-5px text-uppercase text-dark-gray fs-12 fw-600 border-radius-100px bg-white box-shadow-small d-inline-block">Data
                        Analysis</span>
                    <span
                        className="ps-15px pe-15px m-5px text-uppercase text-dark-gray fs-12 fw-600 border-radius-100px bg-white box-shadow-small d-inline-block">E-commerce
                        Marketing</span>


                </div>
                <div className="col-xl-5 col-lg-6 offset-xl-1"
                    data-anime='{ "el": "childs", "translateX": [-50, 0], "opacity": [0,1], "duration": 1200, "delay": 0, "staggervalue": 150, "easing": "easeOutQuad" }'>
                    <p className="w-100 lg-w-100 fs-20">
                        We are a leading digital marketing agency in Delhi NCR, offering expert solutions to boost your
                        online presence. Our SEO services improve search rankings, driving organic traffic and
                        conversions. With SMO, we create engaging content for strong brand visibility. Our PPC campaigns
                        ensure targeted reach, generating quality leads. We also provide ORM to maintain a positive
                        brand reputation online.
                    </p>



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
                        Digital Services</h3>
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
                    <span className="fs-25 fw-600 text-dark-gray mb-5px d-block position-relative">SEO</span>
                    <div className="position-relative last-paragraph-no-margin">

                        <ul className="ps-0 mb-0">
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>ON Page Optimisation</li>
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>OFF Page Optimisation</li>
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Link Building Services</li>
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Drive Organic Traffic</li>
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Ranked on Top Search Engine
                            </li>
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Follow White Hat Methods</li>
                        </ul>

                        <a href="/services/digital/seo"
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
                    <span className="fs-25 fw-600 text-dark-gray mb-5px d-block position-relative">SMO</span>
                    <div className="position-relative last-paragraph-no-margin">
                        <ul className="ps-0 mb-0">
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Social Media Profile Creation
                            </li>
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Content Posting</li>
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Content Circulation</li>
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Group Creation</li>
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Quiz / Contest Organise</li>
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Increase Follwers</li>
                        </ul>

                        <a href="/services/digital/smo"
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
                        <span className="fs-25 fw-600 text-dark-gray mb-5px d-block position-relative">ORM</span>
                        <div className="position-relative last-paragraph-no-margin">
                            <ul className="ps-0 mb-0">
                                <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Complete Care of Digital
                                    Reputation</li>
                                <li><i className="fa fa-solid fa-check fs-17 me-2"></i>ROI Based Approach</li>
                                <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Write Brand Story</li>
                                <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Create Campaign for Brand
                                </li>
                                <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Paid Program Integration (
                                    PPC )</li>
                                <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Innovation Introduction</li>
                            </ul>

                            <a href="/services/digital/orm"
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
                    <span className="fs-25 fw-600 text-dark-gray mb-5px d-block position-relative">PPC</span>
                    <div className="position-relative last-paragraph-no-margin">
                        <ul className="ps-0 mb-0">
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Keyword Research and Strategy
                            </li>
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Ad Creation and Copywriting
                            </li>
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Campaign Setup and Configuration
                            </li>
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Landing Page Optimization</li>
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Bid Management</li>
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Reporting and Analytics
                            </li>
                            <li><i className="fa fa-solid fa-check fs-17 me-2"></i>Remarketing / Retargeting</li>
                        </ul>

                        <a href="/services/digital/ppc"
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
                    style={{ backgroundImage: "url(/img/services/Digital-bg.jpg)" }}
                    data-anime='{ "el": "childs", "translateY": [1, 0], "translateX": [15, 0], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'>
                    <div className="overlap-content">
                        <div className="row">
                            <div className="col-12">
                                <div className="fs-22 fw-600">Why Thaver Tech is the Best Digital Marketing Agency in Delhi
                                    NCR ?</div>
                            </div>
                            <div className="col-12 last-paragraph-no-margin">
                                <p>
                                    Thaver Tech is a top digital marketing agency, known for its expertise
                                    in SEO, SMO, PPC, and Online Reputation Management (ORM). Our data-driven strategies
                                    help businesses rank higher on search engines, increase social media engagement, and
                                    drive targeted traffic. With a focus on measurable results, we enhance brand
                                    visibility, boost conversions, and ensure long-term digital success. Our customized
                                    approach and years of experience make us the preferred choice for businesses aiming
                                    to thrive online.
                                </p>
                            </div>
                        </div>
                        <div className="separator-line-1px bg-white mt-35px mb-35px"></div>
                        <div className="row">
                            <div className="col-12">
                                <div className="fs-22 fw-600 ">Success Story: How Thaver Tech Helped a Client Achieve Top
                                    Google Rankings</div>
                            </div>
                            <div className="col-12 mt-2 last-paragraph-no-margin">
                                <b>Thaver Tech View :-</b>
                                <p>Zone by The Park, a leading hotel chain in India, partnered with us to improve its
                                    online presence and increase direct bookings. Through SEO optimization, we secured
                                    first-page Google rankings for high-intent keywords. This led to a significant boost
                                    in website traffic, higher occupancy rates, and a 50% increase in direct bookings.

                                </p>

                                <b>Client View :-</b>
                                <p>Partnering with Thaver Tech was a game-changer for Zone by The Park. Their expert SEO
                                    strategies placed our hotels at the top of Google search results, increasing
                                    visibility across multiple locations in India. Thanks to their efforts, our direct
                                    bookings grew by 50%, and our brand gained stronger online recognition. We highly
                                    recommend Thaver Tech for exceptional digital marketing solutions!</p>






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
                                <span className="accordion-title">What Is Digital Marketing and Why Does Your Business Need
                                    It?</span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                    Digital marketing is the strategic promotion of your brand through online channels
                                    like Google, social media, email, and websites. In today's connected world, it helps
                                    your business get found by the right people at the right time. With ThaverTech's
                                    digital marketing expertise, you gain more visibility, qualified leads, improved
                                    customer engagement, and measurable growth—all while reducing marketing costs. It's
                                    not just marketing—it's smart business growth.
                                </p>
                            </div>
                        </div>


                        <div className="accordion-item">
                            <button id="accordion-button-14" aria-expanded="false">
                                <span className="accordion-title">What services does ThaverTech offer as a digital marketing
                                    agency?
                                </span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                    ThaverTech provides end-to-end digital marketing solutions including SEO, social
                                    media marketing, Google Ads (PPC), email marketing, content marketing, and website
                                    design. Our services are tailored to help businesses online effectively.
                                </p>
                            </div>
                        </div>
                        <div className="accordion-item">
                            <button id="accordion-button-15" aria-expanded="false">
                                <span className="accordion-title">Why should I choose ThaverTech over other digital
                                    marketing agencies?
                                </span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                    ThaverTech focuses on result-driven strategies, ROI-focused campaigns, and client
                                    transparency. With years of experience and a team of certified marketers, we deliver
                                    consistent performance and long-term growth for your brand.
                                </p>
                            </div>
                        </div>
                        <div className="accordion-item">
                            <button id="accordion-button-16" aria-expanded="false">
                                <span className="accordion-title">How does ThaverTech improve my website’s Google rankings?
                                </span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                    Our SEO experts perform in-depth keyword research, competitor analysis, on-page
                                    optimization, link building, and content marketing to help your website rank higher
                                    on Google search results.
                                </p>
                            </div>
                        </div>
                        <div className="accordion-item">
                            <button id="accordion-button-17" aria-expanded="false">
                                <span className="accordion-title">Is ThaverTech suitable for startups and small businesses?
                                </span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                    Absolutely! We create custom digital marketing strategies based on your business
                                    goals and budget. Whether you're a startup or an SME, ThaverTech is here to scale
                                    your online presence.
                                </p>
                            </div>
                        </div>
                        <div className="accordion-item">
                            <button id="accordion-button-18" aria-expanded="false">
                                <span className="accordion-title">How long does it take to see digital marketing results?
                                </span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                    It depends on your goals and strategy. SEO typically shows visible results in 3–6
                                    months, while paid ads and social media marketing can deliver leads and traffic
                                    almost immediately.
                                </p>
                            </div>
                        </div>
                        <div className="accordion-item">
                            <button id="accordion-button-19" aria-expanded="false">
                                <span className="accordion-title">Does ThaverTech offer customized digital marketing
                                    packages?
                                </span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                    Yes, we tailor our digital marketing packages to fit your business needs, target
                                    audience, and industry trends. You pay only for what your business truly requires.
                                </p>
                            </div>
                        </div>

                        <div className="accordion-item">
                            <button id="accordion-button-20" aria-expanded="false">
                                <span className="accordion-title">Can ThaverTech handle my business’s social media presence?
                                </span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                    Yes, our social media experts create content, manage campaigns, increase engagement,
                                    and monitor performance across various platforms, including Instagram, Facebook,
                                    LinkedIn, and Twitter.
                                </p>
                            </div>
                        </div>
                        <div className="accordion-item">
                            <button id="accordion-button-20" aria-expanded="false">
                                <span className="accordion-title">Will I get reports to track my marketing performance?

                                </span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                    Definitely, thaverTech shares detailed monthly performance reports, including
                                    traffic insights, campaign metrics, and ranking progress, so you always know how
                                    your marketing is performing.


                                </p>
                            </div>
                        </div>
                        <div className="accordion-item">
                            <button id="accordion-button-20" aria-expanded="false">
                                <span className="accordion-title">Is digital marketing affordable with ThaverTech?

                                </span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                    Yes, we offer budget-friendly and scalable solutions for businesses of all sizes.
                                    Our affordable digital marketing services ensure maximum value for your investment.
                                </p>
                            </div>
                        </div>
                        <div className="accordion-item">
                            <button id="accordion-button-20" aria-expanded="false">
                                <span className="accordion-title">How can I get started with ThaverTech’s digital marketing
                                    services?
                                </span>
                                <span className="icon" aria-hidden="true"></span>
                            </button>
                            <div className="accordion-content">
                                <p>
                                    Getting started is easy! Visit our contact page, fill out the inquiry form, or call
                                    us directly. Our team will understand your requirements and suggest the best digital
                                    marketing strategy for your brand.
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