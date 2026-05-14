export default function HomePage() {
  return (
    <div>
      {/* Header */}
      <header className="header">
        <div className="container headerInner">
          <div className="brand">
            <div className="logoCircle">WCC</div>
            <div className="brandText">
              <h1>Waigani Christian College</h1>
              <p>Knowledge • Faith • Service</p>
            </div>
          </div>

          <nav className="nav">
            <a href="#about">About</a>
            <a href="#programs">Programs</a>
            <a href="#announcements">Announcements</a>
            <a href="#contact" className="btnSmall">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="container heroInner">
          <div className="heroText">
            <h2>Welcome to Our School</h2>
            <p>
              We provide a safe, supportive learning environment that develops
              students academically, spiritually, and socially.
            </p>

            <div className="heroActions">
              <a className="btn" href="#programs">View Programs</a>
              <a className="btnOutline" href="#contact">Enroll / Inquire</a>
            </div>

            <div className="heroStats">
              <div className="stat">
                <div className="statNum">20+</div>
                <div className="statLabel">Qualified Teachers</div>
              </div>
              <div className="stat">
                <div className="statNum">500+</div>
                <div className="statLabel">Students</div>
              </div>
              <div className="stat">
                <div className="statNum">10+</div>
                <div className="statLabel">Years Serving</div>
              </div>
            </div>
          </div>

          <div className="heroCard">
            <h3>School Hours</h3>
            <ul>
              <li><strong>Mon – Fri:</strong> 8:00am – 3:00pm</li>
              <li><strong>Office:</strong> 8:00am – 4:00pm</li>
              <li><strong>Assembly:</strong> Monday 8:00am</li>
            </ul>

            <div className="divider" />

            <h3>Quick Links</h3>
            <div className="quickLinks">
              <a href="#announcements">Latest Notices</a>
              <a href="#contact">Admissions</a>
              <a href="#contact">School Office</a>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section">
        <div className="container">
          <h2 className="sectionTitle">About Our School</h2>
          <p className="sectionLead">
            Waigani Christian College focuses on excellent teaching, strong values,
            and practical learning opportunities.
          </p>

          <div className="grid2">
            <div className="card">
              <h3>Our Vision</h3>
              <p>
                To nurture learners who are confident, disciplined, and ready to
                contribute positively to their communities.
              </p>
            </div>

            <div className="card">
              <h3>Our Mission</h3>
              <p>
                To provide quality education through committed teachers, supportive
                families, and a safe learning environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section id="programs" className="sectionAlt">
        <div className="container">
          <h2 className="sectionTitle">Programs</h2>
          <p className="sectionLead">
            A balanced curriculum with core learning, skills development, and character building.
          </p>

          <div className="grid3">
            <div className="card">
              <h3>Primary School</h3>
              <p>Strong foundations in literacy, numeracy, and values.</p>
              <ul className="list">
                <li>English</li>
                <li>Mathematics</li>
                <li>Science</li>
              </ul>
            </div>

            <div className="card">
              <h3>Secondary School</h3>
              <p>Academic growth, leadership, and exam preparation.</p>
              <ul className="list">
                <li>Humanities</li>
                <li>Business Studies</li>
                <li>ICT / Computing</li>
              </ul>
            </div>

            <div className="card">
              <h3>Activities</h3>
              <p>Enrichment to build teamwork, talent, and confidence.</p>
              <ul className="list">
                <li>Sports</li>
                <li>Music & Choir</li>
                <li>Debate / Public Speaking</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Announcements */}
      <section id="announcements" className="section">
        <div className="container">
          <h2 className="sectionTitle">Announcements</h2>

          <div className="grid2">
            <div className="notice">
              <div className="badge">New</div>
              <h3>Term 2 Registration</h3>
              <p>
                Registration is open. Please visit the school office with the required documents.
              </p>
              <p className="muted"><strong>Due:</strong> Friday, 5:00pm</p>
            </div>

            <div className="notice">
              <div className="badge">Update</div>
              <h3>Parents Meeting</h3>
              <p>
                Parents and guardians are invited for a meeting to discuss student progress.
              </p>
              <p className="muted"><strong>Date:</strong> Thursday, 2:00pm</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="sectionAlt">
        <div className="container">
          <h2 className="sectionTitle">Contact Us</h2>
          <p className="sectionLead">
            For admissions, fees, or general enquiries, use the details below.
          </p>

          <div className="grid2">
            <div className="card">
              <h3>School Office</h3>
              <p><strong>Phone:</strong> +675 XXX XXXX</p>
              <p><strong>Email:</strong> info@your-school.com</p>
              <p><strong>Location:</strong> Waigani, Port Moresby</p>
              <p className="muted">
                (Replace these details with your real contact info.)
              </p>
            </div>

            <div className="card">
              <h3>Send a Message</h3>
              <form className="form">
                <label>
                  Full Name
                  <input placeholder="Your name" />
                </label>
                <label>
                  Email
                  <input placeholder="your@email.com" />
                </label>
                <label>
                  Message
                  <textarea placeholder="Type your message..." rows={4}></textarea>
                </label>
                <button className="btn" type="submit">Submit</button>
                <p className="mutedSmall">
                  (This is a demo form — I can help you connect it to email/database later.)
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footerInner">
          <p>© {new Date().getFullYear()} Waigani Christian College. All rights reserved.</p>
          <div className="footerLinks">
            <a href="#about">About</a>
            <a href="#programs">Programs</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
``