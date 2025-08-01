import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import { useEffect } from "react";
import "./BlogDetails.scss";
import "./Blog.scss";
import "./Comment.scss";
import "../Contact/Contact.scss";
import Carousel from "../Slider/Carousel";

const BlogDetails = () => {
  const blogDetails = {
    heroBg: "/images/hero-bg17.jpg",
    useFor: "image-slider",
    sliderSetting: {
      infinite: true,
      speed: 500,
      slidesToShow: 1,
      slidesToScroll: 1,
      dots: true,
      arrows: false,
    },
    sliderImages: [
      {
        imgLink: "/images/hero-bg3.jpg",
      },
      {
        imgLink: "/images/hero-bg4.jpg",
      },
    ],
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="st-content">
      <div
        className="st-page-heading st-bg"
        style={{ backgroundImage: `url(${blogDetails.heroBg})` }}
      >
        <div className="container">
          <div className="st-page-heading-in text-center">
            <h1 className="st-page-heading-title">
              Exploring Astro -The Future of Fast, Morden Web Development.
            </h1>
            <div className="st-post-label">
              <span>
                By <Link to="">Pratiksha Sable</Link>
              </span>
              <span>June 02, 2025</span>
            </div>
          </div>
        </div>
      </div>
      {/* .st-page-heading */}
      <div className="st-height-b100 st-height-lg-b80" />
      <div className="container">
        <div className="row">
          <div className="col-lg-10 offset-md-1">
            <div className="st-post-details st-style1">
              <p>
                I recently built a project using the Astro framework — and I’m
                genuinely impressed!
              </p>
              <p>
                Astro is a static site generator that ships zero JavaScript by
                default. It’s fast, minimal, and flexible — perfect for blogs,
                portfolios, and landing pages.
              </p>

              <img className="st-zoom-in" src="/images/blog1.png" alt="blog1" />
              <h2>Why I loved working with Astro:</h2>
              <div className="st-post-info">
                <div className="st-post-text">
                  <ul>
                    <li>
                      Astro is a static site generator that ships zero
                      JavaScript by default.
                    </li>
                    <li>
                      It’s fast, minimal, and flexible — perfect for blogs,
                      portfolios, and landing pages.
                    </li>
                    <li>Powered by Vite (super-fast builds)</li>
                    <li>
                      Use your favorite frameworks together (React, Vue, Svelte,
                      etc.)
                    </li>
                    <li>Built-in support for Markdown/MDX</li>
                    <li> Perfect for SEO and performance-focused sites</li>
                    <li>Easy deployment with platforms like Netlify</li>
                  </ul>

                  <p>
                    I recently built a project using the Astro framework — and I’m
                    genuinely impressed!
                  </p>
                 
                  {/* For Youtube */}
                  <div className="embed-responsive embed-responsive-16by9">
                    <iframe
                      className="embed-responsive-item"
                      width={"100%"}
                      height={459}
                      src="https://www.youtube.com/embed/sn4cDCq52h8"
                      allowFullScreen=""
                    ></iframe>
                  </div>
                  {/* For Vimeo */}
                  {/* <div className="embed-responsive embed-responsive-16by9">
              <iframe className="embed-responsive-item" width="816" height="459" src="https://player.vimeo.com/video/172077385?title=0&st-byline=0&portrait=0&color=EE5A3F&autoplay=0&loop=0&wmode=transparent" allowfullscreen></iframe>
          </div> */}
           <h2>I combined Astro with:
</h2>
<ul>
                    <li>
                      <strong>Tailwind CSS</strong> for styling (super easy to set up)
                    </li> 
                    <li>
                      <strong>MDX</strong> for writing content (Markdown with React components)
                    </li>     
                    <li>
                      <strong>React</strong> for interactive components (like comments)
                    </li> 
                    <li>
                      <strong>Netlify</strong> for deployment (super easy to set up)
                    </li>
                    <li>
                      <strong>Vercel</strong> for deployment (super easy to set up)
                    </li>
</ul>
                  <p>
                    Astro’s flexibility allowed me to use the best tools for each
                    part of the project. I could write content in Markdown, use
                    React components, and deploy the site with Netlify.
                  </p>
                  <blockquote>
                    If you're a web developer looking for speed, simplicity, and flexibility — I highly recommend giving Astro a try.
                    Let’s build better, faster websites.
                    <small>
                      by: <span>Pratiksha Sable</span>
                    </small>
                  </blockquote>
                  
                 
                  <p>
                    Overall, I’m really impressed with Astro. It’s a powerful
                    framework that makes building fast, modern websites a breeze.
                  </p>
                  <Carousel data={blogDetails} />
                  {/* .st-slider */}
                  <div className="st-height-b20 st-height-lg-b20" />
                  <p>
                    If you're a web developer looking for speed, simplicity, and flexibility — I highly recommend giving Astro a try.
                  </p>
                </div>
                <div className="st-height-b35 st-height-lg-b35" />
                <div className="st-post-meta">
                  <div className="st-post-tages">
                    <h4 className="st-post-tage-title">Tags:</h4>
                    <ul className="st-post-tage-list st-mp0">
                      <li>
                        <Link to="#">App</Link>
                      </li>
                      <li>
                        <Link to="#">React</Link>
                      </li>
                      <li>
                        <Link to="#">web</Link>
                      </li>
                      <li>
                        <Link to="#">Astro Js</Link>
                      </li>
                      <li>
                        <Link to="#">Web Development</Link>
                      </li>
                      <li>
                        <Link to="#">development</Link>
                      </li>
                    </ul>
                  </div>
                  <div className="st-post-share">
                    <h4 className="st-post-share-title">Share:</h4>
                    <div className="st-post-share-btn-list">
                      <Link to="#">
                        <Icon icon="fa6-brands:facebook-f" />
                      </Link>
                      <Link to="#">
                        <Icon icon="fa6-brands:twitter" />
                      </Link>
                      <Link to="#">
                        <Icon icon="fa6-brands:behance" />
                      </Link>
                      <Link to="#">
                        <Icon icon="fa6-brands:instagram" />
                      </Link>
                      <Link to="#">
                        <Icon icon="fa6-brands:pinterest-p" />
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="st-height-b60 st-height-lg-b60" />
              </div>
              <div className="st-post-btn-gropu">
                <Link
                  to="#"
                  className="st-btn st-style2 st-color1 st-size-medium"
                >
                  Previous Post
                </Link>
                <Link
                  to="#"
                  className="st-btn st-style2 st-color1 st-size-medium"
                >
                  Next Post
                </Link>
              </div>
            </div>
            <div className="st-height-b60 st-height-lg-b60" />
            <div className="comments-area">
              <div className="comment-list-outer">
                <h2 className="comments-title">Comments(3)</h2>
                <ol className="comment-list">
                  <li className="comment">
                    <div className="comment-body">
                      <div className="comment-meta">
                        <div className="comment-author">
                          <img
                            src="/images/comment1.jpg"
                            alt="comment1"
                            className="avatar"
                          />
                          <Link to="" className="nm">
                            Smith Jhon
                          </Link>
                        </div>
                        {/* .comment-author */}
                        <div className="comment-metadata">
                          <Link to="">
                            <span>15 Jan, 2020</span>
                          </Link>
                        </div>
                        {/* .comment-metadata */}
                      </div>
                      {/* .comment-meta */}
                      <div className="comment-content">
                        <p>
                          Lorem ipsum dolor sit amet, consectetuer adipiscing
                          elit.
                        </p>
                      </div>
                      <div className="reply">
                        <Link to="" className="comment-reply-link">
                          Reply
                        </Link>
                      </div>
                    </div>
                    <ol className="children">
                      <li className="comment">
                        <div className="comment-body">
                          <div className="comment-meta">
                            <div className="comment-author">
                              <img
                                src="/images/comment2.jpg"
                                alt="comment1"
                                className="avatar"
                              />
                              <span className="nm">
                                <Link to="">Robat Newman</Link>
                              </span>
                            </div>
                            {/* .comment-author */}
                            <div className="comment-metadata">
                              <Link to="">
                                <span>15 Jan, 2020</span>
                              </Link>
                            </div>
                            {/* .comment-metadata */}
                          </div>
                          {/* .comment-meta */}
                          <div className="comment-content">
                            <p>
                              Consectetuer adipiscing elit. Lorem ipsum dolor
                              sit amet, consectetuer.
                            </p>
                          </div>
                          <div className="reply">
                            <Link to="" className="comment-reply-link">
                              Reply
                            </Link>
                          </div>
                        </div>
                      </li>
                    </ol>
                    {/* .children */}
                  </li>
                  <li className="comment">
                    <div className="comment-body">
                      <div className="comment-meta">
                        <div className="comment-author">
                          <img
                            src="/images/comment1.jpg"
                            alt="comment1"
                            className="avatar"
                          />
                          <span className="nm">
                            <Link to="">Hannibal Lecter</Link>
                          </span>
                        </div>
                        {/* .comment-author */}
                        <div className="comment-metadata">
                          <Link to="">
                            <span>26 Jan, 2016</span>
                          </Link>
                        </div>
                        {/* .comment-metadata */}
                      </div>
                      {/* .comment-meta */}
                      <div className="comment-content">
                        <p>
                          Lorem ipsum dolor sit amet. Lorem ipsum adipiscing
                          elit.
                        </p>
                      </div>
                      <div className="reply">
                        <Link to="" className="comment-reply-link">
                          Reply
                        </Link>
                      </div>
                    </div>
                  </li>
                </ol>
                {/* .comment-list */}
              </div>
              {/* .comment-list-outer */}
              <div className="comment-respond">
                <h2 className="comment-reply-title">Add your comment</h2>
                <form method="post" className="comment-form">
                  <p className="comment-form-author">
                    <input
                      name="author"
                      type="text"
                      placeholder="Name*"
                      required=""
                    />
                  </p>
                  <p className="comment-form-email">
                    <input
                      name="email"
                      type="email"
                      placeholder="E-mail*"
                      required=""
                    />
                  </p>
                  <p className="comment-form-url">
                    <input
                      id="url"
                      name="url"
                      type="url"
                      placeholder="Website"
                    />
                  </p>
                  <p className="comment-form-comment">
                    <textarea
                      name="comment"
                      cols={40}
                      rows={5}
                      placeholder="Write here...*"
                      required=""
                      defaultValue={""}
                    />
                  </p>
                  <p className="form-submit">
                    <button
                      type="submit"
                      className="st-btn st-style1 st-color1 st-size-medium"
                    >
                      Post Comment
                    </button>
                  </p>
                </form>
              </div>
              {/* .comment-respond */}
            </div>
          </div>
        </div>
      </div>
      <div className="st-height-b100 st-height-lg-b80" />
    </section>
  );
};

export default BlogDetails;
