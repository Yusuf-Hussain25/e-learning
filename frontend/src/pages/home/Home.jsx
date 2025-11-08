import React from "react";
import { useNavigate } from "react-router-dom";
import "./home.css";
import Testimonials from "../../components/testimonials/Testimonials";

const Home = () => {
  const navigate = useNavigate();

  const goTo = (path) => () => navigate(path);

  return (
    <div className="home">
      <section className="hero glass-panel">
        <div className="hero-content">
          <span className="pill hero-pill">Future-Proof Your Skills</span>
          <h1>Learn without limits, build what matters.</h1>
          <p>
            Design your developer journey with immersive lessons, real projects,
            and mentors who have been where you want to go. CodeMentor blends
            guidance and community for a transformational learning experience.
          </p>
          <div className="hero-actions">
            <button onClick={goTo("/courses")} className="common-btn">
              Explore Courses
            </button>
            <button onClick={goTo("/about")} className="common-btn secondary">
              View Curriculum
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat-card surface">
              <span className="stat-value">50k+</span>
              <span className="stat-label">Ambitious learners</span>
            </div>
            <div className="stat-card surface">
              <span className="stat-value">92%</span>
              <span className="stat-label">Career outcomes</span>
            </div>
            <div className="stat-card surface">
              <span className="stat-value">120+</span>
              <span className="stat-label">Guided projects</span>
            </div>
          </div>
        </div>
        <div className="hero-media">
          <div className="media-card primary surface">
            <h3>Live mentor labs</h3>
            <p>
              Weekly deep dives with senior engineers to unpack real-world
              systems.
            </p>
          </div>
          <div className="media-card secondary surface">
            <h3>Adaptive tracks</h3>
            <p>Personalised paths that evolve with your goals and pace.</p>
          </div>
          <div className="media-card accent surface">
            <h3>Community sprints</h3>
            <p>
              Pair builds, code reviews, and accountability squads to keep you
              shipping.
            </p>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="section-header">
          <span className="tag">Why learners stay</span>
          <h2>Everything you need to become a standout developer.</h2>
          <p>
            We combine content, coaching, and community into a single platform
            that keeps you motivated and building.
          </p>
        </div>
        <div className="feature-grid">
          <article className="feature-card surface">
            <div className="feature-icon">👩‍💻</div>
            <h3>Immersive learning journeys</h3>
            <p>
              Master fundamentals through hands-on modules that blend video,
              labs, and real product briefs.
            </p>
          </article>
          <article className="feature-card surface">
            <div className="feature-icon">🧠</div>
            <h3>Mentors on demand</h3>
            <p>
              Access industry mentors for feedback sessions, portfolio reviews,
              and roadmap planning.
            </p>
          </article>
          <article className="feature-card surface">
            <div className="feature-icon">🚀</div>
            <h3>Career acceleration</h3>
            <p>
              Unlock career frameworks, hiring events, and referrals to land
              roles you’re proud of.
            </p>
          </article>
        </div>
      </section>

      <section className="testimonials-wrap surface">
        <Testimonials />
      </section>
    </div>
  );
};

export default Home;
