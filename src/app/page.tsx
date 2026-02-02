// app/page.tsx (Home)
import "../styles/pagescss/home/style.css";
import Navbar from "./components/navbar";

export default function Home() {
  return (
    <main>
      <Navbar />
      {/*<!-- end header -->*/}
      {/*<!-- start banner -->*/}
      <section id="banner"
        className="p-0 border-radius-6px full-screen md-h-400px sm-h-450px ipad-top-space-margin position-relative overflow-hidden">
        <canvas id="stars"></canvas>
        <div className="banner-text">
          <span>Building Smarter <br /> IT Solutions</span>
        </div>
      </section>
      {/*<!-- end banner -->*/}
      {/*<!-- start section -->*/}
      <section className="p-0" style={{ marginTop: "-8%" }}>

        <div className="container">
          <div className="row award-winnig justify-content-center  align-items-center flex-column flex-sm-row"
            data-anime='{ "el": "childs", "translateX": [15, 0], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'>
            {/*<!-- start features box item -->*/}
            <div className="col-auto icon-with-text-style-08 md-mb-10px sm-mb-0px text-center text-md-start">
              <div className="feature-box feature-box-left-icon-middle d-inline-flex align-middle">
                <div className="feature-box-icon me-5px">
                  <i className="bi bi-patch-check-fill fs-15 text-dark-gray"></i>
                </div>
                <div className="feature-box-content">
                  <span className="fs-14 fw-600 text-dark-gray text-uppercase ">Result-Driven IT Solutions</span>
                </div>
              </div>
            </div>
            {/*<!-- end features box item -->*/}
            <div className="col-auto md-mb-15px d-none d-md-flex">
              <span
                className="progress-step-separator bg-dark-gray w-100px lg-w-70px separator-line-1px d-block mx-auto"></span>
            </div>
            {/*<!-- start features box item -->*/}
            <div className="col-auto icon-with-text-style-08 md-mb-10px sm-mb-0px text-center text-md-start">
              <div className="feature-box feature-box-left-icon-middle d-inline-flex align-middle">
                <div className="feature-box-icon me-5px">
                  <i className="bi bi-geo-alt-fill fs-15 text-dark-gray"></i>
                </div>
                <div className="feature-box-content">
                  <span className="fs-14 fw-600 text-dark-gray text-uppercase">Located in delhi ncr</span>
                </div>
              </div>
            </div>
            {/*<!-- end features box item -->*/}
            <div className="col-auto md-mb-15px d-none d-md-flex">
              <span
                className="progress-step-separator bg-dark-gray w-100px lg-w-70px separator-line-1px d-block mx-auto"></span>
            </div>
            {/*<!-- start features box item -->*/}
            <div className="col-auto icon-with-text-style-08 text-center text-md-start">
              <div className="feature-box feature-box-left-icon-middle d-inline-flex align-middle">
                <div className="feature-box-icon me-5px">
                  <i className="bi bi-heart-fill fs-15 text-dark-gray"></i>
                </div>
                <div className="feature-box-content">
                  <span className="fs-14 fw-600 text-dark-gray text-uppercase">Recognized Leaders in IT</span>
                </div>
              </div>
            </div>
            {/*<!-- end features box item -->*/}
          </div>
        </div>
      </section>
      {/*<!-- end section -->*/}
      {/*<!-- start about section -->*/}
      <section className="position-relative overflow-hidden section-dark">
        <div className="container">
          <div className="row align-items-center position-relative">
            <div className="col-lg-6">
              <div className="outside-box-left-20 md-outside-box-left-0" data-bottom-top="transform:scale(1.1, 1.1)"
                data-top-bottom="transform:scale(1, 1)">
                <img src="img/about.jpg" alt="About us" />
              </div>
            </div>
            <div className="col-lg-5 offset-lg-1 z-index-9 md-mt-20px "
              data-anime='{ "el": "childs", "translateX": [15, 0], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'>
              <h1
                className="text-dark-gray home-title fw-600 xxl-mb-40px xl-mb-30px md-mb-25px outside-box-left-15 md-outside-box-left-0 word-br/eak-normal">
                <span>Leading IT </span> Company <br /> in Delhi NCR
              </h1>
              <p className="lh-34 w-95 mb-30px lg-w-100">Thaver Tech Pvt Ltd was<span
                className="text-dark-gray fw-600 text-decoration-line-bottom"> Founded in 2011</span> by two
                college friends, Pankaj and Sumeet, who shared a vision of revolutionizing the digital world.
                Their entrepreneurial path began to take shape during their college years, when their combined
                skills provided a strong basis.</p>
              <a href="about.html"
                className="btn btn-large btn-expand-ltr text-dark-gray btn-rounded fw-700 lg-mb-20 md-mb-10"><span
                  className="bg-base-color"></span>Read More</a>
              <div
                className="outside-box-right-15 position-absolute right-0px bottom-minus-50px xl-outside-box-right-14 md-outside-box-right-0 d-none d-md-inline-block">
                <div className="fs-200 xl-fs-150 lg-fs-100  text-base-color fw-600 ls-minus-20px word-br/eak-normal"
                  data-bottom-top="transform:scale(1, 1) translate3d(0px, 0px, 0px);"
                  data-top-bottom="transform:scale(1, 1) translate3d(-100px, 0px, 0px);">About</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*<!-- end section -->*/}
      {/*<!-- start services section -->*/}
      <section className="p-0">
        <div className="container">
          <div className="row row-cols-1 row-cols-lg-3 row-cols-md-2 m-0 justify-content-center"
            data-anime='{ "el": "childs", "translateY": [40, 0], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'>
            {/*<!-- start process step item -->*/}
            <div
              className="col process-step-style-10 ps-4 xxl-pe-4 xl-pe-2 pt-3 pb-3 sm-mb-20px position-relative hover-box">
              <div className="process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px">
                <div
                  className="number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray">
                  01</div>
              </div>
              <h3 className="fs-19 fw-600 text-dark-gray mb-5px d-block position-relative">Design</h3>
              <div className="position-relative xxl-pb-60px xl-pb-30px last-paragraph-no-margin">
                <p className="lh-30 w-90 sm-w-100">Elevate your br/and's image with our expert design services to
                  outshine competitors.</p>
                <a href="web-designing-company-in-delhi-ncr.html"
                  className="hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"><i
                    className="feather icon-feather-arrow-right text-dark-gray icon-small"></i></a>
              </div>
            </div>
            {/*<!-- end process step item -->*/}
            {/*<!-- start process step item -->*/}
            <div
              className="col process-step-style-10 ps-4 xxl-pe-4 xl-pe-2 pt-3 pb-3 sm-mb-20px position-relative mt-40px md-mt-0 hover-box">
              <div className="process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px">
                <div
                  className="number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray">
                  02</div>
              </div>
              <h3 className="fs-19 fw-600 text-dark-gray mb-5px d-block position-relative">Development</h3>
              <div className="position-relative xxl-pb-60px xl-pb-30px last-paragraph-no-margin">
                <p className="lh-30 w-90 sm-w-100">Expert development services to build scalable
                  customized application and mobile apps. </p>
                <a href="best-website-development-company-in-delhi-ncr.html"
                  className="hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"><i
                    className="feather icon-feather-arrow-right text-dark-gray icon-small"></i></a>
              </div>
            </div>
            {/*<!-- end process step item -->*/}
            {/*<!-- start process step item -->*/}
            <div
              className="col process-step-style-10 ps-4 xxl-pe-4 xl-pe-2 pt-3 pb-3 sm-mb-20px position-relative hover-box">
              <div className="process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px">
                <div
                  className="number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray">
                  03</div>
              </div>
              <h3 className="fs-19 fw-600 text-dark-gray mb-5px d-block position-relative">Digital</h3>
              <div className="position-relative xxl-pb-60px xl-pb-30px last-paragraph-no-margin">
                <p className="lh-30 w-90 sm-w-100">Drive clicks, leads, sales, br/and awareness, and social media
                  influence with our cutting-edge digital solutions!</p>
                <a href="digital-marketing-agency-in-delhi-ncr.html"
                  className="hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"><i
                    className="feather icon-feather-arrow-right text-dark-gray icon-small"></i></a>
              </div>
            </div>
            {/*<!-- end process step item -->*/}
          </div>
        </div>
      </section>
      {/*<!-- end section -->*/}
      {/*<!-- start project section -->*/}
      <section className="pb-0 pt-0 ps-2 pe-2 lg-pt-3 md-pt-7 sm-p-0">
        <div className="container">
          <div className="row align-items-end mb-6">
            <div className="col-lg-9 col-md-8 d-none d-md-flex">
              <div className="outside-box-left-10 md-outside-box-left-50">
                <div className="fs-200 xl-fs-150 lg-fs-100 text-base-color fw-600 ls-minus-20px position-relative d-inline-block word-br/eak-normal"
                  data-bottom-top="transform:scale(1, 1) translate3d(0px, 0px, 0px);"
                  data-top-bottom="transform:scale(1, 1) translate3d(-100px, 0px, 0px);">Work
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 text-start text-md-end">
              <a href="projects.html"
                className="btn btn-large btn-expand-ltr text-dark-gray btn-rounded fw-700 mb-50px sm-mb-0"><span
                  className="bg-base-color"></span>Explore projects</a>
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
                <li className="grid-item web selected br/anding transition-inner-all">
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
                <li className="grid-item web digital selected br/anding transition-inner-all">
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
                <li className="grid-item web br/anding transition-inner-all">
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
                <li className="grid-item web br/anding transition-inner-all">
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
      {/*<!-- start REPORT section -->*/}
      <section className="report-section">
        <div className="container">
          <div className="row"
            data-anime='{ "el": "childs", "translateY": [30, 0], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'>
            <div className="col-lg-5 text-center text-lg-start">
              <h3 className="text-dark-gray fw-600 mb-25px w-90 md-w-100">DIGITAL GROWTH</h3>
              <div
                className="bg-dark-gray border-radius-100px fs-12 text-white ps-25px pe-25px d-inline-block text-uppercase fw-500 mb-10 ls-05px md-mb-30px">
                Boost Your Rankings </div>
              <div className="outside-box-left-10 md-outside-box-left-0 d-none d-md-block md-mb-6">
                        <div className="fs-200 xl-fs-150 lg-fs-100 text-base-color fw-600 ls-minus-19px word-break-normal"
                            data-bottom-top="transform:scale(1, 1) translate3d(0px, 0px, 0px);"
                            data-top-bottom="transform:scale(1, 1) translate3d(-100px, 0px, 0px);">Growth</div>
                    </div>
            </div>
            <div className="col-lg-6 offset-lg-1 text-center text-lg-start">
              <p className="w-85 lg-w-100 mb-40px mt-xxl-10 mt-xl-2 md-mt-0 md-mb-25px">At Thavertech, we're committed
                to boosting
                our clients' online visibility through expert SEO strategies. Our focus on delivering
                top-ranking results helps clients stand out in search engines.</p>
              <div className="row border-top border-color-dark-gray g-0">
                <div
                  className="col-10 border-end last-paragraph-no-margin ps-30px pe-30px pt-15px pb-15px  border-color-dark-gray">
                  <p className="ls-minus-05px"><span className="fw-600 text-dark-gray">travel agency in india</span>
                  </p>
                </div>
                <div className="col-2 align-self-center text-center">
                  <span className="text-dark-gray fs-14 fw-600">1 <sup>th</sup></span>
                </div>
              </div>

              <div className="row border-top border-color-dark-gray g-0">
                <div
                  className="col-10 border-end last-paragraph-no-margin ps-30px pe-30px pt-15px pb-15px  border-color-dark-gray">
                  <p className="ls-minus-05px"><span className="fw-600 text-dark-gray">digital marketing company in
                    delhi ncr
                  </span></p>
                </div>
                <div className="col-2 align-self-center text-center">
                  <span className="text-dark-gray fs-14 fw-600">1 <sup>th</sup></span>
                </div>
              </div>
              <div className="row border-top border-color-dark-gray g-0">
                <div
                  className="col-10 border-end last-paragraph-no-margin ps-30px pe-30px pt-15px pb-15px  border-color-dark-gray">
                  <p className="ls-minus-05px"><span className="fw-600 text-dark-gray">hotel inside delhi
                    airport</span></p>
                </div>
                <div className="col-2 align-self-center text-center">
                  <span className="text-dark-gray fs-14 fw-600">1 <sup>th</sup></span>
                </div>
              </div>
              <div className="row border-top border-color-dark-gray g-0">
                <div
                  className="col-10 border-end last-paragraph-no-margin ps-30px pe-30px pt-15px pb-15px  border-color-dark-gray">
                  <p className="ls-minus-05px"><span className="fw-600 text-dark-gray">sleeping pods</span>
                  </p>
                </div>
                <div className="col-2 align-self-center text-center">
                  <span className="text-dark-gray fs-14 fw-600">2<sup>th</sup></span>
                </div>
              </div>
              <div className="row border-top border-color-dark-gray g-0">
                <div
                  className="col-10 border-end last-paragraph-no-margin ps-30px pe-30px pt-15px pb-15px  border-color-dark-gray">
                  <p className="ls-minus-05px"><span className="fw-600 text-dark-gray">network survey vehicle
                  </span></p>
                </div>
                <div className="col-2 align-self-center text-center">
                  <span className="text-dark-gray fs-14 fw-600">2 <sup>th</sup></span>
                </div>
              </div>
              <div className="row border-top border-bottom border-color-dark-gray g-0">
                <div
                  className="col-10 border-end last-paragraph-no-margin ps-30px pe-30px pt-15px pb-15px  border-color-dark-gray">
                  <p className="ls-minus-05px"><span className="fw-600 text-dark-gray">maruti service centre</span>
                  </p>
                </div>
                <div className="col-2 align-self-center text-center">
                  <span className="text-dark-gray fs-14 fw-600">3 <sup>th</sup></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*<!-- end section -->*/}

      {/*<!-- start clients section -->*/}
      <section className="pb-4 lg-pb-6 sm-pb-50px position-relative bg-dark-gray section-dark">
        <div className="cover-background position-absolute h-100 w-100 left-0px top-0px"
          style={{ backgroundImage: "url('img/bg-01.png')" }}></div>
        <div className="container position-relative">
          <div className="row justify-content-center align-items-center  xxl-mb-5  xl-mb-2 xxl-mb-30px xl-mb-10px sm-mb-0px"
            data-anime='{ "el": "childs", "translateX": [15, 0], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'>
            <div className="col-lg-6">
              <div>
                <h4 style={{ marginBottom: "10px", color: "#ffc000" }}>Our Clients</h4>
                <div className="swiper magic-cursor light"
                  data-slider-options='{ "slidesPerView": 1,"loop": true, "autoplay": { "delay": 3500, "disableOnInteraction": false }, "navigation": { "nextEl": ".slider-one-slide-next-1", "prevEl": ".slider-one-slide-prev-1" }, "keyboard": { "enabled": true, "onlyInViewport": true }, "br/eakpoints": { "992": { "slidesPerView": 1 }, "768": { "slidesPerView":1 }, "320": { "slidesPerView": 1 } }, "effect": "slide" }'>
                  <div className="swiper-wrapper">

                    <div className="swiper-slide">
                      <i>Excellent Service with a team that places the customer at the heart of
                        operations.</i>
                      <br />
                      <span>Dr. Ashwani Kumar</span>
                    </div>


                    <div className="swiper-slide">
                      <i>Thavertech, a top-tier company, has substantially aided us with outstanding
                        SEO/SMO services. Cheers to their experience in ERP creation, maintenance, and
                        digital marketing for our organisation!

                      </i>
                      <br />
                      <span>Dr. Sandeep Kalra
                      </span>
                    </div>


                    <div className="swiper-slide">
                      <i>Thavertech, powered by a committed team with excellent technical talents,
                        routinely outperforms industry norms in website design. Their dedication to fast
                        delivery, along with an innate sense of design, distinguishes them. Thanks for
                        your persistent support and wonderful service. I wish you luck in all of your
                        current and future initiatives!

                      </i>
                      <br />
                      <span>Deepak Sharma
                      </span>
                    </div>
                    <div className="swiper-slide">
                      <i>They were great to work with, not only they understood my requirement fully but
                        also delivered it promptly. Also they are great with their skills. Would
                        recommend these guys to anyone looking for any kind of application development.

                      </i>
                      <br />
                      <span>K P Singh
                      </span>
                    </div>

                  </div>
                  <div className="d-flex md-mb-25px mt-30px ">
                    {/*<!-- start slider navigation -->*/}
                    <div
                      className="slider-one-slide-prev-1 bg-sherpa-blue text-white swiper-button-prev slider-navigation-style-04 w-60px h-60px">
                      <i className="fa-solid fa-arrow-left"></i>
                    </div>
                    <div
                      className="slider-one-slide-next-1 bg-sherpa-blue text-white swiper-button-next slider-navigation-style-04 w-60px h-60px">
                      <i className="fa-solid fa-arrow-right"></i>
                    </div>
                    {/*<!-- end slider navigation -->*/}
                  </div>
                </div>
              </div>

            </div>
            <div className="col-xl-6 col-lg-6 overflow-hidden ">
              <div className="swiper magic-cursor light"
                data-slider-options='{ "slidesPerView": 3, "spaceBetween": 40, "loop": true, "autoplay": { "delay": 3000, "disableOnInteraction": false }, "navigation": { "nextEl": ".slider-one-slide-next-1", "prevEl": ".slider-one-slide-prev-1" }, "keyboard": { "enabled": true, "onlyInViewport": true }, "br/eakpoints": { "992": { "slidesPerView": 3 }, "768": { "slidesPerView":2 }, "320": { "slidesPerView": 1 } }, "effect": "slide" }'>
                <div className="swiper-wrapper">

                  <div className="swiper-slide">
                    <img src="img/clients/ador.jpg" alt="our client br/and" />
                    <div className="ls-plus-8px">
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                    </div>
                  </div>
                  <div className="swiper-slide">
                    <img src="img/clients/allen.jpg" alt="our client br/and" />
                    <div className="ls-plus-8px">
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                    </div>
                  </div>
                  <div className="swiper-slide">
                    <img src="img/clients/dcspro.jpg" alt="our client br/and" />
                    <div className="ls-plus-8px">
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                    </div>
                  </div>
                  <div className="swiper-slide">
                    <img src="img/clients/instape.jpg" alt="our client br/and" />
                    <div className="ls-plus-8px">
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                    </div>
                  </div>
                  <div className="swiper-slide">
                    <img src="img/clients/dlws.jpg" alt="our client br/and" />
                    <div className="ls-plus-8px">
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                    </div>
                  </div>

                  <div className="swiper-slide">
                    <img src="img/clients/medrar-consulting.jpg" alt="our client br/and" />
                    <div className="ls-plus-8px">
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                    </div>
                  </div>

                  <div className="swiper-slide">
                    <img src="img/clients/client10.jpg" alt="our client br/and" />
                    <div className="ls-plus-8px">
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                    </div>
                  </div>
                  <div className="swiper-slide">
                    <img src="img/clients/dlf.jpg" alt="our client br/and" />
                    <div className="ls-plus-8px">
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                    </div>
                  </div>


                  <div className="swiper-slide">
                    <img src="img/clients/client12.jpg" alt="our client br/and" />

                    <div className="ls-plus-8px">
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                    </div>
                  </div>


                  <div className="swiper-slide">
                    <img src="img/clients/client19.jpg" alt="our client br/and" />
                    <div className="ls-plus-8px">
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                    </div>
                  </div>
                  <div className="swiper-slide">
                    <img src="img/clients/client6.jpg" alt="our client br/and" />
                    <div className="ls-plus-8px">
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                    </div>
                  </div>
                  <div className="swiper-slide">
                    <img src="img/clients/client3.jpg" alt="our client br/and" />
                    <div className="ls-plus-8px">
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
      {/*<!-- end section -->*/}
      <section className="pb-0">
        <div className="container">
          <div className="row mb-4">
            <div className="col-md-10 order-md-1 order-sm-2 text-md-start">

              <h5 className="mb-0" style={{ color: "#535353" }}>Why is Thaver Tech recognized as the Best IT Company in
                Delhi NCR?</h5>
              <p className="mb-0 mt-10px">Thaver Tech is recognized as the best IT company in Delhi NCR for offering
                complete solutions, including custom software development, mobile app development, web design,
                web development, cloud solutions, IT consulting, SEO, PPC, Social Media Optimization (SMO), and
                content marketing—all under one roof. With over a decade of expertise, we blend technology and
                digital strategy to deliver scalable, secure, and growth-driven results. Our end-to-end services
                make us the trusted choice for startups, enterprises, and global br/ands seeking reliable IT and
                digital solutions.</p>
            </div>
            <div className="col-md-2 order-md-2 order-sm-1 Question-mark text-center text-md-end">
              <div className="fw-600 text-dark-gray mb-0 ls-minus-3px"><img src="img/1.png"
                alt="Why thaver Tech  best company in Delhi NCR image" /></div>

            </div>

            <div className="col-md-10 order-md-3 order-sm-4">
              <div className="successtory-content">
                <h5 className="mb-0" style={{ color: "#535353" }}>How Thaver Tech Helped a Client Achieve Business Growth
                  – A Success Story from Delhi NCR’s Leading IT Company</h5>

                <strong>Thavertech View :-</strong>
                <p>A hotel group operating across multiple locations in India, from Delhi Airport to Maha Kumbh,
                  partnered with Thaver Tech to modernize its IT and digital presence. We provided a complete
                  solution, including custom web development, IT consulting, cloud integration, and digital
                  marketing support. These services not only streamlined their operations but also enhanced
                  their online visibility, resulting in a 40% increase in business growth and higher customer
                  engagement.
                </p>
                <strong>Client View :-</strong>
                <p> “Partnering with Thaver Tech was a turning point for my business. Their expertise as the
                  best IT company in Delhi NCR helped me upgrade my digital infrastructure, improve my hotel
                  websites, and achieve stronger online visibility. Thanks to their integrated IT and digital
                  solutions, my business grew by 40%, and customer bookings rose significantly. I highly
                  recommend Thaver Tech to anyone seeking reliable IT and technology-driven growth.”</p>
              </div>
            </div>
            <div className="col-md-2 order-md-4 order-sm-3 text-center text-md-end Question-mark">
              <div className="fw-600 text-dark-gray mb-0 ls-minus-3px"><img src="img/2.png"
                alt="business growth image" /></div>
            </div>
          </div>
        </div>
      </section>
      {/*<!-- start blog section -->*/}
      <section className="pb-0">
        <div className="container">
          <div className="row align-items-center mb-4">
            <div className="col-md-6 text-center text-md-start sm-mb-20px">
              <h2 className="fw-600 text-dark-gray mb-0 ">Latest blogs</h2>
            </div>
            <div className="col-md-6 text-center text-md-end">
              <a href="blog.html" className="btn btn-large btn-expand-ltr text-dark-gray btn-rounded fw-700"><span
                className="bg-base-color"></span>Explore all blogs</a>
            </div>
          </div>
          <div className="row">
            <div className="col-12 p-md-0">
              <ul className="blog-classNameic blog-wrapper grid-loading grid grid-4col xl-grid-4col lg-grid-3col md-grid-2col sm-grid-2col xs-grid-1col gutter-extra-large"
                data-anime='{ "el": "childs", "translateY": [-15, 0], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'>
                <li className="grid-sizer"></li>
                {/*<!-- start blog item -->*/}
                <li className="grid-item">
                  <div className="card bg-transparent border-0 h-100">
                    <div className="blog-image position-relative overflow-hidden border-radius-4px">
                      <a href="digital-marketing-in-faridabad.html"><img src="img/blog/digital_marketing_in_faridabad.png" alt="Digital Marketing in Faridabad" data-no-retina="" /></a>
                    </div>
                    <div className="card-body p-0 pt-30px sm-pt-20px lg-pb-20px">
                      <span className="fs-14 text-uppercase d-block mb-5px fw-500"><a href="#" className="text-dark-gray text-dark-gray-hover fw-700 categories-text">
                        publish</a><a href="#" className="blog-date text-medium-gray-hover">3 November 2025
                        </a></span>
                      <a href="digital-marketing-in-faridabad.html" className="card-title fw-600 fs-17 lh-28 text-dark-gray text-dark-gray-hover d-inline-block w-95 sm-w-100">
                        Digital Marketing in Faridabad
                      </a>
                    </div>
                  </div>
                </li>
                {/*<!-- end blog item -->*/}
                {/*<!-- start blog item -->*/}

                <li className="grid-item">
                  <div className="card bg-transparent border-0 h-100">
                    <div className="blog-image position-relative overflow-hidden border-radius-4px">
                      <a href="digital-marketing-company-in-faridabad.html"><img src="img/blog/Digital_Marketing_Company_in_Faridabad.jpg" alt="Digital Marketing Company in Faridabad" data-no-retina="" /></a>
                    </div>
                    <div className="card-body p-0 pt-30px sm-pt-20px lg-pb-20px">
                      <span className="fs-14 text-uppercase d-block mb-5px fw-500"><a href="#" className="text-dark-gray text-dark-gray-hover fw-700 categories-text">
                        publish</a><a href="#" className="blog-date text-medium-gray-hover">03 October
                          2025</a></span>
                      <a href="digital-marketing-company-in-faridabad.html" className="card-title fw-600 fs-17 lh-28 text-dark-gray text-dark-gray-hover d-inline-block w-95 sm-w-100">
                        Digital Marketing Company in Faridabad
                      </a>
                    </div>
                  </div>
                </li>
                {/*<!-- end blog item -->*/}

                {/*<!-- start blog item -->*/}
                <li className="grid-item other">
                  <div className="card bg-transparent border-0 h-100">
                    <div className="blog-image position-relative overflow-hidden border-radius-4px">
                      <a href="top-5-web-design-trends-2025.html"><img src="img/blog/Top_5_Web_Design_Trends_2025.png" alt="Top 5 Web Design Trends 2025" data-no-retina="" /></a>
                    </div>
                    <div className="card-body p-0 pt-30px sm-pt-20px lg-pb-20px">
                      <span className="fs-14 text-uppercase d-block mb-5px fw-500"><a href="#" className="text-dark-gray text-dark-gray-hover fw-700 categories-text">
                        publish</a><a href="#" className="blog-date text-medium-gray-hover">16 October 2025</a></span>
                      <a href="top-5-web-design-trends-2025.html" className="card-title fw-600 fs-17 lh-28 text-dark-gray text-dark-gray-hover d-inline-block w-95 sm-w-100">Top 5 Web Design Trends 2025 Every Business Should Watch
                      </a>
                    </div>
                  </div>
                </li>
                {/*<!-- end blog item -->*/}
                {/*<!-- start blog item -->*/}
                <li className="grid-item internship">
                  <div className="card bg-transparent border-0 h-100">
                    <div className="blog-image position-relative overflow-hidden border-radius-4px">
                      <a href="who-should-do-a-digital-marketing-course.html"><img src="img/blog/digital_marketing_course.png" alt="Internship for Graphic Designer" data-no-retina="" /></a>
                    </div>
                    <div className="card-body p-0 pt-30px sm-pt-20px lg-pb-20px">
                      <span className="fs-14 text-uppercase d-block mb-5px fw-500"><a href="#" className="text-dark-gray text-dark-gray-hover fw-700 categories-text">
                        publish</a><a href="#" className="blog-date text-medium-gray-hover">13 September
                          2025</a></span>
                      <a href="who-should-do-a-digital-marketing-course.html" className="card-title fw-600 fs-17 lh-28 text-dark-gray text-dark-gray-hover d-inline-block w-95 sm-w-100">
                        Who Should Do a Digital Marketing Course?
                        <br /><span style={{ opacity: 0 }}>.</span></a>
                    </div>
                  </div>
                </li>
                {/*<!-- end blog item -->*/}

              </ul>
            </div>
          </div>

        </div>
      </section>
      {/*<!-- end section -->*/}
      {/*<!-- start faq section -->*/}
      <section>
        <div className="container">
          <h2 className="fw-600 text-dark-gray mb-0">Frequently Asked Questions</h2>
          <div className="accordion">
            <div className="accordion-item">
              <button id="accordion-button-1" aria-expanded="false">
                <span className="accordion-title">What services does Thaver Tech provide as an IT company?</span>
                <span className="icon" aria-hidden="true"></span>
              </button>
              <div className="accordion-content">
                <p>
                  Thaver Tech is a full-service IT company offering a wide range of solutions such as web
                  design, web development, software development, mobile app development, and digital
                  marketing. The company also provides IT consulting, support, and maintenance to ensure your
                  technology systems remain efficient and up to date. By covering all digital and IT needs
                  under one roof, Thaver Tech helps businesses streamline operations, improve online
                  visibility, and achieve long-term growth.
                </p>
              </div>
            </div>

            <div className="accordion-item">
              <button id="accordion-button-2" aria-expanded="false">
                <span className="accordion-title">Why should I choose Thaver Tech over other IT companies in Delhi
                  NCR?</span>
                <span className="icon" aria-hidden="true"></span>
              </button>
              <div className="accordion-content">
                <p>
                  Unlike many IT firms that provide one-size-fits-all solutions, Thaver Tech believes in
                  offering tailored services. With over a decade of experience, the team takes time to
                  understand your business goals and designs custom strategies that fit your specific
                  requirements. Their commitment to quality, timely project delivery, and measurable results
                  makes Thaver Tech one of the most trusted IT companies in Delhi NCR.
                </p>
              </div>
            </div>

            <div className="accordion-item">
              <button id="accordion-button-3" aria-expanded="false">
                <span className="accordion-title">Does Thaver Tech provide ongoing IT support and
                  maintenance?</span>
                <span className="icon" aria-hidden="true"></span>
              </button>
              <div className="accordion-content">
                <p>
                  Yes, Thaver Tech provides dedicated IT support and maintenance packages. This includes
                  regular updates, bug fixes, server monitoring, and security checks. By offering continuous
                  assistance, Thaver Tech ensures your websites, applications, and IT infrastructure run
                  smoothly without disruptions. This proactive support saves businesses from costly downtime
                  and technical issues.
                </p>
              </div>
            </div>

            <div className="accordion-item">
              <button id="accordion-button-4" aria-expanded="false">
                <span className="accordion-title">Can Thaver Tech handle large-scale IT projects for
                  enterprises?</span>
                <span className="icon" aria-hidden="true"></span>
              </button>
              <div className="accordion-content">
                <p>
                  Absolutely. Thaver Tech has the resources and expertise to handle both small business
                  projects and enterprise-level IT solutions. The team works with advanced technologies and
                  follows a scalable approach, ensuring projects can grow with your business needs. Many
                  enterprises trust Thaver Tech for end-to-end project management, from initial planning to
                  deployment and post-launch support.
                </p>
              </div>
            </div>

            <div className="accordion-item">
              <button id="accordion-button-5" aria-expanded="false">
                <span className="accordion-title">Where is Thaver Tech located, and does it serve clients outside
                  Delhi NCR?
                </span>
                <span className="icon" aria-hidden="true"></span>
              </button>
              <div className="accordion-content">
                <p>
                  Thaver Tech is headquartered in Delhi NCR, India, but its services are not limited to the
                  local market. The company works with clients across India and globally, providing remote IT
                  solutions, digital marketing, and web development services. Whether you are a startup or a
                  multinational company, Thaver Tech can support your digital transformation journey.
                </p>
              </div>
            </div>

            <div className="accordion-item">
              <button id="accordion-button-6" aria-expanded="false">
                <span className="accordion-title">What makes Thaver Tech’s web design different from others?
                </span>
                <span className="icon" aria-hidden="true"></span>
              </button>
              <div className="accordion-content">
                <p>
                  Thaver Tech focuses on creating websites that not only look beautiful but also provide an
                  excellent user experience. Every design is carefully crafted to reflect your br/and identity
                  while keeping navigation simple and intuitive. By combining creativity with usability,
                  Thaver Tech ensures that your website attracts visitors and keeps them engaged, ultimately
                  increasing conversions.
                </p>
              </div>
            </div>

            <div className="accordion-item">
              <button id="accordion-button-7" aria-expanded="false">
                <span className="accordion-title">Does Thaver Tech provide custom website designs?
                </span>
                <span className="icon" aria-hidden="true"></span>
              </button>
              <div className="accordion-content">
                <p>
                  Yes, every website designed by Thaver Tech is unique and customised. The design team takes
                  into account your business niche, target audience, and long-term goals to build a layout
                  that stands out from competitors. Unlike template-based solutions, Thaver Tech’s designs are
                  original, professional, and aligned with your br/and personality.
                </p>
              </div>
            </div>

            <div className="accordion-item">
              <button id="accordion-button-8" aria-expanded="false">
                <span className="accordion-title">Are Thaver Tech websites optimised for mobile devices?
                </span>
                <span className="icon" aria-hidden="true"></span>
              </button>
              <div className="accordion-content">
                <p>
                  Absolutely. With the majority of users br/owsing on smartphones and tablets, mobile
                  optimisation is a priority at Thaver Tech. All websites are fully responsive, meaning they
                  automatically adjust to different screen sizes. This ensures users have a smooth experience
                  whether they are br/owsing on a phone, tablet, or desktop.
                </p>
              </div>
            </div>

            <div className="accordion-item">
              <button id="accordion-button-9" aria-expanded="false">
                <span className="accordion-title">How long does it usually take to design a website?
                </span>
                <span className="icon" aria-hidden="true"></span>
              </button>
              <div className="accordion-content">
                <p>
                  The timeline depends on project complexity, but most web design projects are completed
                  within 2 to 6 weeks. Thaver Tech follows a structured process that includes requirement
                  analysis, wireframing, design mockups, client feedback, and final delivery. This approach
                  ensures your project is completed on time without compromising quality.
                </p>
              </div>
            </div>

            <div className="accordion-item">
              <button id="accordion-button-10" aria-expanded="false">
                <span className="accordion-title">Can Thaver Tech redesign and improve my existing website?
                </span>
                <span className="icon" aria-hidden="true"></span>
              </button>
              <div className="accordion-content">
                <p>
                  Yes, if your website looks outdated or is not performing well, Thaver Tech can redesign it.
                  The redesign process focuses on improving aesthetics, navigation, and speed while also
                  making the site SEO-friendly. A modernised website not only attracts new visitors but also
                  boosts credibility and user trust.
                </p>
              </div>
            </div>

            <div className="accordion-item">
              <button id="accordion-button-11" aria-expanded="false">
                <span className="accordion-title">What technologies does Thaver Tech use for web development?
                </span>
                <span className="icon" aria-hidden="true"></span>
              </button>
              <div className="accordion-content">
                <p>
                  Thaver Tech works with the latest technologies and frameworks such as HTML5, CSS3,
                  JavaScript, React, Angular, PHP, Python, and popular CMS platforms like WordPress, Shopify,
                  and Magento. The choice of technology depends on your project requirements, scalability
                  needs, and long-term goals, ensuring you get the best possible solution.
                </p>
              </div>
            </div>

            <div className="accordion-item">
              <button id="accordion-button-12" aria-expanded="false">
                <span className="accordion-title">Does Thaver Tech build e-commerce websites?
                </span>
                <span className="icon" aria-hidden="true"></span>
              </button>
              <div className="accordion-content">
                <p>
                  Yes, Thaver Tech specialises in creating secure and user-friendly e-commerce websites. From
                  product catalog management to integrated payment gateways and order tracking, every feature
                  is designed to provide a seamless shopping experience. These websites are also optimised for
                  SEO and speed, helping you attract more customers and drive sales.

                </p>
              </div>
            </div>

            <div className="accordion-item">
              <button id="accordion-button-13" aria-expanded="false">
                <span className="accordion-title">Can Thaver Tech develop custom web applications?
                </span>
                <span className="icon" aria-hidden="true"></span>
              </button>
              <div className="accordion-content">
                <p>
                  Absolutely. If your business needs go beyond a standard website, Thaver Tech can build
                  custom web applications tailored to your workflow. Whether it’s a booking system, CRM, or
                  data management tool, the team ensures that the application is scalable, secure, and easy to
                  use for both businesses and end-users.
                </p>
              </div>
            </div>

            <div className="accordion-item">
              <button id="accordion-button-14" aria-expanded="false">
                <span className="accordion-title">Are Thaver Tech’s websites SEO-friendly?
                </span>
                <span className="icon" aria-hidden="true"></span>
              </button>
              <div className="accordion-content">
                <p>
                  Yes, SEO is integrated during the development process. This includes optimised coding, fast
                  loading speed, mobile responsiveness, and proper URL structures. By making websites
                  SEO-friendly from the start, Thaver Tech ensures better search engine visibility and
                  long-term ranking benefits for your business.
                </p>
              </div>
            </div>

            <div className="accordion-item">
              <button id="accordion-button-15" aria-expanded="false">
                <span className="accordion-title">Does Thaver Tech provide maintenance after web development?
                </span>
                <span className="icon" aria-hidden="true"></span>
              </button>
              <div className="accordion-content">
                <p>
                  Yes, Thaver Tech offers ongoing website maintenance, including updates, security monitoring,
                  bug fixes, and feature enhancements. This ensures your website remains up to date, secure,
                  and capable of handling growing traffic without performance issues.
                </p>
              </div>
            </div>

            <div className="accordion-item">
              <button id="accordion-button-16" aria-expanded="false">
                <span className="accordion-title">What digital marketing services does Thaver Tech offer?
                </span>
                <span className="icon" aria-hidden="true"></span>
              </button>
              <div className="accordion-content">
                <p>
                  Thaver Tech provides a complete range of digital marketing services, including SEO,
                  pay-per-click (PPC) advertising, social media marketing, content marketing, and email
                  campaigns. By combining different strategies, the company helps businesses improve online
                  visibility, attract leads, and achieve measurable growth in their digital presence.
                </p>
              </div>
            </div>

            <div className="accordion-item">
              <button id="accordion-button-17" aria-expanded="false">
                <span className="accordion-title">How does Thaver Tech improve website rankings on Google?
                </span>
                <span className="icon" aria-hidden="true"></span>
              </button>
              <div className="accordion-content">
                <p>
                  Thaver Tech uses a combination of on-page and off-page SEO strategies. This includes keyword
                  research, technical optimisation, quality content creation, and authoritative backlink
                  building. By following Google’s guidelines and using data-driven techniques, Thaver Tech
                  improves search engine rankings and drives organic traffic to your website.
                </p>
              </div>
            </div>

            <div className="accordion-item">
              <button id="accordion-button-18" aria-expanded="false">
                <span className="accordion-title">Can Thaver Tech manage social media campaigns for my business?
                </span>
                <span className="icon" aria-hidden="true"></span>
              </button>
              <div className="accordion-content">
                <p>
                  Yes, Thaver Tech handles end-to-end social media management. From creating engaging content
                  to running paid ad campaigns, the team ensures your br/and stays visible and active across
                  platforms like Facebook, Instagram, LinkedIn, and Twitter. Social media strategies are
                  customized to target the right audience and boost customer engagement.
                </p>
              </div>
            </div>

            <div className="accordion-item">
              <button id="accordion-button-19" aria-expanded="false">
                <span className="accordion-title">How long does it take to see results from digital marketing?
                </span>
                <span className="icon" aria-hidden="true"></span>
              </button>
              <div className="accordion-content">
                <p>
                  Digital marketing results depend on the chosen strategies. SEO generally takes 3 to 6 months
                  to show significant improvements, while PPC ads and social media campaigns can deliver
                  quicker results within weeks. Thaver Tech ensures transparency by sharing regular
                  performance reports with measurable outcomes.
                </p>
              </div>
            </div>

            <div className="accordion-item">
              <button id="accordion-button-20" aria-expanded="false">
                <span className="accordion-title">Why is Thaver Tech considered a leading digital marketing company
                  in Delhi NCR?
                </span>
                <span className="icon" aria-hidden="true"></span>
              </button>
              <div className="accordion-content">
                <p>
                  Thaver Tech has built a reputation for delivering data-driven digital marketing solutions
                  that generate real business results. With a history of ranking thousands of keywords and
                  driving over 40% business growth for clients, Thaver Tech combines creativity, technology,
                  and strategy to become one of the most reliable digital marketing partners in Delhi NCR.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*<!--end faq section -->*/}
      {/*<!-- start process section -->*/}

      <section>
        <div className="container">
          <div className="col-12 text-center text-lg-start mb-10">

            <div className="we-folow outside-box-left-10 md-outside-box-left-0 d-none d-md-block md-mb-6">
              <div className="fs-180 xl-fs-140 lg-fs-100  lg-fs-80 text-base-color fw-600 ls-minus-20px word-br/eak-normal"
                data-bottom-top="transform:scale(1, 1) translate3d(0px, 0px, 0px);"
                data-top-bottom="transform:scale(1, 1) translate3d(-100px, 0px, 0px);">We Follow</div>
            </div>
          </div>
        </div>
        <div className="container-fluid">
          <div className="mob-title">
            We Follow
          </div>

          <ul className="infoGraphic ps-0 bg-none">

            <li className="afer-shape">
              <div className="step-num-box">
                <div className="step-icon"><img style={{ maxWidth: "38%" }} src="img/icons/requirement_gathering.png"
                  alt="" />
                </div>
                <div className="step-num">01</div>
              </div>
              <div className="step-desc">
                <h6 className="mb-0">Requirement Gathering</h6>
                <p className="mb-0">Understanding the client's technical needs and project goals forms the
                  foundation of their process. This phase ensures clarity and alignment.</p>
              </div>
            </li>
            <li className="before-shape">
              <div className="numberWrap">
                <div className="step-num-box">
                  <div className="step-icon"><img style={{ maxWidth: "38%" }} src="img/icons/prototype.png"
                    alt="" />
                  </div>
                  <div className="step-num">02</div>
                </div>
                <div className="step-desc">
                  <h6 className="mb-0">Prototype</h6>
                  <p className="mb-0">A visual and functional prototype is created to showcase the project's
                    interactive elements and overall design.</p>
                </div>
              </div>

            </li>
            <li className="afer-shape">
              <div className="step-num-box">
                <div className="step-icon"><img style={{ maxWidth: "38%" }} src="img/icons/approval.png" alt="" />
                </div>
                <div className="step-num">03</div>
              </div>
              <div className="step-desc">
                <h6 className="mb-0">Approval</h6>
                <p className="mb-0">
                  This step includes thorough quality checks to ensure compliance with br/and standards and
                  project requirements before moving forward.</p>
              </div>
            </li>
            <li>
              <div className="step-num-box">
                <div className="step-icon"><img style={{ maxWidth: "38%" }} src="img/icons/development.png"
                  alt="" />
                </div>
                <div className="step-num">04</div>
              </div>
              <div className="step-desc">
                <h6 className="mb-0">Development</h6>
                <p className="mb-0">
                  Both front-end and back-end aspects are built to create a dynamic, functional, responsive
                  application or website.</p>
              </div>
            </li>
            <li className="afer-shape">
              <div className="step-num-box">
                <div className="step-icon"><img style={{ maxWidth: "38%" }} src="img/icons/testing.png" alt="" />
                </div>
                <div className="step-num">05</div>
              </div>
              <div className="step-desc">
                <h6 className="mb-0">Testing</h6>
                <p className="mb-0">
                  Content and functionality are tested to ensure suitability for the target audience and
                  adherence to quality standards.</p>
              </div>
            </li>
            <li className="before-shape">
              <div className="step-num-box">
                <div className="step-icon"><img style={{ maxWidth: "38%" }} src="img/icons/deliver.png" alt="" />
                </div>
                <div className="step-num">06</div>
              </div>
              <div className="step-desc">
                <h6 className="mb-0">Deliver</h6>
                <p className="mb-0">
                  delivery refers to the process of moving changes or updates from one delivery setting to
                  another.</p>
              </div>
            </li>
            <li className="afer-shape">
              <div className="step-num-box">
                <div className="step-icon"><img style={{ maxWidth: "38%" }} src="img/icons/support.png" alt="" />
                </div>
                <div className="step-num">07</div>
              </div>
              <div className="step-desc">
                <h6 className="mb-0">Support</h6>
                <p className="mb-0">
                  Ongoing support is provided to address issues, implement updates, and ensure client
                  satisfaction.</p>
              </div>
            </li>
            <li>
              <div className="step-num-box">
                <div className="step-icon"><img style={{ maxWidth: "38%" }} src="img/icons/happy_customer.png"
                  alt="" />
                </div>
                <div className="step-num">08</div>
              </div>
              <div className="step-desc">
                <h6 className="mb-0">Happy Customer</h6>
                <p className="mb-0">
                  The process concludes with a focus on delivering exceptional service and ensuring the
                  client's long-term satisfaction.</p>
              </div>
            </li>
          </ul>
        </div>
      </section>
      {/*<!-- end process section -->*/}


      {/*<!-- start top footer section -->*/}
      <section className="pb-3 xl-pt-30px sm-pt-30px xxl-pb-40px xl-pb-30px sm-pb-40px overflow-hidden position-relative">
        <div className="container-fluid">
          <div className="row"
            data-anime='{ "el": "childs", "translateY": [0, 0], "opacity": [0,1], "duration": 500, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'>
            <div className="col-sm-3 text-center text-sm-start">
              <div className="outside-box-left-0 xl-outside-box-left-10 sm-outside-box-left-0">
                <div
                  className="fs-200 xl-fs-150 lg-fs-100 md-fs-170 sm-fs-100 text-dark-gray fw-600 ls-minus-20px word-br/eak-normal">
                </div>
              </div>
            </div>
            <div className="col-sm-9 text-center text-sm-end">
              <div className="outside-box-right-0 sm-outside-box-right-0">
                <div
                  className="Reach-us fs-200 xl-fs-150 lg-fs-100 md-fs-80 sm-fs-100 text-base-color fw-600 ls-minus-20px position-relative d-inline-block word-br/eak-normal">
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
      {/*<!-- end scroll progress -->*/}
      {/*<!-- javascript libr/aries -->*/}

    </main>
  );
}
