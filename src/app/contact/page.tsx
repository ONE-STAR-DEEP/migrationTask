'use client'
import React from 'react'
import Navbar from '../components/navbar'

const page = () => {
    function createCaptcha(arg0: string, arg1: string): void {
        throw new Error('Function not implemented.')
    }

    function submitForm(e: React.SubmitEvent<HTMLFormElement>): void {
        throw new Error('Function not implemented.')
    }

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
                    <h1 className="fw-700 text-dark-gray mb-20px ls-minus-2px">Contact</h1>
                    <h2 className="fw-400 ls-0px mb-0">We'd love to hear from you</h2>
                </div>
            </div>
        </div>
    </section>
    {/*<!-- end page title -->*/}
    {/*<!-- start section -->*/}
    <section className="pt-4 pb-0 lg-pt-65px">
        <div className="container">
            <div className="row row-cols-1 row-cols-lg-3 row-cols-md-2">
                <div className="col-lg-5" data-bottom-top="transform: translateY(50px)"
                    data-top-bottom="transform: translateY(-50px)">
                    <div className="contact-box">
                        <div className="fs-30 fw-700 text-uppercase text-dark-gray">
                            Thaver Tech Pvt. Ltd.
                        </div>
                        <p className="mt-10px mb-15px lh-28">A - 1524 , Sector - 43,
                            Faridabad, Haryana - 121010</p>
                        <div className="d-block">
                            <span className="text-dark-gray fw-600">Email:</span>
                            <a href="mailto:mailus@thavertech.com"
                                className="fw-500 text-decoration-line-bottom text-dark-gray text-dark-gray-hover">mailus@thavertech.com</a>
                        </div>
                        <div className="d-block">
                            <span className="text-dark-gray fw-600">Phone:</span>
                            <a href="tel:+919289816699" className="text-dark-gray-hover">+91 9289816699</a>
                        </div>
                        <div className="text-dark-gray mt-20px">
                            <a  href="https://www.google.com/maps/place/Thaver+Tech+Pvt+Ltd+-+Digital+Marketing+%26+Development+Company/@28.4646223,77.2981952,17z/data=!4m14!1m7!3m6!1s0x390ce6db6cf32775:0x65f3101fb04f909c!2sThaver+Tech+Pvt+Ltd+-+Digital+Marketing+%26+Development+Company!8m2!3d28.4646223!4d77.3007701!16s%2Fg%2F12hn29pv3!3m5!1s0x390ce6db6cf32775:0x65f3101fb04f909c!8m2!3d28.4646223!4d77.3007701!16s%2Fg%2F12hn29pv3?entry=ttu&g_ep=EgoyMDI1MDIxMi4wIKXMDSoJLDEwMjExNDU1SAFQAw%3D%3D" target="_blank"
                                className="btn btn-large btn-expand-ltr text-dark-gray btn-rounded fw-700"><span
                                    className="bg-base-color"></span>View on google map</a>
                        </div>
                    </div>
                </div>

                <div className="col-lg-4" data-bottom-top="transform: translateY(50px)"
                    data-top-bottom="transform: translateY(-50px)">
                    <div className="contact-box">
                        <div className="fs-30 fw-700 text-uppercase text-dark-gray">
                            Corporate Office
                        </div>
                        <p className="mt-10px mb-15px lh-28">12A09, Business Hub,
                            Sector - 81,<br/> Faridabad - 121007 (Delhi NCR), India</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
    {/*<!-- end section -->*/}

    {/*<!-- start section -->*/}
    <section className="pt-5">
        <div className="container">
            <div className="row">
                <div className="col-xl-5 col-lg-6">
                    <h2 className="text-dark-gray fw-600 mb-10 ls-minus-2px">Get In Touch

                    </h2>
                    <div className="outside-box-left-10 d-none d-lg-inline-block">
                        <div className="fs-200 xl-fs-150 lg-fs-100 text-base-color fw-600 ls-minus-20px word-break-normal"
                            data-bottom-top="transform:scale(1, 1) translate3d(0px, 0px, 0px);"
                            data-top-bottom="transform:scale(1, 1) translate3d(-100px, 0px, 0px);">Contact</div>
                    </div>
                </div>
                <div className="col-lg-5 offset-lg-2 contact-form-style-03"
                    data-anime='{ "el": "childs", "translateY": [-15, 0], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'>
                    <h6 className="fw-500 text-dark-gray mb-20px sm-mb-10px ls-minus-05px">Get In Touch

                    </h6>
                    
                    
                    
                    
                    <form  id="admissionForm" onSubmit={(e) => submitForm(e)} >
                        <div className="position-relative form-group mb-20px">
                            <span className="form-icon"><i className="bi bi-person icon-extra-medium text-dark-gray"></i></span>
                            <input className="ps-0 border-radius-0px border-color-dark-gray form-control required"
                                type="text" name="name" placeholder="Your name*" />
                        </div>
                        <div className="position-relative form-group mb-20px">
                            <span className="form-icon"><i
                                    className="bi bi-envelope icon-extra-medium text-dark-gray"></i></span>
                            <input
                                className="ps-0 border-radius-0px border-bottom border-color-dark-gray form-control required"
                                type="email" name="email" placeholder="Your email address*" />
                        </div>

                        <div className="position-relative form-group mb-20px">
                            <span className="form-icon"><i className="bi bi-phone icon-extra-medium text-dark-gray"></i></span>
                            <input
                                className="ps-0 border-radius-0px border-bottom border-color-dark-gray form-control required"
                                type="number" name="mobile" placeholder="Your mobile Number*" />
                        </div>
                        <div className="position-relative form-group mb-20px">
                            <select className="required" name="enquire" style={{paddingLeft: "0px"}}>
                                <option value="">Enquired For*</option>
                                <option value="Design">Design</option>
                                <option value="Development">Development</option>
                                <option value="Digital">Digital</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div className="position-relative form-group mb-20px">
                            <textarea className="ps-0 border-radius-0px border-bottom border-color-dark-gray form-control"
                                name="comment" placeholder="Your message" rows={4}></textarea>
                            <span className="form-icon"><i
                                    className="bi bi-chat-square-dots icon-extra-medium text-dark-gray"></i></span>
                            <input type="hidden" name="redirect" value=""/>
                            
                            	<div className="row">
							<div className="col-md-4" style={{marginTop: "6px"}}>
								<div id="captchaDiv"></div> 
							</div>
							<div className="col-md-6">
								<input type="text" name="captcha_text" placeholder="Type Captcha Here" required/>
							</div>
							<div className="col-md-2">
								<i className="form-control fa fa-refresh" id="btn-refresh" style={{border:"none",cursor:"pointer"}} title="Refresh Captcha" onClick={() => createCaptcha('frm-admission','captchaDiv')}></i>
							</div>
						</div>
                            
                              <button id="form-submit" className="form-submit" type="submit">Submit</button>
                            <div className="form-results mt-20px d-none"></div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </section>
    {/*<!-- end section -->*/}
    {/*<!-- start section -->*/}
    <section className="py-0">
        <div className="container-fluid">
            <div className="row">
                <div className="col-12 p-0">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.4954488056637!2d77.3007701!3d28.4646223!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce6db6cf32775%3A0x65f3101fb04f909c!2sThaver%20Tech%20Pvt%20Ltd%20-%20Digital%20Marketing%20%26%20Development%20Company!5e0!3m2!1sen!2sin!4v1738685649640!5m2!1sen!2sin"
                        width="100%" height="450" style={{border:"0"}} allowFullScreen loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"></iframe>
                </div>
            </div>
        </div>
    </section>
    {/*<!-- end section -->*/}
    {/*<!-- start social media section -->*/}
    <section className="pb-0">
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-lg-12 col-md-12 col-sm-12 text-center elements-social social-icon-style-06 lg-mb-30px">
                    <div className="fs-22 mb-25px text-dark-gray">Connect with <span className="fw-600">social media</span>
                    </div>
                    <ul className="extra-large-icon fw-600"
                        data-anime='{ "el": "childs", "translateY": [-15, 0], "opacity": [0,1], "duration": 500, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'>
                        <li><a className="facebook" href="https://www.facebook.com/thavertech" target="_blank"><span
                                    className="brand-label text-dark-gray">Fb</span><span
                                    className="brand-icon fa-brands fa-facebook-f"></span></a></li>

                        <li><a className="twitter" href="https://x.com/thavertech__" target="_blank"><span
                                    className="brand-label text-dark-gray">Tw</span><span
                                    className="brand-icon fa-brands fa-twitter"></span></a></li>

                        <li><a className="youtube" href="https://www.youtube.com/@Thavertech" target="_blank"><span
                                    className="brand-label text-dark-gray">Yt</span><span
                                    className="brand-icon fa-brands fa-youtube"></span></a></li>

                        <li><a className="lifa-linkedin" href="https://www.linkedin.com/company/thavertech/" target="_blank"><span
                                    className="brand-label text-dark-gray">In</span>
                                    <span className="brand-icon fa-brands fa-linkedin" style={{color: "#1376e0"}}></span></a></li>
                        <li><a className="instagram" href="https://www.instagram.com/thavertech__/" target="_blank"><span
                                    className="brand-label text-dark-gray">Ig</span><span
                                    className="brand-icon fa-brands fa-instagram"></span></a></li>
                    </ul>
                </div>
            </div>
        </div>
    </section>
    {/*<!-- end section -->*/}
    {/*<!-- start top footer section -->*/}
    <section className="pb-3 sm-pt-30px sm-pb-40px overflow-hidden position-relative">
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
                            className="fs-200 xl-fs-150 lg-fs-100 md-fs-170 sm-fs-100 text-base-color fw-600 ls-minus-20px position-relative d-inline-block word-break-normal">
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
                    <a href="#" className="footer-logo d-inline-block"><img src="img/logo.jpg"
                            data-at2x="img/logo.jpg" alt="Thaver tech logo"/></a>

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
    {/*<!-- start scroll progress -->*/}
    <div className="scroll-progress d-none d-xxl-block">
        <a href="#" className="scroll-top" aria-label="scroll">
            <span className="scroll-text">Scroll</span><span className="scroll-line"><span className="scroll-point"></span></span>
        </a>
    </div></div>
  )
}

export default page