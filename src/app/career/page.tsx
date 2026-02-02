'use client'
import React from 'react'
import Navbar from '../components/navbar'

const page = () => {
  return (
    <div>
        <Navbar />

    {/*<!-- end header -->*/}
    <section className="p-0 top-space-margin page-title-center-alignment">
        <div className="container">
            <div className="row align-items-center justify-content-center extra-very-small-screen">
                <div className="col-xl-8 col-lg-10 text-center position-relative page-title-extra-large"
                    data-anime='{ "el": "childs", "translateY": [-15, 0], "opacity": [0,1], "duration": 300, "delay": 0, "staggervalue": 300, "easing": "easeOutQuad" }'>
                    <h1 className="fw-700 text-dark-gray mb-20px ls-minus-2px">Career</h1>
                    <h2 className="fw-400 ls-0px mb-0">We give wings to your dreams</h2>
                </div>
            </div>
        </div>
    </section>
    {/*<!-- end page title -->*/}

    {/*<!-- start section -->*/}
    <section className="pb-0 half-section">
        <div className="container">
            <div className="row justify-content-center mb-7 sm-mb-40px">
                <div className="col-12"
                    data-anime='{ "el": "childs", "translateY": [15, 0], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'>
                    <div
                        className="row border-bottom border-2 border-color-dark-gray pb-50px mb-50px sm-pb-35px sm-mb-35px ">
                        <div className="col-md-1 text-center text-md-end md-mb-15px">
                            <div className="fs-30 fw-600 text-dark-gray">01</div>
                        </div>
                        <div className="col-md-7 offset-lg-1 icon-with-text-style-01 md-mb-25px">
                            <div className="feature-box feature-box-left-icon-middle last-paragraph-no-margin">

                                <div className="feature-box-content">
                                    <h5 className="mb-0 fw-500 text-black">Web & Graphics Designer</h5>
                                    <div className="oppnning-icons">
                                        <div className="d-flex align-items-center">
                                            <span><i className="fas me-1 fa-code-branch"></i></span>
                                            <p className="ps-5 mb-0">Engineering</p>
                                        </div>
                                        <div className="d-flex align-items-center">
                                            <span><i className="fas me-1 fa-map-marker-alt"></i></span>
                                            <p className="ps-5 mb-0">In-Office</p>
                                        </div>

                                        <div className="align-items-center ">

                                            <p className="mb-0">Faridabad, India</p>
                                        </div>

                                        <div className="d-flex align-items-center ">
                                            <span><i className="fas me-1 fa-briefcase"></i></span>
                                            <p className="ps-5 mb-0">Fresher</p>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-4 text-center text-md-end">
                            <a href="#Web-design"
                                className="btn popup-with-form view-btn btn-large btn-expand-ltr text-dark-gray btn-rounded fw-700"><span
                                    className="bg-base-color"></span>View details</a>
                        </div>

                        {/*<!-- start contact popup -->*/}
                        <div id="Web-design"
                            className="p-0 bg-white form-padding contact-form-style-01 position-relative text-center mfp-hide">
                            <div className="row g-0">

                                <div className="col-12">
                                    <div className="text-left  ">
                                        {/*<!-- HEADER SECTION -->*/}
                                        <div className="job-header">
                                            <div className="text">
                                                <h2>Web & Graphics Designer</h2>
                                                <div className="oppnning-icons">
                                                    <div className="d-flex align-items-center">
                                                        <span><i className="fas me-1 fa-code-branch"></i></span>
                                                        <p className="ps-5 mb-0">Engineering</p>
                                                    </div>
                                                    <div className="d-flex align-items-center">
                                                        <span><i className="fas me-1 fa-map-marker-alt"></i></span>
                                                        <p className="ps-5 mb-0">In-Office</p>
                                                    </div>

                                                    <div className="align-items-center ">

                                                        <p className="mb-0">Faridabad, India</p>
                                                    </div>

                                                    <div className="d-flex align-items-center ">
                                                        <span><i className="fas me-1 fa-briefcase"></i></span>
                                                        <p className="ps-5 mb-0">Fresher</p>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="job-buttons">
                                                <a className="btn-outline mfp-close" href="#">See all jobs</a>
                                                <a className="btn-primary modal-popup" href="#modal-popup">Apply</a>

                                                {/*<!-- start modal pop-up -->*/}
                                                <div id="modal-popup"
                                                    className="white-popup-block mfp-hide col-xl-4 col-lg-6 col-md-7 col-11 mx-auto bg-white text-center modal-popup-main p-50px">
                                                    <div className="form_wrapper">
                                                        <div className="form_container">
                                                            <div className="title_container">
                                                                <h2>Apply Now</h2>
                                                            </div>
                                                            <div className="clearfix">
                                                                <div className="">
                                                                    <form method="post" action="internship.php"
                                                                        encType="multipart/form-data">
                                                                        <div className="input_field">
                                                                            <span><i aria-hidden="true"
                                                                                    className="fa fa-user"></i></span>
                                                                            <input type="text" name="name"
                                                                                placeholder="Your Name" required />
                                                                        </div>

                                                                        <div className="input_field">
                                                                            <span><i aria-hidden="true"
                                                                                    className="fa fa-envelope"></i></span>
                                                                            <input type="email" name="email"
                                                                                placeholder="Your Email Address"
                                                                                required />
                                                                        </div>

                                                                        <div className="input_field">
                                                                            <span><i aria-hidden="true"
                                                                                    className="fa fa-phone"></i></span>
                                                                            <input type="text" name="number"
                                                                                placeholder="Your Phone Number"
                                                                                required />
                                                                        </div>

                                                                        <div className="input_field select_option">
                                                                            <select required name="internship">
                                                                                <option value="">-- Applying for Position --
                                                                                </option>
                                                                                <option value="digital marketing">
                                                                                    Digital Marketing</option>
                                                                                <option value="php development">PHP
                                                                                    Development</option>
                                                                                <option value="business development">
                                                                                    Business Development</option>
                                                                                <option value="graphic designing">
                                                                                    Web & Graphics Designer</option>
                                                                                <option value="seo">SEO</option>
                                                                                <option value="smo">SMO</option>
                                                                                <option value="ppc">PPC</option>
                                                                            </select>
                                                                            <div className="select_arrow"></div>
                                                                        </div>

                                                                        <div className="input_field"
                                                                            style={{marginTop:"6px"}}>
                                                                            <div className="drop_box">
                                                                                <label htmlFor="fileID">Upload Your
                                                                                    Resume</label>
                                                                                <input type="file" name="file"
                                                                                    id="fileID" accept=".doc,.docx,.pdf"
                                                                                    required style={{display:"none"}}/>
                                                                                <button type="button"
                                                                                    className="btn file-choose-btn"
                                                                                    onClick={() => document.getElementById('fileID')?.click()}>
                                                                                    Choose File
                                                                                </button>
                                                                                <span id="fileName"
                                                                                    style={{marginLeft:"10px", fontSize:"14px"}}></span>
                                                                            </div>
                                                                        </div>

                                                                        <button className="button"
                                                                            type="submit">Submit</button>
                                                                    </form>

                                                                    {/*<script>
                                                                        document.getElementById('fileID').addEventListener('change', function () {
                                                                            document.getElementById('fileName').textContent = this.files[0]?.name || '';
                                                                        });
                                                                    </script>*/}

                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                </div>
                                                {/*<!-- end modal pop-up -->*/}
                                            </div>

                                        </div>

                                        <div className="job-body">

                                            {/*<!-- LEFT CONTENT -->*/}
                                            <div className="job-content">

                                                <p><strong>Joiner:</strong> Immediate</p>

                                                {/*<!-- <p><strong>Requirement:</strong> Document Verification</p> -->*/}

                                                <p><strong>Full job description</strong><br/>
                                                    We are seeking a new graphic designer to join our team. You will be
                                                    designing a wide variety of things across digital and offline media.
                                                    To be successful in this position, you’ll be a self-starter, capable
                                                    of delivering brilliant creative ideas, and show amazing attention
                                                    to detail.</p>
                                                <strong>Key Responsibilities:</strong>
                                                <ul>
                                                    <li>Planning concepts by studying relevant information and
                                                        materials.</li>
                                                    <li>Illustrating concepts by designing examples of art arrangement,
                                                        size, type size and style and submitting them for approval.</li>
                                                    <li>Preparing finished art by operating necessary equipment and
                                                        software</li>
                                                    <li>Coordinating with outside agencies, art services, web designer,
                                                        marketing, printers, and colleagues as necessary.</li>
                                                    <li>Contributing to team efforts by accomplishing tasks as needed.
                                                    </li>
                                                    <li>Communicating with clients about layout and design.</li>
                                                    <li>Creating a wide range of graphics and layouts for product
                                                        illustrations, company logos, and websites with software such as
                                                        photoshop, illustrator, 3D, Videos</li>
                                                    <li>Reviewing final layouts and suggesting improvements when
                                                        necessary.</li>
                                                </ul>
                                                <br/>
                                                <strong>Web & Graphics Designer Requirements:</strong>
                                                <ul>
                                                    <li>Basic knowledge of HTML, CSS, and responsive design</li>
                                                    <li>Understanding of UI/UX principles</li>
                                                    <li>Ability to create social media posts, banners, and basic
                                                        graphics</li>
                                                    <li>Familiarity with design tools like Canva, Photoshop,
                                                        Illustrator, or Figma</li>
                                                    <li>Ability to convert ideas into clean visual designs</li>
                                                    <li>Willingness to learn web layouts, wireframes, and prototypes
                                                    </li>
                                                    <li>Good sense of color combinations and typography</li>
                                                    <li>Basic understanding of website components (header, footer,
                                                        forms, sections)</li>
                                                    <li>Creativity and attention to detail</li>
                                                    <li>Ability to follow brand guidelines</li>
                                                    <li>Good communication and teamwork skills</li>
                                                    <li>Time management and adaptability</li>
                                                    <li>Basic knowledge of exporting assets for web</li>
                                                    <li>Eagerness to learn new tools and trends in design</li>
                                                </ul>

                                                <br/>
                                                <div className="desctop-view">
                                                    <strong>More releted positions:</strong>
                                                    <div className="simmilor-position">
                                                        <div className="positions-box">
                                                            <div className="image">
                                                                <img style={{maxWidth: "255px"}}
                                                                    src="img/blog/Internship_for_Graphic_Designer.png"
                                                                    alt="Internship for Graphic Designer"
                                                                    data-no-retina=""/>
                                                            </div>
                                                            <div className="content">
                                                                <a href="internship-for-graphic-designer.html"
                                                                    className="mt-2 fw-600 fs-20 lh-28 text-dark-gray text-dark-gray-hover d-inline-block w-95 sm-w-100">Internship
                                                                    for Graphic Designer</a>
                                                            </div>
                                                        </div>

                                                    </div>
                                                </div>

                                            </div>



                                            {/*<!-- RIGHT SIDEBAR -->*/}
                                            <div className="job-sidebar">
                                                <div className="sidebar-box">
                                                    <h4>Workplace Type</h4>
                                                    <p>In-Office</p>
                                                </div>

                                                <div className="sidebar-box">
                                                    <h4>Employment Type</h4>
                                                    <p>Full-Time</p>
                                                </div>



                                                <div className="sidebar-box">
                                                    <h4>Work Experience</h4>
                                                    <p>Fresher</p>
                                                </div>

                                                <div className="sidebar-box">
                                                    <h4>Education</h4>
                                                    <p>Higher Secondary(12th Pass) (Preferred)</p>
                                                    <p>Bachelor's Degree</p>
                                                </div>

                                                <div className="sidebar-box">
                                                    <h4>Skills</h4>
                                                    <p>HTML & CSS, Photoshop,Illustrator, Figma, Canva</p>
                                                </div>

                                                <div className="d-flex flex-wrap  mt-n-15"><span
                                                        className="btn skills-button mt-4 me-5 text-capitalize">Layouts</span><span
                                                        className="btn skills-button mt-4 me-5 text-capitalize">Wireframing</span><span
                                                        className="btn skills-button mt-4 me-5 text-capitalize">Branding</span><span
                                                        className="btn skills-button mt-4 me-5 text-capitalize">Icon
                                                        Design</span><span
                                                        className="btn skills-button mt-4 me-5 text-capitalize">Communication
                                                    </span><span
                                                        className="btn skills-button mt-4 me-5 text-capitalize">coding</span>
                                                </div>
                                            </div>

                                            <div className="mobile-view">
                                                <strong>More releted positions:</strong>
                                                <div className="simmilor-position">
                                                    <div className="positions-box">
                                                        <div className="image">
                                                            <img style={{maxWidth: "255px"}}
                                                                src="img/blog/Internship_for_Graphic_Designer.png"
                                                                alt="Internship for Graphic Designer" data-no-retina=""/>
                                                        </div>
                                                        <div className="content">
                                                            <a href="internship-for-graphic-designer.html"
                                                                className="mt-2 fw-600 fs-20 lh-28 text-dark-gray text-dark-gray-hover d-inline-block w-95 sm-w-100">Internship
                                                                for Graphic Designer</a>
                                                        </div>
                                                    </div>

                                                </div>
                                            </div>

                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/*<!-- end contact popup -->*/}
                    </div>

                    <div
                        className="row border-bottom border-2 border-color-dark-gray pb-50px mb-50px sm-pb-35px sm-mb-35px ">
                        <div className="col-md-1 text-center text-md-end md-mb-15px">
                            <div className="fs-30 fw-600 text-dark-gray">02</div>
                        </div>
                        <div className="col-md-7 offset-lg-1 icon-with-text-style-01 md-mb-25px">
                            <div className="feature-box feature-box-left-icon-middle last-paragraph-no-margin">

                                <div className="feature-box-content">
                                    <h5 className="mb-0 fw-500 text-black">Digital Marketer | SEO | SMO | PPC</h5>
                                    <div className="oppnning-icons">
                                        <div className="d-flex align-items-center ">
                                            <span><i className="fas me-1 fa-code-branch"></i></span>
                                            <p className="ps-5 mb-0">Marketing</p>
                                        </div>
                                        <div className="d-flex align-items-center">
                                            <span><i className="fas me-1 fa-map-marker-alt"></i></span>
                                            <p className="ps-5 mb-0">In-Office</p>
                                        </div>

                                        <div className=" align-items-center">

                                            <p className="mb-0">Faridabad, India</p>
                                        </div>

                                        <div className="d-flex align-items-center">
                                            <span><i className="fas me-1 fa-briefcase"></i></span>
                                            <p className="ps-5 mb-0">Fresher</p>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-4 text-center text-md-end">
                            <a href="#Digital-Marketing"
                                className="btn popup-with-form view-btn btn-large btn-expand-ltr text-dark-gray btn-rounded fw-700"><span
                                    className="bg-base-color"></span>View details</a>
                        </div>

                        {/*<!-- start contact popup -->*/}
                        <div id="Digital-Marketing"
                            className="p-0 form-padding bg-white contact-form-style-01 position-relative text-center mfp-hide">
                            <div className="row g-0">

                                <div className="col-12">
                                    <div className=" text-left  ">
                                        {/*<!-- HEADER SECTION -->*/}
                                        <div className="job-header">
                                            <div className="text">
                                                <h2>Digital Marketer | SEO | SMO | PPC</h2>
                                                <div className="oppnning-icons">
                                                    <div className="d-flex align-items-center ">
                                                        <span><i className="fas me-1 fa-code-branch"></i></span>
                                                        <p className="ps-5 mb-0">Marketing</p>
                                                    </div>
                                                    <div className="d-flex align-items-center">
                                                        <span><i className="fas me-1 fa-map-marker-alt"></i></span>
                                                        <p className="ps-5 mb-0">In-Office</p>
                                                    </div>

                                                    <div className=" align-items-center">

                                                        <p className="mb-0">Faridabad, India</p>
                                                    </div>

                                                    <div className="d-flex align-items-center">
                                                        <span><i className="fas me-1 fa-briefcase"></i></span>
                                                        <p className="ps-5 mb-0">Fresher</p>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="job-buttons">
                                                <a className="btn-outline mfp-close" href="#">See all jobs</a>
                                                <a className="btn-primary modal-popup" href="#modal-popup">Apply</a>

                                                  {/*<!-- start modal pop-up -->*/}
                                                <div id="modal-popup"
                                                    className="white-popup-block mfp-hide col-xl-4 col-lg-6 col-md-7 col-11 mx-auto bg-white text-center modal-popup-main p-50px">
                                                    <div className="form_wrapper">
                                                        <div className="form_container">
                                                            <div className="title_container">
                                                                <h2>Apply Now</h2>
                                                            </div>
                                                            <div className="clearfix">
                                                                <div className="">
                                                                    <form method="post" action="internship.php"
                                                                        encType="multipart/form-data">
                                                                        <div className="input_field">
                                                                            <span><i aria-hidden="true"
                                                                                    className="fa fa-user"></i></span>
                                                                            <input type="text" name="name"
                                                                                placeholder="Your Name" required />
                                                                        </div>

                                                                        <div className="input_field">
                                                                            <span><i aria-hidden="true"
                                                                                    className="fa fa-envelope"></i></span>
                                                                            <input type="email" name="email"
                                                                                placeholder="Your Email Address"
                                                                                required />
                                                                        </div>

                                                                        <div className="input_field">
                                                                            <span><i aria-hidden="true"
                                                                                    className="fa fa-phone"></i></span>
                                                                            <input type="text" name="number"
                                                                                placeholder="Your Phone Number"
                                                                                required />
                                                                        </div>

                                                                        <div className="input_field select_option">
                                                                            <select required name="internship">
                                                                                <option value="">-- Applying for Position --
                                                                                </option>
                                                                                <option value="digital marketing">
                                                                                    Digital Marketing</option>
                                                                                <option value="php development">PHP
                                                                                    Development</option>
                                                                                <option value="business development">
                                                                                    Business Development</option>
                                                                                <option value="graphic designing">
                                                                                    Web & Graphics Designer</option>
                                                                                <option value="seo">SEO</option>
                                                                                <option value="smo">SMO</option>
                                                                                <option value="ppc">PPC</option>
                                                                            </select>
                                                                            <div className="select_arrow"></div>
                                                                        </div>

                                                                        <div className="input_field"
                                                                            style={{marginTop:"6px"}}>
                                                                            <div className="drop_box">
                                                                                <label htmlFor="fileID">Upload Your
                                                                                    Resume</label>
                                                                                <input type="file" name="file"
                                                                                    id="fileID" accept=".doc,.docx,.pdf"
                                                                                    required style={{display:"none"}}/>
                                                                                <button type="button"
                                                                                    className="btn file-choose-btn"
                                                                                    onClick={() => document.getElementById('fileID')?.click()}>
                                                                                    Choose File
                                                                                </button>
                                                                                <span id="fileName"
                                                                                    style={{marginLeft:"10px", fontSize:"14px"}}></span>
                                                                            </div>
                                                                        </div>

                                                                        <button className="button"
                                                                            type="submit">Submit</button>
                                                                    </form>

                                                                    {/*<script>
                                                                        document.getElementById('fileID').addEventListener('change', function () {
                                                                            document.getElementById('fileName').textContent = this.files[0]?.name || '';
                                                                        });
                                                                    </script>*/}

                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                </div>
                                                {/*<!-- end modal pop-up -->*/}
                                            </div>
                                        </div>

                                        <div className="job-body">

                                            {/*<!-- LEFT CONTENT -->*/}
                                            <div className="job-content">

                                                <p><strong>Joiner:</strong> Immediate</p>
                                                <p>Thaver Tech is looking for enthusiastic Digital Marketing Freshers who are ready to start their career in SEO, SMO, and PPC.</p>

                                                <strong>Key Skills:</strong>
                                                <ul>
                                                    <li>Basic understanding of SEO (On-page & Off-page)</li>

                                                    <li>Knowledge of SMO – Facebook, Instagram, LinkedIn posting</li>

                                                    <li>Basics of Google Ads / PPC</li>

                                                    <li>Understanding of keywords, meta tags, content optimization</li>

                                                    <li>Ability to create engaging posts & basic Canva designs</li>

                                                    <li>Strong analytical and reporting mindset</li>
                                                    <li>Willingness to learn and grow in a fast-paced environment</li>

                                                </ul>
                                           
                                                <strong>Key Responsibilities:</strong>
                                                <ul>
                                                    <li>Support the digital team in SEO, SMO, and PPC tasks</li>
                                                    <li>Assist in keyword research & website optimization</li>
                                                    <li>Manage social media posting and engagement</li>
                                                    <li>Help in planning and executing digital campaigns</li>
                                                    <li>Track performance & prepare basic reports</li>
                                                    <li>Stay updated with digital marketing trends</li>
                                                </ul>
                                               
                                                <strong>Who Can Apply</strong>
                                                <ul>
                                                    <li>BBA / MBA (Marketing), BCA / MCA, B.Tech or any graduate with digital interest</li>
                                                    <li>Freshers with basic digital marketing knowledge</li>
                                                    <li>Candidates who have done digital marketing courses</li>
                                                  
                                            
                                                    
                                                </ul>

                                                <strong>More releted positions:</strong>
                                                <div className="desctop-view">
                                                    <div className="simmilor-position">
                                                        <div className="positions-box">
                                                            <div className="image">
                                                                <img style={{maxWidth: "255px"}}
                                                                    src="img/blog/Digital_marketing_internship.png"
                                                                    alt="Business Development Intern" data-no-retina=""/>
                                                            </div>
                                                            <div className="content">
                                                                <a href="digital-marketing-internship.html"
                                                                    className="mt-2 fw-600 fs-20 lh-28 text-dark-gray text-dark-gray-hover d-inline-block w-95 sm-w-100">Digital
                                                                    Marketing Internship</a>
                                                            </div>
                                                        </div>
                                                        <div className="positions-box">
                                                            <div className="image">
                                                                <img style={{maxWidth: "255px"}}
                                                                    src="img/blog/PPC_Internships.png"
                                                                    alt="PPC Internships" data-no-retina=""/>
                                                            </div>
                                                            <div className="content">
                                                                <a href="ppc-internships.html"
                                                                    className="mt-2 fw-600 fs-20 lh-28 text-dark-gray text-dark-gray-hover d-inline-block w-95 sm-w-100">PPC
                                                                    Internships</a>
                                                            </div>

                                                        </div>
                                                        <div className="positions-box">
                                                            <div className="image">
                                                                <img style={{maxWidth: "255px"}}
                                                                    src="img/blog/SMO_Internship.png"
                                                                    alt="SMO Internship" data-no-retina=""/>
                                                            </div>
                                                            <div className="content">
                                                                <a href="smo-internship.html"
                                                                    className="mt-2 fw-600 fs-20 lh-28 text-dark-gray text-dark-gray-hover d-inline-block w-95 sm-w-100">SMO
                                                                    Internship</a>
                                                            </div>

                                                        </div>
                                                    </div>
                                                </div>


                                            </div>



                                            {/*<!-- RIGHT SIDEBAR -->*/}
                                            <div className="job-sidebar">
                                                <div className="sidebar-box">
                                                    <h4>Workplace Type</h4>
                                                    <p>In-Office</p>
                                                </div>

                                                <div className="sidebar-box">
                                                    <h4>Employment Type</h4>
                                                    <p>Full-Time</p>
                                                </div>



                                                <div className="sidebar-box">
                                                    <h4>Work Experience</h4>
                                                    <p>Fresher</p>
                                                </div>

                                                <div className="sidebar-box">
                                                    <h4>Education</h4>
                                                    <p>Bachelor's (Preferred)</p>
                                                </div>

                                                <div className="sidebar-box">
                                                    <h4>Skills</h4>
                                                    <p>WordPress, PHP, JavaScript, Git, SEO</p>
                                                </div>

                                                <div className="d-flex flex-wrap  mt-n-15"><span
                                                        className="btn skills-button mt-4 me-5 text-capitalize">seo</span><span
                                                        className="btn skills-button mt-4 me-5 text-capitalize">SMM</span><span
                                                        className="btn skills-button mt-4 me-5 text-capitalize">SEM</span><span
                                                        className="btn skills-button mt-4 me-5 text-capitalize">Google
                                                        Ads</span><span
                                                        className="btn skills-button mt-4 me-5 text-capitalize">PPC
                                                    </span><span
                                                        className="btn skills-button mt-4 me-5 text-capitalize">Analytics</span>
                                                    <span className="btn skills-button mt-4 me-5 text-capitalize">Social
                                                        Media</span>
                                                    <span
                                                        className="btn skills-button mt-4 me-5 text-capitalize">Optimization</span>
                                                    <span
                                                        className="btn skills-button mt-4 me-5 text-capitalize">Campaigns</span>
                                                    <span
                                                        className="btn skills-button mt-4 me-5 text-capitalize">Strategy</span>
                                                </div>
                                            </div>
                                             <div className="mobile-view">
                                                    <div className="simmilor-position">
                                                        <div className="positions-box">
                                                            <div className="image">
                                                                <img style={{maxWidth: "255px"}}
                                                                    src="img/blog/Digital_marketing_internship.png"
                                                                    alt="Business Development Intern" data-no-retina=""/>
                                                            </div>
                                                            <div className="content">
                                                                <a href="digital-marketing-internship.html"
                                                                    className="mt-2 fw-600 fs-20 lh-28 text-dark-gray text-dark-gray-hover d-inline-block w-95 sm-w-100">Digital
                                                                    Marketing Internship</a>
                                                            </div>
                                                        </div>
                                                        <div className="positions-box">
                                                            <div className="image">
                                                                <img style={{maxWidth: "255px"}}
                                                                    src="img/blog/PPC_Internships.png"
                                                                    alt="PPC Internships" data-no-retina=""/>
                                                            </div>
                                                            <div className="content">
                                                                <a href="ppc-internships.html"
                                                                    className="mt-2 fw-600 fs-20 lh-28 text-dark-gray text-dark-gray-hover d-inline-block w-95 sm-w-100">PPC
                                                                    Internships</a>
                                                            </div>

                                                        </div>
                                                        <div className="positions-box">
                                                            <div className="image">
                                                                <img style={{maxWidth: "255px"}}
                                                                    src="img/blog/SMO_Internship.png"
                                                                    alt="SMO Internship" data-no-retina=""/>
                                                            </div>
                                                            <div className="content">
                                                                <a href="smo-internship.html"
                                                                    className="mt-2 fw-600 fs-20 lh-28 text-dark-gray text-dark-gray-hover d-inline-block w-95 sm-w-100">SMO
                                                                    Internship</a>
                                                            </div>

                                                        </div>
                                                    </div>
                                                </div>

                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/*<!-- end contact popup -->*/}
                    </div>

                    <div
                        className="row border-bottom border-2 border-color-dark-gray pb-50px mb-50px sm-pb-35px sm-mb-35px ">
                        <div className="col-md-1 text-center text-md-end md-mb-15px">
                            <div className="fs-30 fw-600 text-dark-gray">03</div>
                        </div>
                        <div className="col-md-7 offset-lg-1 icon-with-text-style-01 md-mb-25px">
                            <div className="feature-box feature-box-left-icon-middle last-paragraph-no-margin">

                                <div className="feature-box-content">
                                    <h5 className="mb-0 fw-500 text-black">Business Development Executive</h5>
                                    <div className="oppnning-icons">
                                        <div className="d-flex  align-items-center ">
                                            <span><i className="fas me-1 fa-code-branch"></i></span>
                                            <p className="ps-5 mb-0">Marketing</p>
                                        </div>
                                        <div className="d-flex align-items-center">
                                            <span><i className="fas me-1 fa-map-marker-alt"></i></span>
                                            <p className="ps-5 mb-0">In-Office</p>
                                        </div>

                                        <div className=" align-items-center">

                                            <p className="mb-0">Faridabad, India</p>
                                        </div>

                                        <div className="d-flex  align-items-center">
                                            <span><i className="fas me-1 fa-briefcase"></i></span>
                                            <p className="ps-5 mb-0">0 - 2 years</p>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-4 text-center text-md-end">
                            <a href="#Business-Development-Executive"
                                className="btn popup-with-form view-btn btn-large btn-expand-ltr text-dark-gray btn-rounded fw-700"><span
                                    className="bg-base-color"></span>View details</a>
                        </div>
                    </div>

                    <div>
                        {/*<!-- start contact popup -->*/}
                        <div id="Business-Development-Executive"
                            className="p-0 form-padding bg-white contact-form-style-01 position-relative text-center mfp-hide">
                            <div className="row g-0">

                                <div className="col-12">
                                    <div className=" text-left ">
                                        {/*<!-- HEADER SECTION -->*/}
                                        <div className="job-header">
                                            <div className="text">
                                                <h2>Business Development Executive</h2>
                                                <div className="oppnning-icons">
                                                    <div className="d-flex  align-items-center ">
                                                        <span><i className="fas me-1 fa-code-branch"></i></span>
                                                        <p className="ps-5 mb-0">Marketing</p>
                                                    </div>
                                                    <div className="d-flex align-items-center">
                                                        <span><i className="fas me-1 fa-map-marker-alt"></i></span>
                                                        <p className="ps-5 mb-0">In-Office</p>
                                                    </div>

                                                    <div className=" align-items-center">

                                                        <p className="mb-0">Faridabad, India</p>
                                                    </div>

                                                    <div className="d-flex  align-items-center">
                                                        <span><i className="fas me-1 fa-briefcase"></i></span>
                                                        <p className="ps-5 mb-0">0 - 2 years</p>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="job-buttons">
                                                <a className="btn-outline mfp-close" href="#">See all jobs</a>
                                                <a className="btn-primary modal-popup" href="#modal-popup">Apply</a>

                                                 {/*<!-- start modal pop-up -->*/}
                                                <div id="modal-popup"
                                                    className="white-popup-block mfp-hide col-xl-4 col-lg-6 col-md-7 col-11 mx-auto bg-white text-center modal-popup-main p-50px">
                                                    <div className="form_wrapper">
                                                        <div className="form_container">
                                                            <div className="title_container">
                                                                <h2>Apply Now</h2>
                                                            </div>
                                                            <div className="clearfix">
                                                                <div className="">
                                                                    <form method="post" action="internship.php"
                                                                        encType="multipart/form-data">
                                                                        <div className="input_field">
                                                                            <span><i aria-hidden="true"
                                                                                    className="fa fa-user"></i></span>
                                                                            <input type="text" name="name"
                                                                                placeholder="Your Name" required />
                                                                        </div>

                                                                        <div className="input_field">
                                                                            <span><i aria-hidden="true"
                                                                                    className="fa fa-envelope"></i></span>
                                                                            <input type="email" name="email"
                                                                                placeholder="Your Email Address"
                                                                                required />
                                                                        </div>

                                                                        <div className="input_field">
                                                                            <span><i aria-hidden="true"
                                                                                    className="fa fa-phone"></i></span>
                                                                            <input type="text" name="number"
                                                                                placeholder="Your Phone Number"
                                                                                required />
                                                                        </div>

                                                                        <div className="input_field select_option">
                                                                            <select required name="internship">
                                                                                <option value="">-- Applying for Position --
                                                                                </option>
                                                                                <option value="digital marketing">
                                                                                    Digital Marketing</option>
                                                                                <option value="php development">PHP
                                                                                    Development</option>
                                                                                <option value="business development">
                                                                                    Business Development</option>
                                                                                <option value="graphic designing">
                                                                                    Web & Graphics Designer</option>
                                                                                <option value="seo">SEO</option>
                                                                                <option value="smo">SMO</option>
                                                                                <option value="ppc">PPC</option>
                                                                            </select>
                                                                            <div className="select_arrow"></div>
                                                                        </div>

                                                                        <div className="input_field"
                                                                            style={{marginTop: "6px"}}>
                                                                            <div className="drop_box">
                                                                                <label htmlFor="fileID">Upload Your
                                                                                    Resume</label>
                                                                                <input type="file" name="file"
                                                                                    id="fileID" accept=".doc,.docx,.pdf"
                                                                                    required style={{display: "none"}}/>
                                                                                <button type="button"
                                                                                    className="btn file-choose-btn"
                                                                                    onClick={() => document.getElementById('fileID')?.click()}>
                                                                                    Choose File
                                                                                </button>
                                                                                <span id="fileName"
                                                                                    style={{marginLeft: "10px", fontSize: "14px"}}></span>
                                                                            </div>
                                                                        </div>

                                                                        <button className="button"
                                                                            type="submit">Submit</button>
                                                                    </form>

                                                                    {/*<script>
                                                                        document.getElementById('fileID').addEventListener('change', function () {
                                                                            document.getElementById('fileName').textContent = this.files[0]?.name || '';
                                                                        });
                                                                    </script>*/}

                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                </div>
                                                {/*<!-- end modal pop-up -->*/}
                                            </div>
                                        </div>

                                        <div className="job-body">

                                            {/*<!-- LEFT CONTENT -->*/}
                                            <div className="job-content">

                                                <p><strong>Job Title:</strong> Business Development Executive</p>
                                                <p><strong>Location:</strong> Faridabad</p>
                                                <p><strong>Company:</strong> Thaver Tech Pvt Ltd</p>


                                                <strong>About the Role:</strong>
                                                <p>At Thaver Tech Pvt Ltd, the Business Development team serves as the
                                                    first touchpoint for potential clients and plays a crucial role in
                                                    driving business growth.
                                                    <br/>
                                                    As part of our presales and client acquisition function, you will
                                                    work on leads generated through marketing, referrals, and
                                                    partnership channels—qualifying them via calls, messages, and
                                                    emails, and converting them into customers.
                                                </p>
                                                <p>Your primary responsibility is to build a strong and qualified sales
                                                    pipeline for our technology and digital service offerings across our
                                                    operational regions.</p>
                                             
                                                <strong>Key Responsibilities:</strong>
                                                <ul>
                                                    <li>Explain and promote our products/services to potential clients
                                                        through phone, email, and other communication channels.</li>
                                                    <li>Qualify and nurture leads through the sales funnel, ensuring
                                                        solutions match client requirements.</li>
                                                    <li>Use and adapt sales scripts to effectively engage different
                                                        types of prospects.</li>
                                                    <li>Schedule meetings, conduct product demos/site visits when
                                                        necessary, and support the closure of deals.</li>
                                                    <li>Strategically build and manage a strong sales pipeline for
                                                        priority industries and regions.</li>
                                                    <li>Follow up with leads to maintain engagement and drive
                                                        conversions.</li>
                                                    <li>Collect and analyze sales data, market trends, and customer
                                                        feedback to improve sales strategies.</li>
                                                    <li>Maintain accurate data and hygiene in the CRM for seamless
                                                        tracking and reporting.</li>
                                                    <li>Apply creative problem-solving to meet and exceed sales targets.
                                                    </li>
                                                </ul>
                                                <br/>
                                                <strong>Qualifications & Experience:</strong>
                                                <ul>
                                                    <li>Bachelor’s degree in any field.</li>
                                                    <li>Good verbal and written communication skills with strong
                                                        presentation ability.</li>
                                                    <li>Freshers are welcome.</li>
                                                    <li>Basic understanding or familiarity with sales will be an added
                                                        advantage.</li>
                                                </ul>
                                                <br/>
                                                <strong>More releted positions:</strong>
                                                <div className="desctop-view">
                                                    <div className="simmilor-position">
                                                    <div className="positions-box">
                                                        <div className="image">
                                                            <img style={{maxWidth: "255px"}}
                                                                src="img/blog/Business_Development_Intern.png"
                                                                alt="Business Development Intern" data-no-retina=""/>
                                                        </div>
                                                        <div className="content">
                                                            <a href="business-development-intern.html"
                                                                className="mt-2 fw-600 fs-20 lh-28 text-dark-gray text-dark-gray-hover d-inline-block w-95 sm-w-100">Business
                                                                Development Intern</a>
                                                        </div>
                                                    </div>

                                                </div>
                                                </div>

                                            </div>



                                            {/*<!-- RIGHT SIDEBAR -->*/}
                                            <div className="job-sidebar">
                                                <div className="sidebar-box">
                                                    <h4>Workplace Type</h4>
                                                    <p>In office</p>
                                                </div>

                                                <div className="sidebar-box">
                                                    <h4>Employment Type</h4>
                                                    <p>Full-Time</p>
                                                </div>


                                                <div className="sidebar-box">
                                                    <h4>Work Experience (years)</h4>
                                                    <p>0 - 2 years</p>
                                                    <p>Freshers can apply</p>
                                                </div>

                                                <div className="sidebar-box">
                                                    <h4>Education</h4>
                                                    <p>Bachelor's Degree</p>
                                                </div>

                                                <div className="sidebar-box">
                                                    <h4>Skills</h4>
                                                    <p>Excellent communication<br/>
                                                        Presentation skills<br/>
                                                        Lead qualification<br/>
                                                        Strong follow-up ability<br/>
                                                        Basic sales<br/>
                                                        Negotiation understanding<br/>
                                                        Analytical mindset<br/>
                                                        CRM familiarity<br/>
                                                        Problem-solving<br/>
                                                        Target-driven approach</p>
                                                </div>

                                                <div className="d-flex flex-wrap  mt-n-15"><span
                                                        className="btn skills-button mt-4 me-5 text-capitalize">Executive</span><span
                                                        className="btn skills-button mt-4 me-5 text-capitalize">Growth</span><span
                                                        className="btn skills-button mt-4 me-5 text-capitalize">Lead
                                                        Generation</span><span
                                                        className="btn skills-button mt-4 me-5 text-capitalize">Tech Sales
                                                    </span><span
                                                        className="btn skills-button mt-4 me-5 text-capitalize">Cold
                                                        Calling</span><span
                                                        className="btn skills-button mt-4 me-5 text-capitalize">Communication</span>
                                                    <span className="btn skills-button mt-4 me-5 text-capitalize">Client
                                                        Acquisition</span>
                                                </div>
                                            </div>
                                             <div className="mobile-view">
                                                    <div className="simmilor-position">
                                                    <div className="positions-box">
                                                        <div className="image">
                                                            <img style={{maxWidth: "255px"}}
                                                                src="img/blog/Business_Development_Intern.png"
                                                                alt="Business Development Intern" data-no-retina=""/>
                                                        </div>
                                                        <div className="content">
                                                            <a href="business-development-intern.html"
                                                                className="mt-2 fw-600 fs-20 lh-28 text-dark-gray text-dark-gray-hover d-inline-block w-95 sm-w-100">Business
                                                                Development Intern</a>
                                                        </div>
                                                    </div>

                                                </div>
                                                </div>

                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/*<!-- end contact popup -->*/}
                    </div>

                    <div className="row align-items-center">
                        <div className="col-md-1 text-center text-md-end md-mb-15px">
                            <div className="fs-30 fw-600 text-dark-gray">04</div>
                        </div>
                        <div className="col-md-7 offset-lg-1 icon-with-text-style-01 md-mb-25px">
                            <div className="feature-box feature-box-left-icon-middle last-paragraph-no-margin">

                                <div className="feature-box-content">
                                    <h5 className="mb-0 fw-500 text-black">PHP Developer</h5>
                                    <div className="oppnning-icons">
                                        <div className="d-flex align-items-center ">
                                            <span><i className="fas me-1 fa-code-branch"></i></span>
                                            <p className="ps-5 mb-0">Engineering</p>
                                        </div>
                                        <div className="d-flex align-items-center">
                                            <span><i className="fas me-1 fa-map-marker-alt"></i></span>
                                            <p className="ps-5 mb-0">In-Office</p>
                                        </div>

                                        <div className="align-items-center">

                                            <p className="mb-0">Faridabad, India</p>
                                        </div>

                                        <div className="d-flex align-items-center">
                                            <span><i className="fas me-1 fa-briefcase"></i></span>
                                            <p className="ps-5 mb-0">Fresher</p>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-4 text-center text-md-end">
                            <a href="#contact-form"
                                className="btn popup-with-form view-btn btn-large btn-expand-ltr text-dark-gray btn-rounded fw-700"><span
                                    className="bg-base-color"></span>View details</a>
                        </div>

                        {/*<!-- start contact popup -->*/}
                        <div id="contact-form"
                            className="p-0 form-padding bg-white contact-form-style-01 position-relative text-center mfp-hide">
                            <div className="row g-0">

                                <div className="col-12">
                                    <div className=" text-left  bg-white">
                                        {/*<!-- HEADER SECTION -->*/}
                                        <div className="job-header">
                                            <div className="text">
                                                <h2>PHP Developer</h2>
                                                <div className="oppnning-icons">
                                                    <div className="d-flex align-items-center ">
                                                        <span><i className="fas me-1 fa-code-branch"></i></span>
                                                        <p className="ps-5 mb-0">Engineering</p>
                                                    </div>
                                                    <div className="d-flex align-items-center">
                                                        <span><i className="fas me-1 fa-map-marker-alt"></i></span>
                                                        <p className="ps-5 mb-0">In-Office</p>
                                                    </div>

                                                    <div className="align-items-center">

                                                        <p className="mb-0">Faridabad, India</p>
                                                    </div>

                                                    <div className="d-flex align-items-center">
                                                        <span><i className="fas me-1 fa-briefcase"></i></span>
                                                        <p className="ps-5 mb-0">Fresher</p>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="job-buttons">
                                                <a className="btn-outline mfp-close" href="#">See all jobs</a>
                                                <a className="btn-primary modal-popup" href="#modal-popup">Apply</a>

                                                  {/*<!-- start modal pop-up -->*/}
                                                <div id="modal-popup"
                                                    className="white-popup-block mfp-hide col-xl-4 col-lg-6 col-md-7 col-11 mx-auto bg-white text-center modal-popup-main p-50px">
                                                    <div className="form_wrapper">
                                                        <div className="form_container">
                                                            <div className="title_container">
                                                                <h2>Apply Now</h2>
                                                            </div>
                                                            <div className="clearfix">
                                                                <div className="">
                                                                    <form method="post" action="internship.php"
                                                                        encType="multipart/form-data">
                                                                        <div className="input_field">
                                                                            <span><i aria-hidden="true"
                                                                                    className="fa fa-user"></i></span>
                                                                            <input type="text" name="name"
                                                                                placeholder="Your Name" required />
                                                                        </div>

                                                                        <div className="input_field">
                                                                            <span><i aria-hidden="true"
                                                                                    className="fa fa-envelope"></i></span>
                                                                            <input type="email" name="email"
                                                                                placeholder="Your Email Address"
                                                                                required />
                                                                        </div>

                                                                        <div className="input_field">
                                                                            <span><i aria-hidden="true"
                                                                                    className="fa fa-phone"></i></span>
                                                                            <input type="text" name="number"
                                                                                placeholder="Your Phone Number"
                                                                                required />
                                                                        </div>

                                                                        <div className="input_field select_option">
                                                                            <select required name="internship">
                                                                                <option value="">-- Applying for Position --
                                                                                </option>
                                                                                <option value="digital marketing">
                                                                                    Digital Marketing</option>
                                                                                <option value="php development">PHP
                                                                                    Development</option>
                                                                                <option value="business development">
                                                                                    Business Development</option>
                                                                                <option value="graphic designing">
                                                                                    Web & Graphics Designer</option>
                                                                                <option value="seo">SEO</option>
                                                                                <option value="smo">SMO</option>
                                                                                <option value="ppc">PPC</option>
                                                                            </select>
                                                                            <div className="select_arrow"></div>
                                                                        </div>

                                                                        <div className="input_field"
                                                                            style={{marginTop: "6px"}}>
                                                                            <div className="drop_box">
                                                                                <label htmlFor="fileID">Upload Your
                                                                                    Resume</label>
                                                                                <input type="file" name="file"
                                                                                    id="fileID" accept=".doc,.docx,.pdf"
                                                                                    required style={{display: "none"}}/>
                                                                                <button type="button"
                                                                                    className="btn file-choose-btn"
                                                                                    onClick={() => document.getElementById('fileID')?.click()}>
                                                                                    Choose File
                                                                                </button>
                                                                                <span id="fileName"
                                                                                    style={{marginLeft: "10px", fontSize: "14px"}}></span>
                                                                            </div>
                                                                        </div>

                                                                        <button className="button"
                                                                            type="submit">Submit</button>
                                                                    </form>

                                                                    {/*<script>
                                                                        document.getElementById('fileID').addEventListener('change', function () {
                                                                            document.getElementById('fileName').textContent = this.files[0]?.name || '';
                                                                        });
                                                                    </script>*/}

                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                </div>
                                                {/*<!-- end modal pop-up -->*/}
                                            </div>
                                        </div>

                                        <div className="job-body">

                                            {/*<!-- LEFT CONTENT -->*/}
                                            <div className="job-content">

                                                <p><strong>Joiner:</strong> Immediate</p>

                                           
                                                <p>Thaver Tech is looking for passionate PHP Developer Freshers who are eager to learn, grow, and build real-world digital solutions.</p>
                                                <strong>Key Responsibilities:</strong>
                                                <ul>
                                                    <li>Assist in developing and maintaining web applications</li>
                                                    <li>Work with senior developers on live projects</li>
                                                    <li>Test, debug, and optimize code</li>
                                                    <li>Learn and implement new features as required</li>
                                                    
                                                </ul>
                                             
                                                <strong>Required Skills</strong>
                                                <ul>
                                                    <li>Basic knowledge of PHP, MySQL, HTML, CSS, JavaScript</li>
                                                    <li>Understanding of OOPs Concepts</li>
                                                    <li>Familiarity with Laravel/CodeIgniter (added advantage)
                                                    </li>
                                                   
                                                    <li>Strong problem-solving and logical skills</li>
                                                    <li>Eager to learn and adapt to new technologies</li>
                                                </ul>
                                             
                                                <strong>Who Can Apply:</strong>
                                                <ul>
                                                    <li>BCA / MCA / B.Tech / Diploma</li>
                                                    <li>Freshers with good knowledge of PHP</li>
                                                    <li>Good communication skills</li>
                                                
                                                </ul>
                                           
                                                <strong>More releted positions:</strong>
                                                <div className="desctop-view">
                                                    <div className="simmilor-position">
                                                    <div className="positions-box">
                                                        <div className="image">
                                                            <img style={{maxWidth: "255px"}}
                                                                src="img/blog/Internship_in_php.png"
                                                                alt="Internship in php" data-no-retina=""/>
                                                        </div>
                                                        <div className="content">
                                                            <a href="internship-in-php.html"
                                                                className="mt-2 fw-600 fs-20 lh-28 text-dark-gray text-dark-gray-hover d-inline-block w-95 sm-w-100">Internship
                                                                in PHP</a>
                                                        </div>
                                                    </div>

                                                </div>
                                                </div>

                                            </div>



                                            {/*<!-- RIGHT SIDEBAR -->*/}
                                            <div className="job-sidebar">
                                                <div className="sidebar-box">
                                                    <h4>Workplace Type</h4>
                                                    <p>In office</p>
                                                </div>

                                                <div className="sidebar-box">
                                                    <h4>Employment Type</h4>
                                                    <p>Full-Time</p>
                                                </div>



                                                <div className="sidebar-box">
                                                    <h4>Work Experience</h4>
                                                    <p>Fresher</p>
                                                </div>

                                                <div className="sidebar-box">
                                                    <h4>Education</h4>
                                                    <p>BCA / MCA / B.Tech / Diploma</p>
                                                </div>

                                                <div className="sidebar-box">
                                                    <h4>Skills</h4>
                                                    <p>PHP Programming, Database Management, Frameworks, Frontend
                                                        Integration, Debugging & Problem-Solving, Version Control, API
                                                        Development, Security & Performance, Team Collaboration</p>
                                                </div>

                                                <div className="d-flex flex-wrap  mt-n-15"><span
                                                        className="btn skills-button mt-4 me-5 text-capitalize">PHP</span><span
                                                        className="btn skills-button mt-4 me-5 text-capitalize">Database</span><span
                                                        className="btn skills-button mt-4 me-5 text-capitalize">Integration</span><span
                                                        className="btn skills-button mt-4 me-5 text-capitalize">
                                                        coding</span><span
                                                        className="btn skills-button mt-4 me-5 text-capitalize">API
                                                        Developmen</span><span
                                                        className="btn skills-button mt-4 me-5 text-capitalize">Version
                                                        Control</span><span
                                                        className="btn skills-button mt-4 me-5 text-capitalize">Management</span>
                                                </div>
                                            </div>

                                            <div className="mobile-view">
                                                    <div className="simmilor-position">
                                                    <div className="positions-box">
                                                        <div className="image">
                                                            <img style={{maxWidth: "255px"}}
                                                                src="img/blog/Internship_in_php.png"
                                                                alt="Internship in php" data-no-retina=""/>
                                                        </div>
                                                        <div className="content">
                                                            <a href="internship-in-php.html"
                                                                className="mt-2 fw-600 fs-20 lh-28 text-dark-gray text-dark-gray-hover d-inline-block w-95 sm-w-100">Internship
                                                                in PHP</a>
                                                        </div>
                                                    </div>

                                                </div>
                                                </div>

                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/*<!-- end contact popup -->*/}

                    </div>
                </div>
            </div>
            <div className="row mx-0 justify-content-center"
                data-anime='{ "el": "childs", "translateY": [0, 0], "opacity": [0,1], "duration": 200, "delay": 0, "staggervalue": 100, "easing": "easeOutQuad" }'>
                <div
                    className="col-auto text-center last-paragraph-no-margin bg-dark-gray pt-15px pb-15px ps-8 pe-8 border-radius-100px">
                    <div className="d-inline-block align-middle me-5px text-base-color">
                        <i className="bi bi-envelope"></i>
                    </div>
                    <div className="d-inline-block align-middle text-white sm-lh-24">Take the next step in your career
                        growth with us. &nbsp;&nbsp;<a href="mailto:mailus@thavertech.com"
                            className="text-white fw-500 text-decoration-line-bottom">
                            Send Your Resume</a></div>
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