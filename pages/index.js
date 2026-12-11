import Layout from '../components/layout';

function ExternalLink({ href, label }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor"
        strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 12 12 4M5 4h7v7" />
      </svg>
      <style jsx>{`
        a {
          display: inline-grid;
          place-items: center;
          width: 24px;
          height: 24px;
          vertical-align: middle;
          border-radius: 4px;
          color: #666;
        }

        a:hover, a:focus-visible {
          color: #1a1a1a;
          background: #f0f0f0;
        }

        a:focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 2px;
        }
      `}</style>
    </a>
  );
}

export default function Index() {
  return (
    <Layout>
      <div className="container">
        <div className="content-wrapper">
          <div className="profile-section">
            <div className="profile-photo">
              <img src="/profile.jpg" alt="Amir Amangeldi" />
            </div>
          </div>
          <div className="text-section">
            <h1>Amir Amangeldi</h1>
            <p className="bio">
              Hi! My name is Amir, and I am an experienced software engineer who works on meaningful applications of AI (not slop!).
            </p>
            <div className="bio">
              <p>I am a graduate of the joint MBA + MS Engineering degree at Harvard, where I had the privilege of working with brilliant people on exciting projects such as:</p>
              <ul className="work">
                <li>
                  Noodles, a visualization engine to help vibe coders understand AI-generated code. <ExternalLink href="https://github.com/unslop-xyz/noodles" label="View the Unslop visualization engine on GitHub" />
                </li>
                <li>
                  Memradio, a hardware radio with a mobile app for sharing pictures and voice messages with older loved ones. <ExternalLink href="https://www.hbs.edu/mba/blog/msmba-tvi" label="Read about Memradio on the Harvard Business School blog" />
                </li>
                <li>
                  Easy Data Deletion, an open-source tool that automates deletion requests to data brokers. <ExternalLink href="https://github.com/aamangeldi/easy-data-deletion" label="View Easy Data Deletion on GitHub" />
                </li>
              </ul>
            </div>
            <div className="bio">
              <p>While at Harvard, I also had a chance to do some AI research:</p>
              <ul className="work">
                <li>
                  Investigating how LLMs make ethical and cooperative decisions as individuals and in groups.{' '}
                  <ExternalLink href="https://boazbk.github.io/mltheoryseminar/student_projects/final_papers_and_posters/papers/moral-choice-and-collective-reasoning-cs2881_-_Amir_Amangeldi.pdf" label="Read the moral choice and collective reasoning paper (PDF)" />
                </li>
                <li>
                  Reproducing scalable data extraction from retrieval-augmented generation systems.{' '}
                  <ExternalLink href="https://github.com/aamangeldi/spill-the-beans" label="View Spill the Beans on GitHub" />
                </li>
              </ul>
            </div>
            <p className="bio">
              Prior to grad school, I worked at Twitch (most recently on machine learning infrastructure), Amazon, and EverQuote, and I studied computer science and economics at Middlebury College.
            </p>
            <div className="links">
              <a href="https://github.com/aamangeldi" target="_blank" rel="noopener noreferrer">GitHub</a>
              <span className="separator">/</span>
              <a href="https://linkedin.com/in/aamangeldi" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <span className="separator">/</span>
              <span>amir.[last name] at gmail.com</span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .container {
          max-width: 1004px;
          margin: 0 auto;
          padding: 4rem 2rem;
          box-sizing: border-box;
        }

        .content-wrapper {
          display: flex;
          align-items: center;
          gap: 4.5rem;
        }

        .profile-section {
          flex-shrink: 0;
        }

        .profile-photo img {
          width: 240px;
          height: 240px;
          border-radius: 50%;
          object-fit: cover;
        }

        .text-section {
          flex: 1;
          text-align: left;
        }

        h1 {
          font-size: 2.5rem;
          font-weight: 600;
          color: #1a1a1a;
          margin: 0 0 1.5rem 0;
          letter-spacing: -0.02em;
          line-height: 1.2;
        }

        .bio {
          font-size: 1.125rem;
          line-height: 1.6;
          color: #4a4a4a;
          margin: 0 0 1rem;
        }

        .bio p {
          margin: 0;
        }

        .work {
          margin: 0.5rem 0 0;
          padding-left: 1.25rem;
        }

        .work li + li {
          margin-top: 0.375rem;
        }

        .links {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
          margin-top: 2rem;
        }

        .links a {
          color: #1a1a1a;
          text-decoration: none;
          font-weight: 500;
          font-size: 1rem;
          position: relative;
          transition: color 0.2s ease;
        }

        .links a:hover {
          color: #666;
        }

        .links a::after {
          content: '';
          position: absolute;
          width: 0;
          height: 1px;
          bottom: -2px;
          left: 0;
          background-color: #1a1a1a;
          transition: width 0.2s ease;
        }

        .links a:hover::after {
          width: 100%;
        }

        .separator {
          color: #ccc;
          font-weight: 300;
        }

        .links span:not(.separator) {
          color: #1a1a1a;
          font-weight: 500;
          font-size: 1rem;
        }


        @media (max-width: 768px) {
          .container {
            padding: 2rem 1.5rem;
          }

          .content-wrapper {
            flex-direction: column;
            align-items: center;
            gap: 1.5rem;
          }

          h1 {
            font-size: 2rem;
            text-align: center;
          }

          .bio {
            font-size: 1rem;
          }

          .links {
            justify-content: center;
            gap: 0.5rem;
            flex-wrap: wrap;
          }

          .profile-photo img {
            width: 120px;
            height: 120px;
          }
        }

        @media (max-width: 480px) {
          .container {
            padding: 1.5rem 1rem;
          }

          h1 {
            font-size: 1.75rem;
          }

          .bio {
            font-size: 0.95rem;
          }

          .links {
            gap: 0.4rem;
          }

          .links a, .separator, .links span:not(.separator) {
            font-size: 0.9rem;
          }

          .profile-photo img {
            width: 100px;
            height: 100px;
          }
        }
      `}</style>
    </Layout>
  );
}
