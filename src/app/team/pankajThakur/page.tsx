import Navbar from '@/app/components/navbar'
import React from 'react'

const page = () => {
  return (
    <div>
        <Navbar/>
        <section className="p-0  page-title-center-alignment">
        <div className="container">
            <div className="row align-items-center justify-content-center extra-very-small-screen">
                <div className="col-xl-8 col-lg-10 text-center position-relative page-title-extra-large"
                    data-anime='{ "el": "childs", "translateY": [-15, 0], "opacity": [0,1], "duration": 300, "delay": 0, "staggervalue": 300, "easing": "easeOutQuad" }'>
                    <h1 className="fw-700 text-dark-gray mb-20px ls-minus-2px">People</h1>
                    <h2 className="fw-400 ls-0px mb-0">Meet Our Co-Founder</h2>
                </div>
            </div>
        </div>
    </section>
    {/*<!-- end page title -->*/}
    {/*<!-- start section -->*/}
    <section className="p-0 md-pt-50px position-relative">
        <div className="position-absolute left-minus-50px lg-left-minus-150px top-25 md-top-25px"
            data-bottom-top="transform: translateY(-80px)" data-top-bottom="transform: translateY(80px)">
            <img src="/img/shape01.png" alt=""/>
        </div>
        <div className="container">
            <div
                className="row align-items-end align-items-lg-center border-bottom border-color-dark-gray position-relative">
                <div className="col-md-6 order-2 order-md-1 text-center">
                    <img className="position-relative bottom-minus-1px" style={{maxHeight: "570px"}}
                        src="/img/pankaj_thakur.png" alt=""/>
                </div>
                <div
                    className="col-lg-5 offset-lg-1 col-md-6 order-1 order-md-2 position-relative z-index-2 lg-mb-50px sm-mb-35px">
                    <div className="icon-with-text-style-08 mb-25px">
                        <div className="feature-box feature-box-left-icon-middle">
                            <div
                                className="feature-box-icon feature-box-icon-rounded w-50px h-50px rounded-circle bg-base-color me-15px">
                                <i className="fa-solid fa-heart text-dark-gray"></i>
                            </div>
                            <div className="feature-box-content">
                                <span
                                    className="d-inline fs-15 lh-24 fw-700 text-dark-gray text-uppercase text-decoration-line-bottom">Innovating
                                    Today for a Smarter Tomorrow</span>
                            </div>
                        </div>
                    </div>
                    <h5 className="text-dark-gray lh-40 fw-400 mb-20px ls-minus-1px">

                        Meet the <span className="fw-600 text-decoration-line-bottom-medium">
                            mind and motivation </span> behind Thaver Tech’s success.

                    </h5>

                    <p>Mr. Pankaj Thakur is the Co-Founder & Digital Marketing Head at Thaver Tech Pvt. Ltd., leading the
                        company’s brand growth and digital presence with strategic excellence.
                        <br/>
                        With a deep passion for marketing innovation and data-driven strategies, Mr. Thakur plays a
                        pivotal role in shaping Thaver Tech’s online identity and market impact.


                    </p>

                    <div className="fs-20 text-dark-gray mt-10px"><span className="fw-600">Mr. Pankaj Thakur,
                            <br/>
                        </span>Co-Founder, Thaver Tech
                    </div>

                </div>
                <img src="/img/shape02.png" className="position-absolute bottom-minus-15px right-0px w-auto" alt="" />
            </div>
        </div>
    </section>
    {/*<!-- end section -->*/}




    {/*<!-- start section -->*/}
    <section className="big-section overflow-hidden">
        <div className="container">
            <div className="row mb-6 sm-mb-50px">
                <div className="col-md-6 text-center text-md-start"
                    data-anime='{"opacity": [0,1], "duration": 600, "delay":0, "staggervalue": 300, "easing": "easeOutQuad" }'>
                    <div className="fs-70 lg-fs-60 sm-fs-50 fw-600 text-dark-gray alt-font ls-minus-3px sm-ls-minus-2px"
                        data-bottom-top="transform: translate3d(-50px, 0px, 0px);"
                        data-top-bottom="transform: translate3d(50px, 0px, 0px);">Achievements</div>

                </div>
                <div className="col-lg-6 last-paragraph-no-margin md-mt-30px"
                    data-anime='{"opacity": [0,1], "duration": 600, "delay":0, "staggervalue": 300, "easing": "easeOutQuad" }'>
                    <h6 className="ps-2 md-ps-0 mb-1 text-black fs-22 Turning-Ideas">Turning Ideas into Impact</h6>
                    <p className="w-95 md-w-100 md-pe-5 mx-auto text-center text-lg-start text-md-start sm-w-100">Turning ideas into measurable digital growth through creative marketing, smart technology, and performance-driven strategies.
                    </p>
                </div>

            </div>
            <div className="row g-0 counter-style-04"
                data-anime='{ "el": "childs", "translateY": [30, 0], "opacity": [0,1], "duration": 600, "delay":0, "staggervalue": 300, "easing": "easeOutQuad" }'>
                <div
                    className="col-lg-3 col-md-6 feature-box text-start hover-box border-start sm-border border-color-extra-medium-gray ps-35px pe-35px pt-25px pb-25px lg-ps-25px lg-pe-25px md-ps-35px md-pe-35px md-mb-50px sm-mb-30px">
                    <div className="feature-box-content">
                        <p className="text-dark-gray mb-0 sm-mb-10 fw-500  fs-18 lh-28">Projects Delivered</p>
                        <h2 className="vertical-counter d-inline-flex text-dark-gray fw-700 ls-minus-2px mt-25 mb-0 ls-minus-1px"
                            data-text="+" data-to="300"><sup className="text-jade top-0"><i
                                    className="feather icon-feather-arrow-up icon-extra-medium"></i></sup></h2>
                    </div>
                </div>
                <div
                    className="col-lg-3 col-md-6 feature-box text-start hover-box border-start sm-border border-color-extra-medium-gray md-border-end ps-35px pe-35px pt-25px pb-25px lg-ps-25px lg-pe-25px md-mb-50px sm-mb-30px">
                    <div className="feature-box-content">
                        <p className="text-dark-gray mb-0 sm-mb-10 fw-500  fs-18 lh-28">Trusted Partnerships</p>
                        <h2 className="vertical-counter d-inline-flex text-dark-gray fw-700 ls-minus-2px mt-25 mb-0 ls-minus-1px"
                            data-text="+" data-to="50"><sup className="text-jade top-0"><i
                                    className="feather icon-feather-arrow-up icon-extra-medium"></i></sup></h2>
                    </div>
                </div>
                <div
                    className="col-lg-3 col-md-6 feature-box text-start hover-box border-start sm-border border-color-extra-medium-gray ps-35px pe-35px pt-25px pb-25px lg-ps-25px lg-pe-25px sm-mb-30px">
                    <div className="feature-box-content">
                        <p className="text-dark-gray mb-0 sm-mb-10 fw-500  fs-18 lh-28">Industry Experience</p>
                        <h2 className="vertical-counter d-inline-flex text-dark-gray fw-700 ls-minus-2px mt-25 mb-0 ls-minus-1px"
                            data-text="+" data-to="11"><sup className="text-jade top-0"><i
                                    className="feather icon-feather-arrow-up icon-extra-medium"></i></sup></h2>
                    </div>
                </div>
                <div
                    className="col-lg-3 col-md-6 feature-box text-start hover-box border-start sm-border border-color-extra-medium-gray md-border-end ps-35px pe-35px pt-25px pb-25px lg-ps-25px lg-pe-25px">
                    <div className="feature-box-content">
                        <p className="text-dark-gray mb-0 sm-mb-10 fw-500  fs-18 lh-28">Skilled Professionals</p>
                        <h2 className="vertical-counter d-inline-flex text-dark-gray fw-700 ls-minus-2px mt-25 mb-0 ls-minus-1px"
                            data-text="+" data-to="25"><sup className="text-jade top-0"><i
                                    className="feather icon-feather-arrow-up icon-extra-medium"></i></sup></h2>
                    </div>
                </div>
            </div>
        </div>
    </section>
    {/*<!-- end section -->*/}

    {/*<!-- start section -->*/}
    <section className="big-section pt-0">
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-lg-11" data-bottom-top="transform:translateX(50px)"
                    data-top-bottom="transform:translateX(-50px)">
                    <div className="row g-0 blockquote-style-04 mt-6">
                        <div className="col-md-4 blockquote-img position-relative z-index-1">
                            <img src="/img/Mr_Pankaj_Thakur.png" className="d-none d-md-block" alt=""/>
                        </div>
                        <div className="col-md-8">
                            <div
                                className="blockquote-content bg-crusoe-green position-relative overflow-hidden h-100 d-flex align-items-center">
                                <img src="/img/blockquote-right-icon.svg"
                                    className="position-absolute right-0px bottom-0px h-350px md-h-180px lg-h-250px xl-h-300px"
                                    alt=""/>
                                <blockquote className="position-relative z-index-1 mb-0 last-paragraph-no-margin">
                                    <p className="fs-24 lg-fs-20 text-white ls-minus-05px w-75 lg-w-100">Marketing isn’t just
                                        promotion — <span className="text-decoration-underline fw-600">it’s creating
                                            meaningful brand experiences that spark emotions, build trust, and drive
                                            business growth.</span></p>
                                    <div className="fs-20 md-fs-18 fw-600 text-white mt-25px">Mr. Pankaj Thakur <span
                                            className="d-block fs-17 opacity-6 fw-400">Founder & Marketing Head, Thaver
                                            Tech</span></div>
                                </blockquote>
                            </div>
                            <div className="call-icon">
                              
                                <a href="tel:9212223146">  <svg className="navbar-icon my-icon icon-phone-active-3" viewBox="0 0 32 32">
                                    <title>Contact Us</title>
                                    <path className="path1"
                                        d="M18.317 23.228c-0.276-0.497-0.497-0.993-0.772-1.49-0.607-1.159-1.766-1.876-3.090-1.876h-1.655l-1.048-1.931-1.545-3.2 0.993-1.324c0.497-0.607 1.159-1.986 0.166-3.917l-1.324-2.593c-0.386-0.828-1.103-1.379-1.986-1.545-0.828-0.166-1.655 0.055-2.372 0.607-1.545 1.269-2.703 2.979-3.31 4.91-0.441 1.379-0.276 2.924 0.386 4.303l5.241 10.428c0.662 1.379 1.821 2.372 3.145 2.869 1.103 0.386 2.262 0.607 3.476 0.607 0.883 0 1.766-0.11 2.648-0.331 0.772-0.221 1.434-0.772 1.821-1.545 0.331-0.772 0.331-1.655-0.055-2.372-0.166-0.552-0.441-1.048-0.717-1.6zM17.159 26.262c-0.055 0.11-0.11 0.221-0.331 0.276-1.6 0.441-3.31 0.331-4.8-0.221-0.828-0.276-1.49-0.938-1.931-1.766l-5.297-10.372c-0.441-0.883-0.552-1.821-0.276-2.648 0.441-1.545 1.379-2.869 2.593-3.862 0.11-0.11 0.276-0.166 0.386-0.166 0.055 0 0.055 0 0.11 0 0.166 0.055 0.331 0.166 0.441 0.386l1.324 2.593c0.497 0.993 0.166 1.49 0.055 1.6l-1.379 1.876c-0.276 0.331-0.276 0.772-0.11 1.159l1.821 3.862c0 0 0 0.055 0.055 0.055l1.379 2.538c0.221 0.331 0.552 0.607 0.993 0.552l2.317-0.055c0.497 0 0.883 0.276 1.103 0.662 0.276 0.497 0.497 0.993 0.772 1.49s0.552 1.048 0.772 1.545c0.055 0.166 0.055 0.331 0 0.497z">
                                    </path>
                                    <path className="wave wave-sm"
                                        d="M16.607 10.152c-0.552-0.276-1.214-0.055-1.49 0.441-0.276 0.552-0.055 1.214 0.441 1.49 1.379 0.717 2.593 3.034 2.538 4.855 0 0.607 0.497 1.214 1.103 1.214 0 0 0 0 0 0 0.607 0 1.103-0.552 1.103-1.159 0.055-2.648-1.6-5.738-3.697-6.841z">
                                    </path>
                                    <path className="wave wave-md"
                                        d="M19.531 6.676c-0.552-0.276-1.214-0.055-1.49 0.441-0.276 0.552-0.055 1.214 0.441 1.49 2.703 1.434 4.303 4.359 4.248 7.834 0 0.607 0.497 1.159 1.103 1.159 0 0 0 0 0 0 0.607 0 1.103-0.497 1.103-1.103 0.055-4.303-1.986-8-5.407-9.821z">
                                    </path>
                                    <path className="wave wave-lg"
                                        d="M22.952 3.090c-0.552-0.276-1.214-0.11-1.49 0.441s-0.11 1.214 0.441 1.49c3.697 2.097 5.848 6.179 5.683 10.979 0 0.607 0.441 1.103 1.048 1.103 0 0 0 0 0.055 0 0.607 0 1.103-0.441 1.103-1.048 0.166-5.628-2.372-10.428-6.841-12.966z">
                                    </path>
                                </svg></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    {/*<!-- end section -->*/}

    {/*<!-- start section -->*/}
    <section className="overflow-hidden position-relative half-section pt-0">
        <div className="container-fluid">
            <div className="row position-relative">

                <div className="col swiper swiper-width-auto text-center pb-30px md-pb-20px xs-pb-10px"
                    data-slider-options='{ "slidesPerView": "auto", "spaceBetween":60, "speed": 10000, "loop": true, "pagination": { "el": ".slider-four-slide-pagination-2", "clickable": false }, "allowTouchMove": false, "autoplay": { "delay":0, "disableOnInteraction": false }, "navigation": { "nextEl": ".slider-four-slide-next-2", "prevEl": ".slider-four-slide-prev-2" }, "keyboard": { "enabled": true, "onlyInViewport": true }, "breakpoints": { "768": { "spaceBetween": 70 } }, "effect": "slide" }'>
                    <div className="swiper-wrapper marquee-slide">
                        {/*<!-- start client item -->*/}
                        <div className="swiper-slide">
                            <div className="fs-80 sm-fs-70 text-base-color fw-600 word-break-normal">
                                Strategists</div>
                        </div>
                        {/*<!-- end client item -->*/}
                        {/*<!-- start client item -->*/}
                        <div className="swiper-slide">
                            <div className="fs-80 sm-fs-70 text-dark-gray fw-600 word-break-normal">Visionaries
                            </div>
                        </div>
                        {/*<!-- end client item -->*/}
                        {/*<!-- start client item -->*/}
                        <div className="swiper-slide">
                            <div className="fs-80 sm-fs-70 text-base-color fw-600 word-break-normal">Builders
                            </div>
                        </div>
                        {/*<!-- end client item -->*/}
                        {/*<!-- start client item -->*/}
                        <div className="swiper-slide">
                            <div className="fs-80 sm-fs-70 text-dark-gray fw-600 word-break-normal">Trendsetters</div>
                        </div>
                        {/*<!-- end client item -->*/}
                        {/*<!-- start client item -->*/}
                        <div className="swiper-slide">
                            <div className="fs-80 sm-fs-70 text-base-color fw-600 word-break-normal">Thinkers
                            </div>
                        </div>
                        {/*<!-- end client item -->*/}
                        {/*<!-- start client item -->*/}
                        <div className="swiper-slide">
                            <div className="fs-80 sm-fs-70 text-dark-gray fw-600 word-break-normal">Leaders
                            </div>
                        </div>
                        {/*<!-- end client item -->*/}

                        {/*<!-- start client item -->*/}
                        <div className="swiper-slide">
                            <div className="fs-80 sm-fs-70 text-dark-gray fw-600 word-break-normal">Innovators
                            </div>
                        </div>
                        {/*<!-- end client item -->*/}
                        {/*<!-- start client item -->*/}
                        <div className="swiper-slide">
                            <div className="fs-80 sm-fs-70 text-dark-gray fw-600 word-break-normal">Connectors
                            </div>
                        </div>
                        {/*<!-- end client item -->*/}
                    </div>
                </div>
            </div>
        </div>
    </section>
    {/*<!-- end section -->*/}

    {/*<!-- start section -->*/}
    <section className="pt-1 pb-0">
        <div className="container">
            <div className="row mb-6">
                <div className="col-lg-5 text-center text-md-start">
                    <div className="position-sticky top-100px md-top-0px md-position-relative">
                        <div
                            className="bg-dark-gray border-radius-100px fs-12 text-white ps-20px pe-20px d-inline-block text-uppercase fw-500 mb-5 ls-05px">
                            Core Expertise</div>
                        <h3 className="text-dark-gray fw-600 w-70 lg-w-80 md-w-100 ls-minus-2px">Professional Skills
                        </h3>
                    </div>
                </div>
                <div className="col-lg-7 text-center text-md-start"
                    data-anime='{ "el": "childs", "translateY": [-15, 0], "perspective": [1200,1200], "scale": [1.1, 1], "rotateX": [50, 0], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'>


                    <div className="row">
                        <div className="col-md-5">
                            <div className="fs-20 fw-600 text-dark-gray w-90 xl-w-100 sm-mb-10px lh-30">Strategic Marketing
                                Planning</div>
                        </div>
                        <div className="col-md-7 last-paragraph-no-margin">
                            <p>Builds data-backed marketing strategies that boost brand visibility, generate leads, and
                                drive long-term business growth.</p>
                        </div>
                    </div>
                    <div className="separator-line-1px border-bottom border-color-dark-gray mt-35px mb-35px"></div>
                    <div className="row">
                        <div className="col-md-5">
                            <div className="fs-20 fw-600 text-dark-gray w-90 xl-w-100 sm-mb-10px lh-30">Digital Campaign
                                Management</div>
                        </div>
                        <div className="col-md-7 last-paragraph-no-margin">
                            <p>Executes high-performing digital campaigns across platforms to maximize reach,
                                engagement, and conversions.</p>
                        </div>
                    </div>

                    <div className="separator-line-1px border-bottom border-color-dark-gray mt-35px mb-35px"></div>
                    <div className="row">
                        <div className="col-md-5">
                            <div className="fs-20 fw-600 text-dark-gray w-90 xl-w-100 sm-mb-10px lh-30">Brand Development &
                                Positioning</div>
                        </div>
                        <div className="col-md-7 last-paragraph-no-margin">
                            <p>Creates a strong, consistent brand identity through creative storytelling and
                                market-focused positioning.</p>
                        </div>
                    </div>

                    <div className="separator-line-1px border-bottom border-color-dark-gray mt-35px mb-35px"></div>
                    <div className="row">
                        <div className="col-md-5">
                            <div className="fs-20 fw-600 text-dark-gray w-90 xl-w-100 sm-mb-10px lh-30">Market Research &
                                Consumer Insights</div>
                        </div>
                        <div className="col-md-7 last-paragraph-no-margin">
                            <p>Analyzes customer behavior and market trends to guide smarter decisions and targeted
                                marketing actions.</p>
                        </div>
                    </div>


                </div>
            </div>
            <div className="row">
                <div className="col-12 fs-22 text-center text-dark-gray ls-minus-05px md-mb-30px">We cultivate creativity
                    and innovation together. <a href="#"
                        className="fw-600 text-dark-gray text-dark-gray-hover text-decoration-line-bottom-medium">Be part of
                        our journey.</a></div>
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
                    <a href="#" className="footer-logo d-inline-block"><img height="" width="" src="/img/logo.jpg"
                            data-at2x="/img/logo.jpg" alt="Thaver tech logo"/></a>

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
                <li><a className="number" href="tel:+91 9289816699">+91 9289816699</a> </li>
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