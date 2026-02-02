import Link from 'next/link'
import React from 'react'
import Navbar from '../components/navbar'

export default function page() {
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
                            <h1 className="fw-700 text-dark-gray mb-20px ls-minus-2px">Our Team</h1>
                            <h2 className="fw-400 ls-0px mb-0">Meet our highly creative team</h2>
                        </div>
                    </div>
                </div>
            </section>
            {/*<!-- end page title -->*/}
            {/*<!-- start section -->*/}
            <section>
                <div className="container">
                    <div className="row row-cols-1 row-cols-lg-3 row-cols-md-2">
                        <div className="col text-center team-style-05 mb-30px mt-3 lg-mt-0"
                            data-bottom-top="transform: translateY(30px)" data-top-bottom="transform: translateY(-30px)">
                            <div className="position-relative mb-30px last-paragraph-no-margin border-radius-6px overflow-hidden">
                                <img src="img/team/technical_head.jpg" alt="Co-Founder of Thaver Tech – Technical Head" />
                                <div style={{ flexWrap: "wrap" }}
                                    className="w-100  d-flex justify-content-center team-content bg-gradient-gray-light-dark-transparent">
                                    <p style={{ marginBottom: "20px" }}>Sumeet Verma, Technical Head at Thaver Tech, is the driving force behind innovation. His
                                        expertise spans software development, system optimization, and problem-solving, ensuring
                                        seamless technical operations. A visionary leader, he tackles complex challenges with
                                        cutting-edge strategies. Beyond tech, he's an avid traveler and photographer, capturing
                                        moments that fuel his passion for discovery and growth. 🚀💡
                                    </p>
                                    <a style={{
                                        marginBottom: "20px",
                                        backgroundColor: "#fff",
                                        color: "#000",
                                        padding: "8px 10px",
                                        lineHeight: "normal",
                                        fontSize: "16px",
                                        fontWeight: 500,
                                        border: "solid 2px #ffc000",
                                        borderRadius: "8px",
                                        textTransform: "capitalize"
                                    }} target="_blank" href="/team/sumeetVerma">view our profile</a>
                                </div>
                            </div>

                            <div className="fw-600 text-dark-gray lh-22">Sumeet Verma</div>
                            <span className="fs-16">Technical Head</span>
                        </div>
                        <div className="col text-center team-style-05 mb-30px" data-bottom-top="transform: translateY(-30px)"
                            data-top-bottom="transform: translateY(30px)">
                            <div className="position-relative mb-30px last-paragraph-no-margin border-radius-6px overflow-hidden">
                                <img src="img/team/marketing_head.jpg" alt="Co-Founder of Thaver Tech – Marketing Head" />
                                <div style={{ flexWrap: "wrap" }}
                                    className="w-100  d-flex justify-content-center team-content bg-gradient-gray-light-dark-transparent">
                                    <p style={{ marginBottom: "20px" }}>Pankaj Thakur is the driving force behind our brand's success! As the Marketing Head, he
                                        crafts campaigns that engage, inspire, and keep us ahead in the industry. A true
                                        multitasker, he blends data-driven insights with creativity, ensuring impactful
                                        strategies. An avid traveler and tech enthusiast, Pankaj's vision fuels innovation,
                                        making our marketing game stronger than ever!
                                    </p>
                                    <a style={{
                                        marginBottom: "20px",
                                        backgroundColor: "#fff",
                                        color: "#000",
                                        padding: "8px 10px",
                                        lineHeight: "normal",
                                        fontSize: "16px",
                                        fontWeight: 500,
                                        border: "solid 2px #ffc000",
                                        borderRadius: "8px",
                                        textTransform: "capitalize"
                                    }} target="_blank" href="/team/pankajThakur">view our profile</a>

                                </div>
                            </div>
                            <div className="fw-600 text-dark-gray lh-22">Pankaj Thakur</div>
                            <span className="fs-16">Marketing Head</span>
                        </div>
                        <div className="col text-center team-style-05 mb-30px mt-3 lg-mt-0"
                            data-bottom-top="transform: translateY(30px)" data-top-bottom="transform: translateY(-30px)">
                            <div className="position-relative mb-30px last-paragraph-no-margin border-radius-6px overflow-hidden">
                                <img src="img/team/digital_head.jpg" alt="Digital Head" />
                                <div
                                    className="w-100 h-100 d-flex justify-content-end  align-items-end team-content bg-gradient-gray-light-dark-transparent">
                                    <p>Nidhi Verma, our Digital Head, is the powerhouse behind our digital strategy. With
                                        expertise in SEO, social media marketing, and content strategy, she drives innovation
                                        and online growth. A leader in streamlining processes and fostering collaboration, Nidhi
                                        is an invaluable asset. Beyond work, she's an avid traveler, photography enthusiast, and
                                        music lover, constantly exploring new ideas in the digital world.
                                    </p>
                                </div>
                            </div>
                            <div className="fw-600 text-dark-gray lh-22">Nidhi Verma</div>
                            <span className="fs-16">Digital Head</span>
                        </div>
                        <div className="col text-center team-style-05 mb-30px mt-3 lg-mt-0"
                            data-bottom-top="transform: translateY(30px)" data-top-bottom="transform: translateY(-30px)">
                            <div className="position-relative mb-30px last-paragraph-no-margin border-radius-6px overflow-hidden">
                                <img src="img/team/HR_head.jpg" alt="HR Head" />
                                <div
                                    className="w-100 h-100 d-flex justify-content-end  align-items-end team-content bg-gradient-gray-light-dark-transparent">
                                    <p>Prarthana, our dedicated HR Head, is the heart of our team! With a sharp eye for talent
                                        and a passion for fostering a positive work culture, she ensures every employee feels
                                        valued. From recruitment to development, her leadership drives success. Beyond work, she
                                        enjoys painting, exploring cuisines, and traveling. Her commitment to inclusivity and
                                        team growth makes her an invaluable leader in our company.

                                    </p>
                                </div>
                            </div>

                            <div className="fw-600 text-dark-gray lh-22">Prarthana</div>
                            <span className="fs-16">HR Head</span>
                        </div>
                        <div className="col text-center team-style-05 mb-30px" data-bottom-top="transform: translateY(-30px)"
                            data-top-bottom="transform: translateY(30px)">
                            <div className="position-relative mb-30px last-paragraph-no-margin border-radius-6px overflow-hidden">
                                <img src="img/team/team_head.jpg" alt="Team Head" />
                                <div
                                    className="w-100 h-100 d-flex justify-content-end  align-items-end team-content bg-gradient-gray-light-dark-transparent">
                                    <p>Gurraman Singh, our dynamic Team Head, is the driving force behind our coding excellence.
                                        With expertise in multiple programming languages, he transforms complex ideas into
                                        seamless solutions. His precision and creativity push the team to exceed expectations.
                                        When not coding, he enjoys long drives that fuel his inspiration. A true tech
                                        enthusiast, Gurraman leads with innovation and passion.
                                    </p>
                                </div>
                            </div>
                            <div className="fw-600 text-dark-gray lh-22">Gurraman Singh</div>
                            <span className="fs-16">Team Head</span>
                        </div>
                        <div className="col text-center team-style-05 mb-30px mt-3 lg-mt-0"
                            data-bottom-top="transform: translateY(30px)" data-top-bottom="transform: translateY(-30px)">
                            <div className="position-relative mb-30px last-paragraph-no-margin border-radius-6px overflow-hidden">
                                <img src="img/team/senior_digital_marketer.jpg" alt="Senior Digital Marketer" />
                                <div
                                    className="w-100 h-100 d-flex justify-content-end  align-items-end team-content bg-gradient-gray-light-dark-transparent">
                                    <p>Meet Salman Khan, our Senior Digital Marketer, who transforms data into powerful
                                        marketing strategies! With expertise in SEO, social media, PPC, and content marketing,
                                        he helps brands grow their digital presence. His ability to craft high-performing
                                        campaigns makes him invaluable. Beyond work, he enjoys watching movies and writing
                                        stories, bringing creativity to his marketing approach for more engaging campaigns.
                                    </p>
                                </div>
                            </div>
                            <div className="fw-600 text-dark-gray lh-22">Salman Khan</div>
                            <span className="fs-16">Senior Digital Marketer</span>
                        </div>


                        <div className="col text-center team-style-05 mb-30px mt-3 lg-mt-0"
                            data-bottom-top="transform: translateY(30px)" data-top-bottom="transform: translateY(-30px)">
                            <div className="position-relative mb-30px last-paragraph-no-margin border-radius-6px overflow-hidden">
                                <img src="img/team/Vikash.png" alt="HR Head" />
                                <div
                                    className="w-100 h-100 d-flex justify-content-end  align-items-end team-content bg-gradient-gray-light-dark-transparent">
                                    <p>Mr. Vikash Choudhary, our talented PHP Developer, is the powerhouse behind our innovative web solutions. Skilled in multiple programming languages, he turns complex challenges into user-friendly applications with precision and creativity. His problem-solving mindset inspires the team to go beyond boundaries. Outside the screen, Vikash enjoys partying with friends, which keeps his energy high and ideas refreshed.

                                    </p>
                                </div>
                            </div>

                            <div className="fw-600 text-dark-gray lh-22">Vikash Choudhary</div>
                            <span className="fs-16">PHP Developer</span>
                        </div>

                        <div className="col text-center team-style-05 mb-30px" data-bottom-top="transform: translateY(-30px)"
                            data-top-bottom="transform: translateY(30px)">
                            <div className="position-relative mb-30px last-paragraph-no-margin border-radius-6px overflow-hidden">
                                <img src="img/team/Anant_shakya.png" alt="Team Head" />
                                <div
                                    className="w-100 h-100 d-flex justify-content-end  align-items-end team-content bg-gradient-gray-light-dark-transparent">
                                    <p>Meet Anant Shakya—the coder who turns big ideas into flawless digital experiences. With strong expertise in PHP and other programming languages, he thrives on building solutions that are both powerful and seamless. His mix of technical brilliance and creativity makes him a true asset to the team. When he’s not immersed in code, Anant is probably on a long drive, recharging his mind and drawing inspiration for his next innovation.
                                    </p>
                                </div>
                            </div>
                            <div className="fw-600 text-dark-gray lh-22">Anant Shakya</div>
                            <span className="fs-16">PHP Developer</span>
                        </div>

                        <div className="col text-center team-style-05 mb-30px mt-3 lg-mt-0"
                            data-bottom-top="transform: translateY(30px)" data-top-bottom="transform: translateY(-30px)">
                            <div className="position-relative mb-30px last-paragraph-no-margin border-radius-6px overflow-hidden">
                                <img src="img/team/designing_head.jpg" alt="Designing Head" />
                                <div
                                    className="w-100 h-100 d-flex justify-content-end  align-items-end team-content bg-gradient-gray-light-dark-transparent">
                                    <p>

                                        Monika, our visionary Designing Head, blends creativity and innovation in every project.
                                        With a keen eye for detail, she transforms ideas into stunning visuals, ensuring brand
                                        alignment and impact. A traveler and photography lover, she finds inspiration in
                                        cultures worldwide. Her artistic passion extends to sketching and digital art. With
                                        Monika leading, brilliance defines every design!

                                    </p>
                                </div>
                            </div>
                            <div className="fw-600 text-dark-gray lh-22">Monika</div>
                            <span className="fs-16">Designing Head</span>
                        </div>

                        <div className="col text-center team-style-05 mb-30px mt-3 lg-mt-0"
                            data-bottom-top="transform: translateY(30px)" data-top-bottom="transform: translateY(-30px)">
                            <div className="position-relative mb-30px last-paragraph-no-margin border-radius-6px overflow-hidden">
                                <img src="img/team/Anurag.png" alt="Senior SEO Specialist" />
                                <div
                                    className="w-100 h-100 d-flex justify-content-end  align-items-end team-content bg-gradient-gray-light-dark-transparent">
                                    <p>Anurag Singh is a results-driven SEO professional dedicated to boosting organic reach and
                                        strengthening online presence. His expertise lies in keyword analysis, on-page and
                                        off-page strategies, and technical SEO to achieve higher search rankings. With a strong
                                        analytical approach, he supports businesses in reaching their digital growth goals.
                                        Outside of work, Anurag enjoys exploring new places on road trips, playing cricket, and
                                        keeping up with the latest tech and marketing trends through videos.
                                    </p>
                                </div>
                            </div>

                            <div className="fw-600 text-dark-gray lh-22">Anurag Singh</div>
                            <span className="fs-16">SEO Executive</span>
                        </div>

                        <div className="col text-center team-style-05 mb-30px" data-bottom-top="transform: translateY(-30px)"
                            data-top-bottom="transform: translateY(30px)">
                            <div className="position-relative mb-30px last-paragraph-no-margin border-radius-6px overflow-hidden">
                                <img src="img/team/Varun.png" alt="Designing Head" />
                                <div
                                    className="w-100 h-100 d-flex justify-content-end  align-items-end team-content bg-gradient-gray-light-dark-transparent">
                                    <p>

                                        Meet Varun Sahu, a curious mind who turns search engines into growth engines. With sharp
                                        skills in keyword strategy, technical SEO, and both on-page & off-page optimization, he
                                        helps brands climb higher on search rankings and stay visible where it matters most.
                                        Data excites him, and his analytical thinking transforms numbers into strategies that
                                        drive real results.
                                        When he’s not decoding Google’s algorithms, you’ll probably find him exploring new
                                        travel spots, enjoying long bike rides, or diving into books and marketing videos to
                                        stay ahead of the digital curve.

                                    </p>
                                </div>
                            </div>
                            <div className="fw-600 text-dark-gray lh-22">Varun Sahu</div>
                            <span className="fs-16">SEO Executive</span>
                        </div>

                        <div className="col text-center team-style-05 mb-30px mt-3 lg-mt-0"
                            data-bottom-top="transform: translateY(30px)" data-top-bottom="transform: translateY(-30px)">
                            <div className="position-relative mb-30px last-paragraph-no-margin border-radius-6px overflow-hidden">
                                <img src="img/team/Satyam.png" alt="SEO Executive" />
                                <div
                                    className="w-100 h-100 d-flex justify-content-end  align-items-end team-content bg-gradient-gray-light-dark-transparent">
                                    <p>Satyam Mishra is a detail-oriented SEO Executive passionate about driving organic growth and
                                        enhancing digital visibility. He specializes in keyword research, on-page and off-page
                                        optimization, and technical SEO to improve rankings. With an analytical mindset, he
                                        helps businesses achieve digital success. Beyond SEO, he loves road trips, cricket, and
                                        binge-watching tech and marketing videos to stay updated.
                                    </p>
                                </div>
                            </div>
                            <div className="fw-600 text-dark-gray lh-22">Satyam Mishra</div>
                            <span className="fs-16">SEO Executive</span>
                        </div>

                    </div>

                    <div className="row">
                        <div className="col text-center team-style-05 mb-30px mt-3 lg-mt-0"
                            data-bottom-top="transform: translateY(30px)" data-top-bottom="transform: translateY(-30px)">
                            <div className="position-relative mb-30px last-paragraph-no-margin border-radius-6px overflow-hidden">
                                <img src="img/team/team.jpg" alt="Thaver Tech Team Members" />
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
                                    Why work with us?</div>
                                <h3 className="text-dark-gray fw-600 w-70 lg-w-80 md-w-100 ls-minus-2px">Become part of our team.
                                </h3>
                            </div>
                        </div>
                        <div className="col-lg-7 text-center text-md-start"
                            data-anime='{ "el": "childs", "translateY": [-15, 0], "perspective": [1200,1200], "scale": [1.1, 1], "rotateX": [50, 0], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'>
                            <div className="row">
                                <div className="col-md-5">
                                    <div className="fs-20 fw-600 text-dark-gray w-90 xl-w-100 sm-mb-10px lh-30">Build a greatest
                                        career with Thaver tech.</div>
                                </div>
                                <div className="col-md-7 last-paragraph-no-margin">
                                    <p>We value each and every human life placed our hands constantly work towards meeting the
                                        expectations of our Clients.</p>
                                </div>
                            </div>
                            <div className="separator-line-1px border-bottom border-color-dark-gray mt-35px mb-35px"></div>
                            <div className="row">
                                <div className="col-md-5">
                                    <div className="fs-20 fw-600 text-dark-gray w-90 xl-w-100 sm-mb-10px lh-30">Work together for
                                        better branding solutions.</div>
                                </div>
                                <div className="col-md-7 last-paragraph-no-margin">
                                    <p>We value each and every human life placed our hands constantly work towards meeting the
                                        expectations of our Clients.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-12 fs-22 text-center text-dark-gray ls-minus-05px md-mb-30px">We cultivate creativity
                            and innovation together. <a href="#"
                                className="fw-600 text-dark-gray text-dark-gray-hover text-decoration-line-bottom-medium">Want to
                                join us?</a></div>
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
                            <a href="#" className="footer-logo d-inline-block"><img height="" width="" src="img/logo.jpg"
                                data-at2x="img/logo.jpg" alt="Thaver tech logo" /></a>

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
            </div>
        </div>
    )
}
