import { Wordmark } from "./Wordmark";
import { Gallery, NewsSlider, FormPanel } from "./Interactive";
import {
  Directory,
  Resources,
  Sidebar,
  Article,
  Listing,
  Profile,
  SearchResults,
} from "./Content";
export function Home({ data, page, query }) {
  return (
    <>
      <div className="page-content bg-white">
        <section id="full_slider_banner" className="main-slider1">
          <div className="swiper main-swiper1 banner-inner full_slider_banner swiper-initialized swiper-horizontal">
            <div className="swiper-wrapper">
              <div
                className="swiper-slide swiper-slide-active"
                style={{
                  backgroundImage:
                    "url(/storage/page-images/magic-editor/1717075299.shutterstock_2267487829.jpg)",
                }}
              >
                <div className="main-slider-overlay" />
                <div className="container">
                  <div className="row text-start">
                    <div className="col-lg-10 col-md-10">
                      <div className="w-100 main-slider-content">
                        <h2 className="text-title" data-swiper-parallax="-500">
                          <span style={{ color: "#ffffff" }}>
                            Cannabis &amp; Hemp Networking Association NJ
                          </span>
                        </h2>
                        <p data-swiper-parallax="-1000">
                          <span style={{ color: "#ffffff" }}>
                            Committed to building a professional community to
                            network with industry experts
                          </span>
                        </p>
                        <div className="w-100" data-swiper-parallax="-1000">
                          <a
                            href="/become-a-member"
                            target="_blank"
                            className="btn btn-primary rounded-xl gradient btn-icon me-2 mb-2 mb-md-0"
                          >
                            <span className="me-2">Become a member</span>{" "}
                            <i className="fas fa-arrow-right" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          id="samar_content_box_2"
          className="content-inner about-wraper-1"
          style={{
            backgroundImage:
              "url(/themes/frontend/samar/images/background/bg15.png)",
            backgroundSize: "contain",
            backgroundPosition: "center right",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="container">
            <div className="row align-items-center">
              <div
                className="col-lg-5 wow fadeInLeft"
                data-wow-duration="2s"
                data-wow-delay="0.2s"
              >
                <div className="dz-media left">
                  <img
                    src="/storage/page-images/magic-editor/1716923328.shutterstock_2018937179 (1).jpg"
                    alt="About CHNANJ"
                    width="800"
                    height="800"
                  />
                </div>
              </div>
              <div
                className="col-lg-7 m-b30 wow fadeInRight"
                data-wow-duration="2s"
                data-wow-delay="0.4s"
              >
                <div className="about-details w-100 ps-md-4">
                  <div className="about-details-inner">
                    <div className="section-head style-1">
                      <h6 className="sub-title text-primary m-b15" />
                      <h2 className="title m-b20">About CHNANJ</h2>
                      <p>
                        The Cannabis &amp; Hemp Networking Association NJ is
                        committed to building a professional community where
                        ideas and resources are openly exchanged among
                        businesses in the legal cannabis, marijuana and hemp
                        industries. Through professional networking, CHNANJ
                        cultivates a community of like-minded entrepreneurs who
                        are working together to forge creative responses to
                        market challenges and support the industry's rapid
                        growth and advance the credibility, fairness and views
                        of these industries.
                      </p>
                    </div>
                    <ul className="list-check primary m-b30" />
                    <a
                      href="/about-us"
                      target="_parent"
                      className="btn btn-primary rounded-xl gradient"
                    >
                      <span>Read More</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          id="samar_content_box_3"
          className="content-inner-2"
          style={{
            backgroundImage:
              "url(/themes/frontend/samar/images/background/bg2.png)",
            backgroundSize: "contain",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="container">
            <div className="row align-items-center">
              <div
                className="col-lg-6 wow fadeInLeft"
                data-wow-duration="2s"
                data-wow-delay="0.2s"
              >
                <div className="section-head style-1">
                  <h6 className="sub-title text-primary m-b15" />
                  <h2 className="title" />
                  <p />
                </div>
                <div
                  className="icon-bx-wraper style-3 left box-hover m-r50 m-b30 wow fadeInRight"
                  data-wow-duration="2s"
                  data-wow-delay="0.4s"
                >
                  <div className="icon-bx-sm radius">
                    <a aria-disabled="true" className="icon-cell">
                      <i className="flaticon-user">
                        <span className="sr-only">Membership Guidelines</span>
                      </i>
                    </a>
                  </div>
                  <div className="icon-content">
                    <h4 className="dlab-title m-b10">Membership Guidelines</h4>
                    <p>
                      The CANNABIS &amp; HEMP NETWORK ASSOCIATION NJ operates as
                      a CLOSED NETWORK. Attendance and history with the group
                      will determine those who can become or remain members.
                    </p>
                  </div>
                </div>
                <div
                  className="w-100 w-full wow fadeInUp"
                  data-wow-delay="2.5s"
                >
                  <a
                    href="/about-us"
                    target="_parent"
                    className="btn btn-primary rounded-xl gradient"
                  >
                    Learn More
                  </a>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="cf-r-img d-lg-block d-none">
                  <Wordmark wide />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          id="samar_post_slider_1"
          className="content-inner-3"
          style={{
            backgroundImage:
              "url(/themes/frontend/samar/images/background/bg16.png)",
            backgroundSize: "cover",
            backgroundPosition: "top center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="container">
            <div className="section-head style-1 text-center">
              <h6 className="sub-title text-primary m-b15">Our Blog</h6>
              <h2 className="title">Latest News &amp; Blog</h2>
              <p />
            </div>
            <NewsSlider items={data.slides} />
          </div>
        </section>
      </div>
    </>
  );
}
export function About({ data, page, query }) {
  return (
    <>
      <div className="page-content bg-white">
        <PageBanner
          tag="section"
          title="About Us"
          style={{
            backgroundImage:
              "url(/storage/page-images/magic-editor/1715712380.About-Banner.jpg)",
          }}
        />
        <section
          id="samar_content_box_5"
          className="content-inner about-wraper-1"
          style={{
            backgroundImage:
              "url(/themes/frontend/samar/images/background/bg15.png)",
            backgroundSize: "contain",
            backgroundPosition: "center right",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="container">
            <div className="row align-items-center">
              <div
                className="col-lg-5 wow fadeInLeft"
                data-wow-duration="2s"
                data-wow-delay="0.2s"
              >
                <div className="dz-media left">
                  <img
                    src="/storage/page-images/magic-editor/1716909936.shutterstock_1364355605.jpg"
                    alt="Who We Are?"
                    width="800"
                    height="800"
                  />
                </div>
              </div>
              <div
                className="col-lg-7 m-b30 wow fadeInRight"
                data-wow-duration="2s"
                data-wow-delay="0.4s"
              >
                <div className="about-details w-100 ps-md-4">
                  <div className="about-details-inner">
                    <div className="section-head style-1">
                      <h2 className="title m-b20">Who We Are?</h2>
                      <h6 className="sub-title text-primary mb-3" />
                      <p>
                        The CANNABIS &amp; HEMP NETWORKING ASSOCIATION NJ is a
                        not-for-profit organization operating primarily for the
                        purpose of sharing knowledge and generating business
                        opportunities for its members.{"\n\n"}​CHNANJ consists
                        of member firms that are actively conducting business in
                        the legal Cannabis, Marijuana and/or Hemp industries.
                        Representation is either by an owner, partner or key
                        employee. Meetings are held once a month. During these
                        meetings, market intelligence, business referrals,
                        educational topics and general business information are
                        exchanged. Members and guests are also encouraged to
                        meet outside of formal CHNANJ meetings. Through
                        one-on-one meetings, members will develop personal
                        connections that result in long-term business
                        relationships.{" "}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          id="samar_content_box_2"
          className="content-inner about-wraper-1"
          style={{
            backgroundImage:
              "url(/themes/frontend/samar/images/background/bg15.png)",
            backgroundSize: "contain",
            backgroundPosition: "center right",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="container">
            <div className="row align-items-center">
              <div
                className="col-lg-5 wow fadeInLeft"
                data-wow-duration="2s"
                data-wow-delay="0.2s"
              >
                <div className="dz-media left">
                  <img
                    src="/storage/page-images/magic-editor/1716911403.shutterstock_1692969967.jpg"
                    alt="Our members bring years of business experience."
                    width="800"
                    height="800"
                  />
                </div>
              </div>
              <div
                className="col-lg-7 m-b30 wow fadeInRight"
                data-wow-duration="2s"
                data-wow-delay="0.4s"
              >
                <div className="about-details w-100 ps-md-4">
                  <div className="about-details-inner">
                    <div className="section-head style-1">
                      <h6 className="sub-title text-primary m-b15">
                        With diverse backgrounds,
                      </h6>
                      <h2 className="title m-b20">
                        Our members bring years of business experience.
                      </h2>
                      <p>Our key areas of expertise include:</p>
                    </div>
                    <ul className="list-check primary m-b30">
                      <li>Advertising, Sales &amp; Marketing</li>
                      <li>Banking and Financial</li>
                      <li>Business Operations</li>
                      <li>Distribution &amp; Supply Chain</li>
                      <li>Human Resources</li>
                      <li>Insurance</li>
                      <li>Legal Representation</li>
                      <li>Legislative Guidance</li>
                      <li>Regulation and Taxation</li>
                      <li>Retail Management</li>
                      <li>Training and Education</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          id="samar_content_box_3"
          className="content-inner-2"
          style={{
            backgroundImage:
              "url(/themes/frontend/samar/images/background/bg2.png)",
            backgroundSize: "contain",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="container">
            <div className="row align-items-center">
              <div
                className="col-lg-6 wow fadeInLeft"
                data-wow-duration="2s"
                data-wow-delay="0.2s"
              >
                <div className="section-head style-1">
                  <h6 className="sub-title text-primary m-b15" />
                  <h2 className="title">
                    The Power of CHNANJ's Networking Community
                  </h2>
                  <p>
                    Sharing ideas and information is key to CHNANJ’s success.
                    Members understand that CHNANJ has the power to
                    significantly expand their business development efforts and
                    knowledge of this new and exciting industry. Members know
                    the amount they contribute correlates directly to what they
                    receive from the group. It’s this commitment to help other
                    members that makes CHNANJ the powerful networking
                    association it is. The potential returns are enormous.
                  </p>
                </div>
                <div
                  className="icon-bx-wraper style-3 left box-hover m-r50 m-b30 wow fadeInRight"
                  data-wow-duration="2s"
                  data-wow-delay="0.4s"
                >
                  <div className="icon-bx-sm radius">
                    <a aria-disabled="true" className="icon-cell">
                      <i className="flaticon-share">
                        <span className="sr-only">
                          Encourage active sharing
                        </span>
                      </i>
                    </a>
                  </div>
                  <div className="icon-content">
                    <h4 className="dlab-title m-b10">
                      Encourage active sharing
                    </h4>
                    <p>
                      Members actively share ideas and information within
                      CHNANJ.
                    </p>
                  </div>
                </div>
                <div
                  className="icon-bx-wraper style-3 left box-hover m-l50 m-b30 wow fadeInRight"
                  data-wow-duration="2s"
                  data-wow-delay="0.4s"
                >
                  <div className="icon-bx-sm radius">
                    <a aria-disabled="true" className="icon-cell">
                      <i className="flaticon-paper-plane">
                        <span className="sr-only">
                          Emphasize mutual benefit
                        </span>
                      </i>
                    </a>
                  </div>
                  <div className="icon-content">
                    <h4 className="dlab-title m-b10">
                      Emphasize mutual benefit
                    </h4>
                    <p>
                      Participation leads to significant business development
                      and expansion of industry knowledge
                    </p>
                  </div>
                </div>
                <div
                  className="icon-bx-wraper style-3 left box-hover m-r50 m-b30 wow fadeInRight"
                  data-wow-duration="2s"
                  data-wow-delay="0.4s"
                >
                  <div className="icon-bx-sm radius">
                    <a aria-disabled="true" className="icon-cell">
                      <i className="flaticon-help">
                        <span className="sr-only">Foster collaboration</span>
                      </i>
                    </a>
                  </div>
                  <div className="icon-content">
                    <h4 className="dlab-title m-b10">Foster collaboration</h4>
                    <p>
                      Commitment of members to work together strengthens
                      CHNANJ's networking power, promising enormous returns.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="cf-r-img d-lg-block d-none">
                  <img
                    src="/storage/page-images/magic-editor/1716912456.shutterstock_2194219009 (2).jpg"
                    className="move-2"
                    alt="The Power of CHNANJ's Networking Community"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
export function Membership({ data, page, query }) {
  return (
    <>
      <div className="page-content bg-white">
        <section id="image_block" className="image-block-section">
          <div className="container-fluid p-0">
            <div className="row align-items-stretch align-content-stretch g-0 ">
              <div
                className="col-md-6 image-block"
                style={{
                  background:
                    "url(/storage/page-images/magic-editor/1716905419.Members-01.jpg) center center / cover",
                  minHeight: "300px",
                }}
              />
              <div
                className="col-md-6 bg-color dark text-block"
                style={{ backgroundColor: "#000" }}
              >
                <div className="section-features">
                  <h6
                    className="sub-title m-2"
                    style={{ color: "var(--primary)" }}
                  />
                  <h2
                    className="text-light mb-3"
                    style={{ color: "var(--primary) !important" }}
                  >
                    Sharing ideas and information is key to CHNANJ's success.
                  </h2>
                  <div style={{ color: "var(--primary)" }}>
                    Members understand that CHNANJ has the power to
                    significantly expand their business development efforts and
                    knowledge of this new and exciting industry. Members know
                    the amount they contribute correlates directly to what they
                    receive from the group. It's this commitment to help other
                    members that makes CHNANJ the powerful networking
                    association it is. The potential returns are enormous.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          id="global_content_box"
          className="global-element-space"
          style={{
            backgroundImage:
              "url(/themes/frontend/samar/images/background/bg2.png)",
            backgroundSize: "contain",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="container">
            <div className="row align-items-center text-center">
              <div
                className="col-12 col-lg-5 wow fadeInUp"
                data-wow-duration="1s"
                data-wow-delay="0.2s"
              >
                <div className="global-image">
                  <img
                    src="/storage/page-images/magic-editor/1716906169.Members-02.jpg"
                    className="img-fluid w-100 move-2"
                    alt="Membership Requirements"
                  />
                </div>
              </div>
              <div
                className="col-12 col-lg-7 wow fadeInUp"
                data-wow-duration="1s"
                data-wow-delay="0.2s"
              >
                <div className="w-100 w-full ps-md-5">
                  <div className="section-head style-1 mb-0">
                    <h2 className="title mb-3" style={{ color: "!important" }}>
                      Membership Requirements
                    </h2>
                    <p className="mb-0">
                      Membership is open to candidates with a significant and
                      relevant business in the cannabis and hemp industry. We
                      are actively seeking members who can add knowledge and
                      experience to our key areas of expertise. Our founding
                      members and Board of Directors are owners, partners, and
                      key employees who have the knowledge and experience to
                      help provide mentorship to new members. Members are
                      invited to bring guests as potential candidates for
                      membership. CHNANJ is dedicated to ensuring members have
                      the best experience possible, have access to the most
                      current information in the industry and create learning
                      and networking opportunities to bring leadership and best
                      practices to all members.
                    </p>
                  </div>
                  <div
                    className="w-100 w-full mt-4 text-center wow fadeInUp"
                    data-wow-duration="1s"
                    data-wow-delay="1.25s"
                  >
                    <a
                      href="/member-guidlines"
                      target="_self"
                      className="btn btn-primary rounded-xl gradient"
                    >
                      Member Guidlines
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
export function Guidelines({ data, page, query }) {
  return (
    <>
      <div className="page-content bg-white">
        <PageBanner
          tag="section"
          title="Cannabis & Hemp Networking Association NJ Membership Guidelines"
          style={{
            backgroundImage:
              "url(/themes/frontend/samar/images/banner/bnr2.jpg)",
          }}
        />
        <section
          id="samar_icon_box_1"
          className="support-block content-inner-2"
        >
          <div className="container">
            <div className="section-head style-1 text-center">
              <h2 className="title">To become a member:</h2>
            </div>
            <div
              className="row about-wraper-3 icon-bx-3 wow fadeIn"
              data-wow-duration="2s"
              data-wow-delay="0.2s"
            >
              <div className="col-md-4">
                <div className="icon-bx-wraper style-6 text-center m-b30 icon-up position-relative">
                  <div className="icon-bx-lg radius bg-white">
                    <div className="icon-cell text-primary">
                      <i className="ti-check" data-name={""} />
                    </div>
                  </div>
                  <div className="icon-content">
                    <p>
                      Submit a completed membership application outlining your
                      business
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="icon-bx-wraper style-6 text-center m-b30 icon-up position-relative">
                  <div className="icon-bx-lg radius bg-white">
                    <div className="icon-cell text-primary">
                      <i className="ti-user" data-name={""} />
                    </div>
                  </div>
                  <div className="icon-content">
                    <p>
                      Meet with at least two board members (in person or by
                      phone)
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="icon-bx-wraper style-6 text-center m-b30 icon-up position-relative">
                  <div className="icon-bx-lg radius bg-white">
                    <div className="icon-cell text-primary">
                      <i className="ti-bolt" data-name={""} />
                    </div>
                  </div>
                  <div className="icon-content">
                    <p>Achieve a majority vote by the Board of Directors</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="image_block" className="image-block-section">
          <div className="container-fluid p-0">
            <div className="row align-items-stretch align-content-stretch g-0 ">
              <div
                className="col-md-6 image-block"
                style={{
                  background:
                    "url(/storage/page-images/magic-editor/1716905419.Members-01.jpg) center center / cover",
                  minHeight: "300px",
                }}
              />
              <div
                className="col-md-6 bg-color dark text-block"
                style={{ backgroundColor: "#000" }}
              >
                <div className="section-features">
                  <h6
                    className="sub-title m-2"
                    style={{ color: "var(--primary)" }}
                  />
                  <h2
                    className="text-light mb-3"
                    style={{ color: "var(--primary) !important" }}
                  >
                    Criteria for all members:
                  </h2>
                  <div style={{ color: "var(--primary)" }}>
                    Criteria for all members:
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          id="parallax_section"
          className="jarallax-section bg-overlay-black-70 jarallax"
          data-speed="0.6"
          data-img-src="/storage/page-images/magic-editor/1716915561.chnanj_cover.jpg"
        >
          <div className="container">
            <div className="row section-center">
              <div className="col-lg-8">
                <div className="section-title">
                  <h2 className="text-light2 title-effect mb-3">
                    The Membership Committee will closely monitor these
                    criteria.
                  </h2>
                  <p className="text-light2">
                    The CANNABIS AND HEMP NETWORK ASSOCIATION NJ operates as a
                    CLOSED NETWORK. Attendance and history with the group will
                    determine those who can become or remain members. When a
                    member leaves, that industry spot will become open to
                    previous and new guests. The group will vote in a new member
                    for that industry spot, with ultimate approval by the Board
                    of Directors.
                  </p>
                  <div className="w-100 mt-4 ">
                    <a
                      href="/become-a-member"
                      target="_self"
                      className="btn btn-primary rounded-xl gradient btn-icon me-2 mb-2 mb-md-0"
                    >
                      <span className="me-2">Become A Member</span>{" "}
                      <i className="fas fa-arrow-right" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="row counter-section mt-5 section-center">
              <div className="col-lg-3 col-md-6 col-sm-6 sm-mb-30">
                <div className="section-counter">
                  <div className="section-counter-icon">
                    <span />
                  </div>
                  <div className="counter-1" />
                  <label />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
export function ResourcePage({ data, page, query }) {
  return (
    <>
      <div className="page-content bg-white">
        <PageBanner
          tag="section"
          title="Resources"
          style={{
            backgroundImage:
              "url(/storage/page-images/magic-editor/1716914544.shutterstock_2192529725.jpg)",
          }}
        />
        <section
          id="samar_services_listing_1"
          className="content-inner-3"
          style={{
            backgroundImage:
              "url(/themes/frontend/samar/images/background/bg2.png)",
            backgroundSize: "cover",
            backgroundPosition: "top center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="container">
            <div className="section-head style-1 text-center">
              <h6 className="sub-title text-primary m-b10" />
              <h2 className="title text-secondary">CHNANJ Resources</h2>
              <p />
            </div>
            <div className="row services-lists nav-tabs_3">
              <Resources items={data.resources[0]} />
            </div>
          </div>
        </section>
        <section
          id="samar_services_listing_1-2"
          className="content-inner-3"
          style={{
            backgroundImage:
              "url(/themes/frontend/samar/images/background/bg2.png)",
            backgroundSize: "cover",
            backgroundPosition: "top center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="container">
            <div className="section-head style-1 text-center">
              <h6 className="sub-title text-primary m-b10" />
              <h2 className="title text-secondary">pdf's</h2>
              <p />
            </div>
            <div className="row services-lists nav-tabs_2">
              <Resources items={data.resources[1]} />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
export function Members({ data, page, query }) {
  return (
    <>
      <div className="page-content bg-white">
        <PageBanner
          tag="section"
          title="Member Directory"
          style={{
            backgroundImage:
              "url(/storage/page-images/magic-editor/1715808097.Member-Directory.jpg)",
          }}
        />
        <section id="member_list" className="team-section">
          <div className="container">
            <div className="section-head style-1 text-center">
              <h6 className="sub-title text-primary m-2" />
              <h2 className="title">Member Directory</h2>
              <p />
            </div>
            <div className="team-listing w-100">
              <div className="row">
                <Directory entries={data.directory} />
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
export function Photos({ data, page, query }) {
  return (
    <>
      <div className="page-content bg-white">
        <PageBanner
          tag="section"
          title="Gallery"
          style={{
            backgroundImage:
              "url(/storage/page-images/magic-editor/1715789143.Gallery-Banner.jpg)",
          }}
        />
        <Gallery albums={data.albums} events={data.events} />
      </div>
    </>
  );
}
export function Contact({ data, page, query }) {
  return (
    <>
      <div className="page-content bg-white">
        <PageBanner
          tag="section"
          title="Contact Us"
          style={{
            backgroundImage:
              "url(/themes/frontend/samar/images/banner/bnr2.jpg)",
          }}
        />
        <section
          id="samar_contact_us_form_2"
          className="content-inner-2"
          style={{
            backgroundImage:
              "url(/themes/frontend/samar/images/background/bg2.png)",
            backgroundRepeat: "no-repeat",
            backgroundSize: "100%",
          }}
        >
          <div className="container">
            <div className="row justify-content-center align-items-start">
              <div
                className="col-12 col-lg-7 col-md-7 m-b60 wow fadeIn"
                data-wow-duration="2s"
                data-wow-delay="0.2s"
              >
                <div className="section-head style-1 text-start">
                  <h6 className="sub-title text-primary m-b15" />
                  <h1 className="contact-title">For more information</h1>
                  <p />
                  <p>
                    <span className="text-danger">*</span>{" "}
                    <small className="dark-50" style={{ opacity: "0.5" }}>
                      indicates required fields.
                    </small>
                  </p>
                </div>
                <div className="row">
                  <FormPanel mode="Contact" className="">
                    <div className="row form-set">
                      <div className="col-xl-12 mb-3 mb-md-4 form-group">
                        <label htmlFor="name" className="control-name mb-1">
                          Name <span className="text-danger">*</span>
                        </label>
                        <input
                          name="name"
                          id="name"
                          required={true}
                          type="text"
                          className="form-control"
                          placeholder="Name"
                        />
                      </div>
                      <div className="col-xl-6 mb-3 mb-md-4 form-group">
                        <label htmlFor="email" className="control-name mb-1">
                          Email Address <span className="text-danger">*</span>
                        </label>
                        <input
                          name="email"
                          id="email"
                          required={true}
                          type="email"
                          className="form-control"
                          placeholder="Email Address"
                        />
                      </div>
                      <div className="col-xl-6 mb-3 mb-md-4 form-group">
                        <label htmlFor="phone" className="control-name mb-1">
                          Phone No. (Optional)
                        </label>
                        <input
                          name="phone"
                          id="phone"
                          type="text"
                          className="form-control"
                          placeholder="Phone No."
                        />
                      </div>
                      <div className="col-xl-12 mb-3 mb-md-4 form-group">
                        <label htmlFor="message" className="control-name mb-1">
                          Message <span className="text-danger">*</span>
                        </label>
                        <textarea
                          rows="4"
                          name="message"
                          id="message"
                          required={true}
                          className="form-control"
                          placeholder="Message"
                        />
                      </div>
                      <div className="w-full max-w-[300px] mx-0 mt-2 text-left text-start donation-form-captcha">
                        <div className="col-12" />
                      </div>
                      <div className="col-md-12 col-sm-12 text-start">
                        <button
                          name="submit"
                          type="submit"
                          value="Submit"
                          className="btn btn-primary gradient border-0 rounded-xl btn-block"
                        >
                          Send Message
                        </button>
                      </div>
                    </div>
                  </FormPanel>
                </div>
              </div>
              <div
                className="col-12 col-lg-5 col-md-5 m-b60 wow fadeIn"
                data-wow-duration="2s"
                data-wow-delay="0.2s"
              >
                <div className="w-100 ps-md-5 pt-md-5 contact-info-sticky">
                  <div className="w-100 flex-column">
                    <div className="w-100 w-full">
                      <div className="icon-bx-wraper style-9 center">
                        <div className="icon-bx-sm radius gradient">
                          <a
                            aria-disabled="true"
                            className="icon-cell text-white"
                          >
                            <i className="las la-envelope-open" />
                          </a>
                        </div>
                        <div className="icon-content">
                          <h4 className="dlab-title" />
                          <p>
                            <a href="mailto:administrator@chnanj.com">
                              administrator@chnanj.com
                            </a>
                          </p>
                          <p>
                            <a href="mailto:" />
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
export function SignIn({ data, page, query }) {
  return (
    <>
      <div className="page-content bg-white">
        <div className="login-area pt-115 rpt-95 pb-120 rpb-100">
          <div className="container">
            <div className="box-card p-0 w-full d-flex align-items-stretch justify-content-center overflow-hidden o-hidden sm:flex-column">
              <div className="w-full flex-1 min-width-[0px] max-width-[50%] box-card-1">
                <div className="w-full flex-1 box-card-form">
                  <h2
                    className="page-title p-0 mb-4"
                    style={{ backgroundColor: "transparent" }}
                  >
                    Member Login
                  </h2>
                  <FormPanel mode="SignIn" className="login_form">
                    <div />
                    <div className="form-group">
                      <label htmlFor="login_form_username">
                        Username <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Enter Your Username / email"
                        name="username"
                        id="login_form_username"
                        className="form-control"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="login_form_password">
                        Password <span className="text-danger">*</span>
                      </label>
                      <input
                        type="password"
                        name="password"
                        id="login_form_password"
                        className="form-control"
                        placeholder="Enter Password"
                      />
                    </div>
                    <div className="form-group mb-0">
                      <button
                        className="btn btn-secondary btnhover1"
                        type="submit"
                        data-loading-text="Please wait..."
                      >
                        Login
                      </button>
                    </div>
                    <div className="form-group mt-3 d-flex justify-content-between mb-0">
                      <p>
                        <a href="/customer/forget-password">
                          Lost your password?
                        </a>
                      </p>
                    </div>
                  </FormPanel>
                </div>
              </div>
              <div
                className="w-full flex-1 min-width-[0px] max-width-[50%] box-card-image"
                style={{
                  backgroundImage:
                    "url(/event_assets/front/images/bg/Members-Login-Bg.jpg)",
                  backgroundRepeat: "no-repeat",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export function Forgot({ data, page, query }) {
  return (
    <>
      <div className="page-content bg-white">
        <div className="login-area pt-115 rpt-95 pb-120 rpb-100">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-8">
                <h2
                  className="page-title p-0 mb-4"
                  style={{ backgroundColor: "transparent" }}
                >
                  {" "}
                  Forget Password{" "}
                </h2>
                <div className="box-card">
                  <div />
                  <FormPanel mode="Forgot" className="login-form">
                    <div className="form-group">
                      <label htmlFor="login_form_email">Email Address </label>
                      <input
                        type="email"
                        name="email"
                        id="login_form_email"
                        className="form-control"
                        placeholder="Enter Your Email"
                        required={true}
                      />
                    </div>
                    <div className="form-group mb-0">
                      <button
                        className="btn btn-secondary btnhover1"
                        type="submit"
                        data-loading-text="Please wait..."
                      >
                        Proceed
                      </button>
                    </div>
                  </FormPanel>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export function Blog({ data, page, query }) {
  return (
    <>
      <div className="page-content bg-white">
        <PageBanner
          tag="div"
          title="Blog"
          style={{
            backgroundImage:
              "url(/themes/frontend/samar/images/banner/bnr2.jpg)",
          }}
        />
        <div className="content-inner bg-img-fix blog-page">
          <div className="container">
            <div className="row">
              <div className="col-xl-8 col-lg-8 m-b50">
                <div className="row loadmore-content">
                  <Listing items={data.listings} page={page} />
                </div>
              </div>
              <div className="col-xl-4 col-lg-4 m-b30">
                <Sidebar items={data.latest} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export function Search({ data, page, query }) {
  return (
    <>
      <div className="page-content bg-white">
        <div
          className="dlab-bnr-inr overlay-gradient-dark text-center"
          style={{
            backgroundImage:
              "url(/themes/frontend/samar/images/banner/bnr2.jpg)",
          }}
        >
          <div className="container">
            <div className="dlab-bnr-inr-entry">
              <h1>Search Results for : {query}</h1>
            </div>
          </div>
        </div>
        <div className="section-full bg-white content-inner">
          <div className="container">
            <div className="row">
              <div className="col-xl-8 col-lg-8 m-b50">
                <SearchResults items={data.results} query={query} />
              </div>
              <div className="col-xl-4 col-lg-4 m-b30">
                <Sidebar items={data.latest} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export function Post({ data, page, query }) {
  return (
    <>
      <div className="page-content bg-white">
        <PageBanner
          tag="div"
          title="Blog"
          style={{
            backgroundImage:
              "url(/themes/frontend/samar/images/banner/bnr2.jpg)",
          }}
        />
        <div className="section-full content-inner bg-white">
          <div className="container">
            <div className="row ">
              <div className="col-xl-8 col-lg-8 m-b50">
                <Article post={data} />
              </div>
              <div className="col-xl-4 col-lg-4 m-b30">
                <Sidebar items={data.latest} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export function Member({ data, page, query }) {
  return (
    <>
      <div className="page-content bg-white">
        <div className="dz-bnr-inr dz-bnr-inr-sm overlay-black-middle text-center page-header parallaxie overlay-gradient-dark">
          <div className="container">
            <div className="dz-bnr-inr-entry page-header-box">
              <h1>{data.name}</h1>
              <nav className="wow fadeInUp">
                <ul className="breadcrumb">
                  <li className="breadcrumb-item">
                    <a href="/">Home</a>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">
                    {data.name}
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
        <div className="content-inner single-post">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-12 col-md-9 single-details-page">
                <Profile member={data} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
function PageBanner({ tag: Tag, title, style }) {
  return (
    <Tag
      className="dlab-bnr-inr overlay-gradient-dark text-center"
      style={style}
    >
      <div className="container">
        <div className="dlab-bnr-inr-entry">
          <h1>{title}</h1>
        </div>
      </div>
    </Tag>
  );
}
