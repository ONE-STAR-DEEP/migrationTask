'use client'

import { SmoothHardLink } from '@/app/components/CustomLink'
import Navbar from '@/app/components/navbar'
import Link from 'next/link'
import React from 'react'

const page = () => {
    return (
        <div>
                <header style={{ position: "static" }}>
                    {/*<!-- start navigation -->*/}
                    <nav className="navbar navbar-expand-lg header-light header-transparent nav-bg disable-fixed">
                        <div className="container-fluid">
                            <div className="col-auto col-lg-3 col-md-4 me-lg-0 me-auto" style={{ display: "flex", alignItems: "center" }}>
                                <a className="navbar-brand" href="/">
                                    <img height="" width="" src="/img/logo.jpg" data-at2x="img/logo.jpg" alt="thavertech logo"
                                        className="delogo" />
                                </a>
                                <a className="logo-name" href="/"><span>thaver tech</span>
                                    <strong>Your Thought, Our Invention</strong>
                                </a>
                            </div>
                            <div className="col-auto col-lg-7 menu-order position-static">
                                <button className="navbar-toggler float-start" type="button" data-bs-toggle="collapse"
                                    data-bs-target="#navbarNav" aria-controls="navbarNav" aria-label="Toggle navigation">
                                    <span className="navbar-toggler-line"></span>
                                    <span className="navbar-toggler-line"></span>
                                    <span className="navbar-toggler-line"></span>
                                    <span className="navbar-toggler-line"></span>
                                </button>

                                <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
                                    <ul className="navbar-nav">
                                        <li className="nav-item"><Link href="/" className="nav-link">Home</Link></li>
                                        <li className="nav-item"><Link href="/about" className="nav-link" >About</Link></li>
                                        <li className="nav-item dropdown dropdown-with-icon">
                                            <a href="#" className="nav-link">Services</a>
                                            <i className="fa-solid fa-angle-down dropdown-toggle" id="navbarDropdownMenuLink"
                                                role="button" data-bs-toggle="dropdown" aria-expanded="false"></i>
                                            <ul className="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
                                                <li>
                                                    <a href="/services/design">
                                                        <img src="/img/menu-icon/1.png" className="w-40px" alt="Design Service" />
                                                        <div className="submenu-icon-content">
                                                            <span>Design</span>
                                                        </div>
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="/services/development">
                                                        <img src="/img/menu-icon/2.png" className="w-40px" alt="Development Service" />
                                                        <div className="submenu-icon-content">
                                                            <span>Development</span>
                                                        </div>
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="/services/digital">
                                                        <img src="/img/menu-icon/3.png" className="w-40px" alt="Digital Service" />
                                                        <div className="submenu-icon-content">
                                                            <span>Digital</span>
                                                        </div>
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="/services/itServices">
                                                        <img src="/img/menu-icon/4.png" className="w-40px" alt="Managed IT Services" />
                                                        <div className="submenu-icon-content">
                                                            <span>Managed IT Services</span>
                                                        </div>
                                                    </a>
                                                </li>
                                            </ul>
                                        </li>

                                        <li className="nav-item">
                                            <SmoothHardLink href="/projects" className="nav-link">Projects</SmoothHardLink>
                                        </li>

                                        <li className="nav-item">
                                            <SmoothHardLink href="/client" className="nav-link">Client</SmoothHardLink>
                                        </li>

                                        <li className="nav-item">
                                            <SmoothHardLink href="/blog" className="nav-link">Blog</SmoothHardLink>
                                        </li>

                                        <li className="nav-item">
                                            <SmoothHardLink href="/team" className="nav-link">Team</SmoothHardLink>
                                        </li>

                                        <li className="nav-item">
                                            <SmoothHardLink href="/career" className="nav-link">Join us</SmoothHardLink>
                                        </li>

                                        <li className="nav-item">
                                            <SmoothHardLink href="/contact" className="nav-link">Contact</SmoothHardLink>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className="col-auto col-lg-2 text-end">
                                <div className="header-icon">
                                    <div className="header-button">
                                        <a href="/contact"
                                            className="btn btn-rounded btn-dark-gray btn-medium btn-switch-text btn-box-shadow text-transform-none">
                                            <span>
                                                <span className="btn-double-text" data-text="Talk to Us">Talk to Us</span>
                                                <span><i className="fa-solid fa-arrow-right"></i></span>
                                            </span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </nav>
                </header>
            <section className=" p-0 full-screen xl-h-600px md-h-600px sm-h-500px section-dark" data-parallax-background-ratio="0.8"
                style={{ backgroundImage: "url('/img/banner2.jpg')" }}>
                <div className="container h-100">
                    <div className="row align-items-center h-100">
                        <div className="col-xl-12 position-relative text-white"
                            data-anime='{ "el": "childs", "opacity": [0, 1], "translateY": [30, 0], "staggervalue": 200, "easing": "easeInOutSine" }'>
                            <div className="fs-80 lh-75 sm-fs-65 fw-600 mb-20px text-shadow-large ls-minus-2px">
                                <h1>Managed IT Services</h1>

                            </div>
                            <div className="top-text">
                                <h6 style={{ marginBottom: "10px" }}>What We offer</h6>
                                <span className="opacity-6 fs-20 mb-25px fw-300 d-inline-block">At The THAVER TECH PVT
                                    LTD We offer specialized expertise and comprehensive support to help your organization
                                    efficiently manage its databases, applications, and cloud infrastructure. Whether your
                                    systems are hosted on-premises or in cloud platforms such as OCI,Azure or AWS, our team of
                                    certified professionals is equipped to provide strategic guidance and technical support. We
                                    ensure that your systems are consistently optimized for peak performance, robust security,
                                    and high reliability, enabling seamless operations and business continuity.</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/*<!-- end banner -->*/}

            {/*<!-- start section -->*/}
            <section className=" overflow-hidden pb-0">
                <div className="container">
                    <div className="row mb-4 align-items-center">

                        <div className="col-xl-12  lg-ps-15px last-paragraph-no-margin  text-sm-start"
                            data-anime='{  "opacity": [0,1], "delay": 100, "staggervalue": 250, "easing": "easeOutQuad" }'>
                            <h5 className="fw-xl-600 fw-lg-500 text-dark-gray  mb-15px">The Critical Role of Database Administrators
                                (DBAs) in Managing Self-Managed Database Management System (DBMS) Risks</h5>
                            <p>Database Administrators (DBAs) play an essential role in protecting self-managed Database
                                Management Systems (DBMS) from potential security threats, operational disruptions, and data
                                breaches. Managing a self-managed DBMS environment comes with its own set of challenges, placing
                                a significant responsibility on organizations to maintain security, performance, and
                                availability. In this article, we will explore the specific risks associated with self-managed
                                DBMS and how DBAs can proactively mitigate them.</p>
                        </div>
                    </div>
                    <div className="row align-items-center justify-content-center mb-0 text-lg-start">
                        <div className="col-xl-12 md-mb-20px"
                            data-anime='{ "translateX": [50, 0], "opacity": [0,1], "duration": 1200, "delay": 0, "staggervalue": 150, "easing": "easeOutQuad" }'>
                            <h6 className="text-dark-gray fw-500 mb-15px">Understanding the Risks in Self-Managed DBMS
                                Environments
                            </h6>
                            <div className="last-paragraph-no-margin md-mb-30px"
                                data-anime='{ "translateX": [-50, 0], "opacity": [0,1], "duration": 1200, "delay": 0, "staggervalue": 150, "easing": "easeOutQuad" }'>
                                <p className="w-100">Self-managed DBMS environments offer
                                    organizations complete control over their database infrastructure, but with this control
                                    comes substantial responsibility. Without adequate measures in place, businesses expose
                                    themselves to critical risks that could compromise data security and operational stability.
                                    Key risks include:</p>
                            </div>
                            <ul className="ps-0 mt-2 Keyrisks">
                                <li><strong>Physical Security:</strong> Protecting the physical infrastructure of database
                                    servers from unauthorized access, theft, or natural disasters.</li>
                                <li><strong>Network Security:</strong> Securing the network infrastructure to prevent
                                    unauthorized access, data breaches, and network-based attacks.</li>
                                <li><strong>System Configuration:</strong> Ensuring databases are configured in a secure and
                                    optimized manner to prevent misconfigurations that could lead to vulnerabilities.</li>
                                <li><strong>Patch Management:</strong> Regularly updating and patching the database systems to
                                    address security vulnerabilities and performance issues.</li>
                                <li><strong>Backup and Recovery:</strong> Establishing a robust backup and disaster recovery
                                    strategy to minimize data loss in the event of system failures.</li>
                                <li><strong>Personnel Security:</strong> Mitigating insider threats through controlled access,
                                    role-based permissions, and personnel security protocols.</li>
                            </ul>
                        </div>

                    </div>

                </div>
            </section>
            {/*<!-- end section -->*/}

            {/*<!-- end section -->*/}
            <section className=" overflow-hidden mt-3" style={{ backgroundColor: "#ededed" }}>
                <div className="container">
                    <div className="row align-items-center justify-content-center mb-6 text-center text-lg-start">

                        <div className="col-xl-10 "
                            data-anime='{ "translateX": [50, 0], "opacity": [0,1], "duration": 1200, "delay": 0, "staggervalue": 150, "easing": "easeOutQuad" }'>
                            <h6 className="text-dark-gray fw-500 mb-15px">The DBA’s Role in Mitigating Self-Managed DBMS Risks
                            </h6>
                            <div className="last-paragraph-no-margin md-mb-30px"
                                data-anime='{ "translateX": [-50, 0], "opacity": [0,1], "duration": 1200, "delay": 0, "staggervalue": 150, "easing": "easeOutQuad" }'>
                                <p className="w-100 xl-w-100 md-w-80 sm-w-100 md-mx-auto">Database Administrators act as the first
                                    line of defense in safeguarding self-managed DBMS environments. Their technical expertise,
                                    strategic planning, and hands-on approach are essential to ensuring the security,
                                    availability, and performance of the database systems. Below is a detailed look into how
                                    DBAs contribute to risk mitigation:</p>
                            </div>

                        </div>

                        <div className="col-xl-2 col-lg-2 d-flex justify-content-center justify-content-lg-end"
                            data-anime='{ "el": "childs", "translateX": [30, 0], "opacity": [0,1], "duration": 800, "delay": 0, "staggervalue": 150, "easing": "easeOutQuad" }'>
                            {/*<!-- start slider navigation -->*/}
                            <div
                                className="slider-one-slide-prev-1 icon-small text-dark-gray swiper-button-prev slider-navigation-style-04 bg-white text-dark-gray box-shadow-large">
                                <i className="fa-solid fa-arrow-left"></i>
                            </div>
                            <div
                                className="slider-one-slide-next-1 icon-small text-dark-gray swiper-button-next slider-navigation-style-04 bg-white text-dark-gray box-shadow-large">
                                <i className="fa-solid fa-arrow-right"></i>
                            </div>
                            {/*<!-- end slider navigation -->*/}
                        </div>
                    </div>
                    <div className="row align-items-center">
                        <div className="col-12 position-relative">
                            <div className="outside-box-right-40 xs-outside-box-right-0"
                                data-anime='{ "translateX": [100, 0], "opacity": [0,1], "duration": 1200, "delay": 0, "staggervalue": 150, "easing": "easeOutQuad" }'>
                                <div className="swiper magic-cursor"
                                    data-slider-options='{ "slidesPerView":1, "spaceBetween": 25, "loop": true, "autoplay": { "delay": 10000, "disableOnInteraction": false }, "pagination": { "el": ".slider-four-slide-pagination-1", "clickable": true }, "navigation": { "nextEl": ".slider-one-slide-next-1", "prevEl": ".slider-one-slide-prev-1" }, "keyboard": { "enabled": true, "onlyInViewport": true }, "breakpoints": { "1200": { "slidesPerView": 4 }, "992": { "slidesPerView": 3 }, "768": { "slidesPerView": 1 }, "576": { "slidesPerView": 1 } }, "effect": "slide" }'>
                                    <div className="swiper-wrapper">
                                        {/*<!-- start content carousal item -->*/}
                                        <div className="swiper-slide">
                                            <div className="interactive-banner-style-08">
                                                <h4>Strengthening Physical Security</h4>
                                                <p>DBAs play a critical role in ensuring the physical infrastructure housing the
                                                    database is protected. This involves:</p>
                                                <ul style={{ paddingLeft: "18px" }} className="Keyrisks slid">
                                                    <li><b>Access Control:</b> Implementing strict physical access controls to
                                                        the data
                                                        center through surveillance, biometric access, and restricted entry
                                                        zones.</li>
                                                    <li><b>Environmental Monitoring:</b> Monitoring critical environmental
                                                        factors such
                                                        as temperature, humidity, and power supply to prevent hardware failures.
                                                    </li>
                                                    <li><b>Disaster Recovery Planning:</b> Developing a comprehensive disaster
                                                        recovery
                                                        plan to ensure business continuity in the event of physical threats.
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                        {/*<!-- end content carousal item -->*/}

                                        {/*<!-- start content carousal item -->*/}
                                        <div className="swiper-slide">
                                            <div className="interactive-banner-style-08">
                                                <h4>Enhancing Network Security</h4>
                                                <p>Network security is paramount in protecting databases from unauthorized
                                                    access, data breaches, and malicious attacks. DBAs contribute to network
                                                    security by:</p>
                                                <ul style={{ paddingLeft: "18px" }} className="Keyrisks slid">
                                                    <li><b>Firewall Configuration:</b> Configuring and managing firewalls to
                                                        restrict unauthorized access to the database.</li>
                                                    <li><b>Network Segmentation:</b> Isolating the database network from public
                                                        and less secure networks to reduce the risk of external attacks.
                                                    </li>
                                                    <li><b>Intrusion Detection and Prevention:</b> Deploying and managing
                                                        Intrusion Detection and Prevention Systems (IDS/IPS) to identify and
                                                        mitigate suspicious network activities.
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                        {/*<!-- end content carousal item -->*/}
                                        {/*<!-- start content carousal item -->*/}
                                        <div className="swiper-slide">
                                            <div className="interactive-banner-style-08">
                                                <h4>Ensuring Secure System Configuration</h4>
                                                <p>A misconfigured database can introduce critical vulnerabilities. DBAs take
                                                    proactive measures to ensure system configurations are both secure and
                                                    optimized by:</p>
                                                <ul style={{ paddingLeft: "18px" }} className="Keyrisks slid">
                                                    <li><b>Security Hardening:</b> Applying industry best practices for database
                                                        security, such as implementing strong passwords, account lockout
                                                        policies, and access controls.</li>
                                                    <li><b>Performance Tuning:</b> Continuously optimizing database performance
                                                        to prevent system slowdowns, which could expose vulnerabilities.
                                                    </li>
                                                    <li><b>Regular Audits:</b> Conducting periodic audits to assess system
                                                        configurations and address potential security loopholes.
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                        {/*<!-- end content carousal item -->*/}

                                        {/*<!-- start content carousal item -->*/}
                                        <div className="swiper-slide">
                                            <div className="interactive-banner-style-08">
                                                <h4>Managing Patches and Updates</h4>
                                                <p>Effective patch management is essential in addressing known vulnerabilities
                                                    and improving database performance. DBAs are responsible for:</p>
                                                <ul style={{ paddingLeft: "18px" }} className="Keyrisks slid">
                                                    <li><b>Patch Testing:</b> Carefully testing all patches and updates in a
                                                        controlled environment before deploying them to production systems.</li>
                                                    <li><b>Patch Prioritization:</b> Prioritizing patches based on the severity
                                                        of vulnerabilities to minimize potential risks.
                                                    </li>
                                                    <li><b>Change Management:</b> Following a formal change management process
                                                        to ensure minimal disruption during patch deployment.
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                        {/*<!-- end content carousal item -->*/}
                                        {/*<!-- start content carousal item -->*/}
                                        <div className="swiper-slide">
                                            <div className="interactive-banner-style-08">
                                                <h4>Establishing Reliable Backup and Recovery Processes</h4>
                                                <p>A strong backup and disaster recovery strategy is critical to protect data
                                                    from unexpected failures. DBAs are responsible for:</p>
                                                <ul style={{ paddingLeft: "18px" }} className="Keyrisks slid">
                                                    <li><b>Regular Backups:</b> Implementing automated and routine backups of
                                                        critical databases.</li>
                                                    <li><b>Backup Testing:</b> Conducting periodic tests to validate the
                                                        effectiveness of backup and recovery processes.
                                                    </li>
                                                    <li><b>Disaster Recovery Planning:</b> Developing a disaster recovery plan
                                                        that integrates backup and restoration procedures to minimize downtime.
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                        {/*<!-- end content carousal item -->*/}
                                        {/*<!-- start content carousal item -->*/}
                                        <div className="swiper-slide">
                                            <div className="interactive-banner-style-08">
                                                <h4>Mitigating Personnel Security Risks</h4>
                                                <p>Insider threats can pose significant risks to a self-managed DBMS. DBAs help
                                                    mitigate personnel security risks by:</p>
                                                <ul style={{ paddingLeft: "18px" }} className="Keyrisks slid">
                                                    <li><b>Access Controls:</b> Enforcing role-based access control (RBAC) and
                                                        the principle of least privilege to limit data access only to authorized
                                                        personnel.</li>
                                                    <li><b>Security Awareness Training:</b> Providing regular security training
                                                        to staff and database administrators to prevent accidental or
                                                        intentional data breaches.
                                                    </li>
                                                    <li><b>Incident Response Planning:</b> Preparing an incident response plan
                                                        to minimize the impact of security breaches or unauthorized access.
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                        {/*<!-- end content carousal item -->*/}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section>
                <div className="container">

                    <div className="row align-items-center justify-content-center mb-0 ">
                        <div className="col-xl-12"
                            data-anime='{ "translateX": [50, 0], "opacity": [0,1], "duration": 1200, "delay": 0, "staggervalue": 150, "easing": "easeOutQuad" }'>
                            <h6 className="text-dark-gray fw-500 mb-15px">How THAVER TECH’s DBA Services Can Help Mitigate
                                Self-Managed DBMS Risks
                            </h6>
                            <div className="last-paragraph-no-margin md-mb-30px"
                                data-anime='{ "translateX": [-50, 0], "opacity": [0,1], "duration": 1200, "delay": 0, "staggervalue": 150, "easing": "easeOutQuad" }'>
                                <p className="w-100 ">At THAVER TECH, our team of highly skilled
                                    Database Administrators (DBAs) is dedicated to providing end-to-end support in managing
                                    self-managed DBMS environments. We understand the critical importance of securing your data
                                    infrastructure and minimizing operational risks. Our services include:</p>
                            </div>
                            <ul className="ps-0 mt-2 Keyrisks">
                                <li><strong>Security Assessments:</strong> Conducting comprehensive security assessments to
                                    identify vulnerabilities and recommend remediation measures.</li>
                                <li><strong>Database Optimization:</strong> Improving database performance through configuration
                                    tuning, reducing downtime, and increasing operational efficiency.</li>
                                <li><strong>Backup and Recovery Planning:</strong> Designing and implementing robust backup and
                                    disaster recovery strategies tailored to your business needs.</li>

                                <li><strong>Security Incident Response:</strong> Providing rapid response and remediation in
                                    case of data breaches or security incidents.</li>

                                <li><strong>Compliance Support:</strong> Assisting organizations in meeting industry-specific
                                    compliance requirements, ensuring data security and regulatory adherence.</li>

                            </ul>
                            <p>By partnering with THAVER TECH, businesses can significantly enhance their database security
                                posture, reduce the risk of data breaches, and maintain high system availability. Our team
                                ensures that your self-managed DBMS operates securely, efficiently, and without disruption —
                                allowing you to focus on your core business functions.</p>
                            <h6>Get in Touch with Us Today</h6>
                            <p>If you are looking for professional database management services to safeguard your self-managed
                                DBMS, our team at THAVER TECH is here to help. Contact us today to learn more about how we can
                                protect and optimize your database infrastructure.</p>
                        </div>
                    </div>

                </div>
            </section>

            {/*<!-- start section -->*/}
            <section className=" pb-0" id="services" style={{ backgroundColor: "#f7f7f7" }}>
                <div className="container mb-3">
                    <h5 className="fw-600 text-dark-gray  mb-15px">Database Management Services Cloud or On-Premises</h5>
                </div>
                <div className="tab-style-08 border-bottom border-color-extra-medium-gray bg-white box-shadow-quadruple-large">
                    <div className="container-fluid">

                        {/*<!-- start tab navigation -->*/}
                        <ul className="nav nav-tabs border-0 fw-500 fs-19 text-center">
                            <li className="nav-item"><a data-bs-toggle="tab" href="#tab_eight1" className="nav-link active">Monitoring
                                and Support<span className="tab-border bg-base-color"></span></a></li>

                            <li className="nav-item"><a className="nav-link" data-bs-toggle="tab" href="#tab_eight2"
                                data-tab="counter">Security and Compliance<span className="tab-border bg-base-color"></span></a>
                            </li>

                            <li className="nav-item"><a className="nav-link" data-bs-toggle="tab" href="#tab_eight3"
                                data-tab="counter">Flexible and Economical<span className="tab-border bg-base-color"></span></a>
                            </li>

                            <li className="nav-item"><a className="nav-link" data-bs-toggle="tab" href="#tab_eight4"
                                data-tab="counter">Support <span className="tab-border bg-base-color"></span></a></li>

                            <li className="nav-item"><a className="nav-link" data-bs-toggle="tab" href="#tab_eight5"
                                data-tab="counter">Security<span className="tab-border bg-base-color"></span></a></li>

                            <li className="nav-item"><a className="nav-link" data-bs-toggle="tab" href="#tab_eight6"
                                data-tab="counter">Database<span className="tab-border bg-base-color"></span></a></li>
                            <li className="nav-item"><a className="nav-link" data-bs-toggle="tab" href="#tab_eight7"
                                data-tab="counter">Data<span className="tab-border bg-base-color"></span></a>
                            </li>
                        </ul>

                    </div>
                </div>
                <div className="container mt-2">
                    <div className="row ">

                        <div className="col-12 tab-style-08">
                            <div className="tab-content">


                                <div className="tab-pane fade in active show" id="tab_eight1">
                                    <div className="row align-items-center justify-content-center g-lg-0">

                                        <div className="col-xl-12  text-md-start"
                                            data-anime='{ "el": "childs", "translateX": [50, 0], "opacity": [0,1], "duration": 1200, "delay": 0, "staggervalue": 150, "easing": "easeOutQuad" }'>

                                            <h4 className="fw-700 text-dark-gray ls-minus-1px md-mb-20px">Monitoring and Support
                                            </h4>
                                            <p className="mb-35px md-mb-25px">We offer 24/7 proactive monitoring and support to
                                                ensure your systems remain consistently available and responsive. Our approach
                                                focuses on identifying and resolving potential issues before they escalate,
                                                minimizing downtime and disruption. With clearly defined Service Level
                                                Agreements (SLAs) and a robust ticketing and reporting platform, you can have
                                                complete peace of mind knowing that your databases and applications are managed
                                                by experts. Additionally, our services are provided at a predictable, fixed
                                                monthly fee, with a dedicated Primary DBA assigned from day one to ensure
                                                seamless and personalized support.</p>
                                        </div>
                                    </div>
                                </div>
                                {/*<!-- end tab content -->*/}
                                {/*<!-- start tab content -->*/}
                                <div className="tab-pane fade in" id="tab_eight2">
                                    <div className="row align-items-center justify-content-center g-lg-0">
                                        <div className="col-xl-12 text-md-start"
                                            data-anime='{ "el": "childs", "translateX": [50, 0], "opacity": [0,1], "duration": 1200, "delay": 0, "staggervalue": 150, "easing": "easeOutQuad" }'>

                                            <h4 className="fw-700 text-dark-gray ls-minus-1px md-mb-20px">Security and Compliance
                                            </h4>
                                            <p className="mb-35px md-mb-25px">We implement robust security measures and draw on our
                                                extensive expertise to safeguard your data against external threats such as
                                                hacking and data breaches. Our dedicated remote team is available to connect
                                                with you at your convenience, ensuring seamless support whenever required. To
                                                maintain the highest standards of security and reliability, all our services
                                                undergo rigorous annual audits for compliance. Furthermore, we offer
                                                comprehensive assistance in designing and implementing tailored policies and
                                                procedures within your environment, ensuring that your data remains consistently
                                                secure and protected.</p>
                                        </div>
                                    </div>
                                </div>
                                {/*<!-- end tab content -->*/}
                                {/*<!-- start tab content -->*/}
                                <div className="tab-pane fade in" id="tab_eight3">
                                    <div className="row align-items-center justify-content-center g-lg-0">
                                        <div className="col-xl-12  text-md-start"
                                            data-anime='{ "el": "childs", "translateX": [50, 0], "opacity": [0,1], "duration": 1200, "delay": 0, "staggervalue": 150, "easing": "easeOutQuad" }'>

                                            <h4 className="fw-700 text-dark-gray ls-minus-1px md-mb-20px">Flexible and Economical
                                            </h4>
                                            <p className="mb-35px md-mb-25px">Outsourcing your data management provides a
                                                cost-effective solution tailored to align with your budget while ensuring
                                                scalability to support your business growth and evolving needs. Our flexible
                                                service offerings are designed to accommodate your specific requirements,
                                                ranging from basic to advanced database and application support, including
                                                monitoring, maintenance, performance tuning, and more. Partnering with an
                                                experienced and reliable service provider guarantees access to high-quality
                                                services, enabling you to focus on core business functions while ensuring the
                                                optimal performance and security of your data infrastructure.</p>
                                        </div>

                                    </div>
                                </div>
                                {/*<!-- end tab content -->*/}
                                {/*<!-- start tab content -->*/}
                                <div className="tab-pane fade in" id="tab_eight4">
                                    <div className="row align-items-center justify-content-center g-lg-0">
                                        <div className="col-xl-12 text-md-start"
                                            data-anime='{ "el": "childs", "translateX": [50, 0], "opacity": [0,1], "duration": 1200, "delay": 0, "staggervalue": 150, "easing": "easeOutQuad" }'>

                                            <h4 className="fw-700 text-dark-gray ls-minus-1px md-mb-20px">Support
                                            </h4>

                                            <div className="dubble-ul">
                                                <ul className="ps-0">
                                                    <li>Health Checks</li>
                                                    <li>Performance Tuning</li>
                                                    <li> Status and Strategy</li>
                                                    <li>Best Practices</li>
                                                    <li>24×7 On-call Support</li>

                                                </ul>
                                                <ul className="ps-0">
                                                    <li>Troubleshooting</li>
                                                    <li>Mentoring</li>
                                                    <li>Application Team Support</li>
                                                    <li>SQL Code Review</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/*<!-- end tab content -->*/}
                                {/*<!-- start tab content -->*/}
                                <div className="tab-pane fade in" id="tab_eight5">
                                    <div className="row align-items-center justify-content-center g-lg-0">
                                        <div className="col-xl-12  text-md-start"
                                            data-anime='{ "el": "childs", "translateX": [50, 0], "opacity": [0,1], "duration": 1200, "delay": 0, "staggervalue": 150, "easing": "easeOutQuad" }'>

                                            <h4 className="fw-700 text-dark-gray ls-minus-1px md-mb-20px">Security
                                            </h4>
                                            <div className="dubble-ul">
                                                <ul className="ps-0">
                                                    <li>Assessments</li>
                                                    <li>Management</li>
                                                    <li>Audits</li>
                                                    <li>Best Practices</li>
                                                </ul>
                                                <ul className="ps-0">

                                                    <li>Implementations</li>
                                                    <li>Authentication
                                                    </li>
                                                    <li>User Access</li>
                                                </ul>
                                            </div>

                                        </div>
                                    </div>
                                </div>
                                {/*<!-- end tab content -->*/}
                                {/*<!-- start tab content -->*/}
                                <div className="tab-pane fade in" id="tab_eight6">
                                    <div className="row align-items-center justify-content-center g-lg-0">
                                        <div className="col-xl-12 text-md-start"
                                            data-anime='{ "el": "childs", "translateX": [50, 0], "opacity": [0,1], "duration": 1200, "delay": 0, "staggervalue": 150, "easing": "easeOutQuad" }'>

                                            <h4 className="fw-700 text-dark-gray ls-minus-1px md-mb-20px">Database
                                            </h4>
                                            <div className="dubble-ul">
                                                <ul className="ps-0">
                                                    <li>Installs Configurations</li>
                                                    <li>Patching/Upgrades</li>
                                                    <li>Cloning/Migrations</li>
                                                    <li>Database/System Management</li>
                                                    <li>Capacity Planning</li>

                                                </ul>
                                                <ul className="ps-0">

                                                    <li>Load Balancing
                                                    </li>
                                                    <li>System Documentation</li>
                                                    <li>Table Modifications</li>
                                                    <li>Stored Procedures</li>
                                                    <li>Schema Design</li>
                                                </ul>
                                            </div>

                                        </div>
                                    </div>
                                </div>
                                {/*<!-- end tab content -->*/}
                                {/*<!-- start tab content -->*/}
                                <div className="tab-pane fade in" id="tab_eight7">
                                    <div className="row align-items-center justify-content-center g-lg-0">
                                        <div className="col-xl-12  text-md-start"
                                            data-anime='{ "el": "childs", "translateX": [50, 0], "opacity": [0,1], "duration": 1200, "delay": 0, "staggervalue": 150, "easing": "easeOutQuad" }'>

                                            <h4 className="fw-700 text-dark-gray ls-minus-1px md-mb-20px">Data
                                            </h4>
                                            <div className="dubble-ul">

                                                <ul className="ps-0">
                                                    <li>Backup/Recovery</li>
                                                    <li>Disaster Recovery Design</li>
                                                    <li>Disaster Recovery Implementation</li>
                                                    <li>Disaster Recovery Regular Testing</li>
                                                    <li>Replication</li>

                                                </ul>
                                                <ul className="ps-0">
                                                    <li>Data Extraction</li>
                                                    <li>Data Transformations</li>
                                                    <li>Data loading, Manual or Automated</li>
                                                    <li>Business Intelligence</li>
                                                </ul>
                                            </div>


                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row"
                        data-anime='{ "el": "childs", "translateX": [50, 0], "opacity": [0,1], "duration": 1200, "delay": 0, "staggervalue": 150, "easing": "easeOutQuad" }'>
                        <div className="col-3">
                            <div className="server-logo">
                                <img src="/img/clients/oracle.png" alt="" />
                            </div>
                        </div>
                        <div className="col-3">
                            <div className="server-logo">
                                <img src="/img/clients/mysql.png" alt="" />
                            </div>
                        </div>
                        <div className="col-3">
                            <div className="server-logo">
                                <img src="/img/clients/postgre_sql.png" alt="" />
                            </div>
                        </div>
                        <div className="col-3">
                            <div className="server-logo">
                                <img src="/img/clients/sql_server.png" alt="" />
                            </div>
                        </div>
                        <div className="col-3">
                            <div className="server-logo">
                                <img src="/img/clients/aws.png" alt="" />
                            </div>
                        </div>
                        <div className="col-3">
                            <div className="server-logo">
                                <img src="/img/clients/microsoft_azure.png" alt="" />
                            </div>
                        </div>
                        <div className="col-3">
                            <div className="server-logo">
                                <img src="/img/clients/amazon_pedshift.png" alt="" />
                            </div>
                        </div>
                        <div className="col-3">
                            <div className="server-logo">
                                <img src="/img/clients/oracle_Ebusiness.png" alt="" />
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
        </div >
    )
}

export default page