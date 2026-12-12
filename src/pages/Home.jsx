
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./../styles/Home.css";

const Home = () => {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-7">

              <span className="hero-label">
                <i className="bi bi-stars me-2"></i>
                Online Learning & Assessment
              </span>

              <h1 className="hero-title">
                Learn. Practice.
                <span> Test Your Skills.</span>
              </h1>

              <p className="hero-description">
                Welcome to Lavanya's Assessment Portal.
                Attend online examinations, submit your answers,
                and track your learning progress through
                structured assessments.
              </p>

              <div className="hero-buttons">

                <Link
                  to="/student/login"
                  className="btn btn-primary hero-primary-btn"
                >
                  Start Your Test
                  <i className="bi bi-arrow-right ms-2"></i>
                </Link>

                <Link
                  to="/teacher/login"
                  className="btn btn-outline-primary hero-secondary-btn"
                >
                  Teacher Login
                </Link>

              </div>

              <div className="hero-trust">
                <i className="bi bi-check-circle-fill"></i>
                Structured assessments
                <i className="bi bi-check-circle-fill ms-3"></i>
                Teacher evaluation
              </div>

            </div>

            <div className="col-lg-5 mt-5 mt-lg-0">

              <div className="hero-card">

                <div className="hero-card-header">
                  <div>
                    <span className="card-small-label">
                      CURRENT ASSESSMENT
                    </span>
                    <h4>HTML Fundamentals</h4>
                  </div>

                  <div className="html-icon">
                    <i className="bi bi-filetype-html"></i>
                  </div>
                </div>

                <div className="assessment-info">

                  <div className="info-item">
                    <i className="bi bi-question-circle"></i>
                    <span>20 Questions</span>
                  </div>

                  <div className="info-item">
                    <i className="bi bi-clock"></i>
                    <span>30 Minutes</span>
                  </div>

                  <div className="info-item">
                    <i className="bi bi-award"></i>
                    <span>20 Total Marks</span>
                  </div>

                </div>

                <hr />

                <div className="card-progress">
                  <div className="d-flex justify-content-between">
                    <span>Assessment Topics</span>
                    <strong>4 Topics</strong>
                  </div>

                  <div className="topic-tags">
                    <span>HTML Basics</span>
                    <span>Text Elements</span>
                    <span>Links</span>
                    <span>Images</span>
                  </div>
                </div>

                <Link
                  to="/student/login"
                  className="btn btn-primary w-100 mt-3"
                >
                  Attend Assessment
                  <i className="bi bi-arrow-up-right ms-2"></i>
                </Link>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="features-section" id="about">
        <div className="container">

          <div className="section-heading text-center">
            <span>OUR PLATFORM</span>
            <h2>A Simple Way to Assess Your Skills</h2>
            <p>
              A structured examination platform for
              students and teachers.
            </p>
          </div>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="feature-card">
                <i className="bi bi-journal-text"></i>
                <h5>Online Examinations</h5>
                <p>
                  Attend structured tests and submit
                  your answers online.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="feature-card">
                <i className="bi bi-person-check"></i>
                <h5>Teacher Evaluation</h5>
                <p>
                  Every answer is reviewed and evaluated
                  by the teacher.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="feature-card">
                <i className="bi bi-award"></i>
                <h5>Results & Feedback</h5>
                <p>
                  Receive your marks, feedback and
                  final examination result.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="assessment-footer">
        <div className="container text-center">
          <h5>Lavanya's Assessment Portal</h5>
          <p>
            Empowering students through learning
            and assessment.
          </p>
          <span>
            © {new Date().getFullYear()} Lavanya.
            All Rights Reserved.
          </span>
        </div>
      </footer>

    </>
  );
};

export default Home;
