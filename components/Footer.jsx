import { Wordmark } from "./Wordmark";
import { RecentPosts } from "./Content";
import { recentPosts } from "../lib/content";
export async function Footer() {
  return (
    <>
      <footer
        className="site-footer style-2"
        id="footer"
        style={{
          backgroundImage:
            "url(/themes/frontend/samar/images/background/bg4.png)",
        }}
      >
        <div className="footer-top">
          <div className="container">
            <div className="row">
              <div
                className="col-lg-3 col-md-12 wow fadeIn"
                data-wow-duration="2s"
                data-wow-delay="0.2s"
              >
                <div className="widget widget_about">
                  <div className="footer-logo logo-white">
                    <a href="/">
                      <Wordmark inverse />
                    </a>
                  </div>
                  <p>Cannabis &amp; Hemp Networking Association New Jersey</p>
                  <div className="dlab-social-icon">
                    <ul>
                      <li>
                        <a
                          target="_blank"
                          className="fab fa-facebook-f"
                          href="http://www.facebook.com"
                        />
                      </li>{" "}
                      <li>
                        <a
                          target="_blank"
                          className="fab fa-twitter"
                          href="http://www.twitter.com"
                        />
                      </li>{" "}
                      <li>
                        <a
                          target="_blank"
                          className="fab fa-linkedin-in"
                          href="https://www.linkedin.com/company/chnanj/"
                        />
                      </li>{" "}
                      <li>
                        <a
                          target="_blank"
                          className="fab fa-instagram"
                          href="https://www.instagram.com/"
                        />
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div
                className="col-xl-2 col-lg-2 col-sm-6 wow fadeIn"
                data-wow-duration="2s"
                data-wow-delay="0.4s"
              >
                <div className="widget widget_services">
                  <h5 className="footer-title">Our links</h5>
                  <ul className=" ">
                    <li className=" ">
                      <a href="/" title="Home">
                        <span>Home</span>
                      </a>
                    </li>
                    <li className=" ">
                      <a href="/about-us" title="About Us">
                        <span>About Us</span>
                      </a>
                    </li>
                    <li className=" ">
                      <a href="/contact-us" title="Contact Us">
                        <span>Contact Us</span>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div
                className="col-lg-4 col-md-6 col-sm-12 wow fadeIn"
                data-wow-duration="2s"
                data-wow-delay="0.6s"
              >
                <RecentPosts items={await recentPosts()} />
              </div>
              <div
                className="col-xl-3 col-lg-4 col-sm-6 wow fadeIn"
                data-wow-duration="2s"
                data-wow-delay="0.8s"
              >
                <div className="widget widget_about">
                  <h5 className="footer-title">Contact Us</h5>
                  <div className="widget widget_getintuch">
                    <ul>
                      <li>
                        <i className="fa fa-envelope gradient" />
                        <span>
                          <a
                            className="text-white"
                            href="mailto:administrator@chnanj.com"
                          >
                            administrator@chnanj.com
                          </a>
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container">
            <div className="w-100 text-center">
              <span className="copyright-text d-flex align-items-center justify-content-center">
                Crafted with by Missio{" "}
                <a
                  className="ms-1"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "auto",
                    maxHeight: "18px",
                  }}
                  href="https://www.missio.io/"
                  target="_blank"
                >
                  <img
                    src="/images/missio_p.svg"
                    alt="Missio"
                    width="18"
                    height="18"
                    style={{
                      width: "auto",
                      minWidth: "18px",
                      maxHeight: "18px",
                    }}
                  />
                </a>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
