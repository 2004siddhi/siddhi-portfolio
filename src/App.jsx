import { data } from "./data";

export default function App() {
  const cardStyle = {
    backgroundColor: "#111622",
    border: "1px solid #1e2638",
    borderRadius: "12px",
    padding: "22px",
  };

  const navItems = [
    ["ABOUT", "#about"],
    ["EXPERIENCE", "#experience"],
    ["PROJECTS", "#projects"],
    ["SKILLS", "#skills"],
    ["QUALIFICATIONS", "#qualifications"],
    ["RESUME", "#resume"],
    ["CONTACT", "#contact"],
  ];

  return (
    <div
      style={{
        backgroundColor: "#090d16",
        color: "#f3f4f6",
        minHeight: "100vh",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      {/* NAVBAR */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          backgroundColor: "rgba(9, 13, 22, 0.94)",
          borderBottom: "1px solid #1e2638",
          padding: "16px 7%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <a
          href="#top"
          style={{
            color: "#10b981",
            fontFamily: "monospace",
            fontWeight: "bold",
            fontSize: "1.05rem",
            textDecoration: "none",
          }}
        >
          &lt;/&gt; {data.brand}
        </a>

        <nav style={{ display: "flex", gap: "18px", flexWrap: "wrap", fontSize: "0.82rem", fontWeight: 600 }}>
          {navItems.map(([label, href]) => (
            <a key={label} href={href} style={{ color: "#cbd5e1", textDecoration: "none" }}>
              {label}
            </a>
          ))}
        </nav>
      </header>

      <main style={{ maxWidth: "1160px", margin: "0 auto", padding: "0 7%" }}>
        {/* HERO */}
        <section
          id="top"
          style={{
            padding: "64px 0",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "36px",
            alignItems: "center",
            borderBottom: "1px solid #1e2638",
          }}
        >
          <div>
            <p style={{ color: "#10b981", fontFamily: "monospace", fontSize: "0.84rem", marginBottom: "10px" }}>
              -- {data.eyebrow}
            </p>
            <h1
              style={{
                fontSize: "3.2rem",
                fontWeight: 800,
                lineHeight: 1.08,
                margin: "0 0 12px 0",
                color: "#10b981",
              }}
            >
              {data.firstName}
              <span style={{ display: "block", color: "#10b981" }}>{data.lastName}</span>
            </h1>
            <p style={{ color: "#38bdf8", fontFamily: "monospace", fontSize: "0.96rem", marginBottom: "14px" }}>
              {data.tagline}
            </p>
            <p style={{ color: "#94a3b8", lineHeight: 1.65 }}>{data.heroBio}</p>
          </div>

          {/* TERMINAL CARD */}
          <div
            style={{
              backgroundColor: "#0d121d",
              border: "1px solid #1e2638",
              borderRadius: "14px",
              overflow: "hidden",
              fontFamily: "monospace",
              fontSize: "0.85rem",
            }}
          >
            <div
              style={{
                backgroundColor: "#131a29",
                padding: "10px 14px",
                borderBottom: "1px solid #1e2638",
                color: "#64748b",
                fontSize: "0.78rem",
              }}
            >
              {data.terminal.user}
            </div>
            <div style={{ padding: "20px", lineHeight: 1.65 }}>
              <div style={{ color: "#10b981" }}>&gt; whoami</div>
              <div style={{ color: "#cbd5e1", marginBottom: "12px" }}>{data.terminal.fullName}</div>

              <div style={{ color: "#10b981" }}>&gt; cat profile.json</div>
              <pre style={{ color: "#94a3b8", whiteSpace: "pre-wrap", margin: "4px 0 12px 0" }}>
                {JSON.stringify(
                  {
                    role: data.terminal.role,
                    education: data.terminal.education,
                    stack: data.terminal.stack,
                    location: data.terminal.location,
                  },
                  null,
                  2
                )}
              </pre>

              <div style={{ color: "#10b981" }}>&gt; echo $STATUS</div>
              <div style={{ color: "#10b981" }}>{data.terminal.status}</div>
            </div>
          </div>
        </section>

        {/* ABOUT ME + // CURRENTLY */}
        <section id="about" style={{ padding: "64px 0", borderBottom: "1px solid #1e2638" }}>
          <p style={{ color: "#10b981", fontFamily: "monospace", fontSize: "0.82rem" }}>ABOUT ME</p>
          <h2 style={{ fontSize: "2.2rem", fontWeight: 800, margin: "8px 0 26px 0", color: "#ffffff" }}>
            {data.aboutHeadline}
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "32px",
              alignItems: "start",
            }}
          >
            <div style={{ color: "#94a3b8", lineHeight: 1.78, fontSize: "0.96rem" }}>
              {data.aboutParagraphs.map((para, i) => (
                <p key={i} style={{ marginBottom: "16px" }}>
                  {para}
                </p>
              ))}
            </div>

            <div style={cardStyle}>
              <p
                style={{
                  color: "#10b981",
                  fontFamily: "monospace",
                  fontSize: "0.82rem",
                  fontWeight: 700,
                  marginBottom: "16px",
                }}
              >
                {"// CURRENTLY"}
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {data.currently.map((item, i) => (
                  <div key={i} style={{ display: "flex", gap: "10px", fontSize: "0.9rem", color: "#cbd5e1" }}>
                    <span>{item.icon}</span>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" style={{ padding: "64px 0", borderBottom: "1px solid #1e2638" }}>
          <p style={{ color: "#10b981", fontFamily: "monospace", fontSize: "0.82rem" }}>CAREER PATH</p>
          <h2 style={{ fontSize: "2.2rem", fontWeight: 800, margin: "8px 0 24px 0", color: "#ffffff" }}>
            Experience
          </h2>

          {data.experience.map((exp) => (
            <div key={exp.company} style={cardStyle}>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
                <h3 style={{ margin: 0, fontSize: "1.15rem", color: "#ffffff" }}>
                  {exp.role} - <span style={{ color: "#10b981" }}>{exp.company}</span>
                </h3>
                <span style={{ fontFamily: "monospace", color: "#94a3b8", fontSize: "0.85rem" }}>{exp.period}</span>
              </div>
              <ul style={{ color: "#94a3b8", marginTop: "12px", paddingLeft: "18px", lineHeight: 1.75 }}>
                {exp.points.map((pt, i) => (
                  <li key={i} style={{ marginBottom: "6px" }}>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* PROJECTS */}
        <section id="projects" style={{ padding: "64px 0", borderBottom: "1px solid #1e2638" }}>
          <p style={{ color: "#10b981", fontFamily: "monospace", fontSize: "0.82rem" }}>PORTFOLIO WORK</p>
          <h2 style={{ fontSize: "2.2rem", fontWeight: 800, margin: "8px 0 24px 0", color: "#ffffff" }}>
            Featured Projects
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
              gap: "22px",
            }}
          >
            {data.projects.map((proj) => (
              <div key={proj.title} style={{ ...cardStyle, display: "flex", flexDirection: "column" }}>
                {proj.badge && (
                  <span style={{ color: "#38bdf8", fontFamily: "monospace", fontSize: "0.75rem", marginBottom: "6px" }}>
                    {proj.badge}
                  </span>
                )}
                <h3 style={{ margin: "0 0 8px 0", fontSize: "1.1rem", color: "#ffffff" }}>{proj.title}</h3>
                <p style={{ color: "#94a3b8", fontSize: "0.89rem", lineHeight: 1.6 }}>{proj.desc}</p>

                {proj.highlights && (
                  <ul
                    style={{
                      color: "#cbd5e1",
                      fontSize: "0.84rem",
                      paddingLeft: "16px",
                      margin: "10px 0",
                      lineHeight: 1.55,
                    }}
                  >
                    {proj.highlights.map((h, i) => (
                      <li key={i} style={{ marginBottom: "4px" }}>
                        {h}
                      </li>
                    ))}
                  </ul>
                )}

                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", margin: "12px 0" }}>
                  {proj.tools.map((t) => (
                    <span
                      key={t}
                      style={{
                        backgroundColor: "#172033",
                        border: "1px solid #26324b",
                        color: "#10b981",
                        fontFamily: "monospace",
                        fontSize: "0.73rem",
                        padding: "4px 8px",
                        borderRadius: "6px",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={proj.github}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    marginTop: "auto",
                    color: "#10b981",
                    fontFamily: "monospace",
                    fontSize: "0.85rem",
                    textDecoration: "none",
                  }}
                >
                  View on GitHub -&gt;
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* SKILLS & TOOLS */}
        <section id="skills" style={{ padding: "64px 0", borderBottom: "1px solid #1e2638" }}>
          <p style={{ color: "#10b981", fontFamily: "monospace", fontSize: "0.82rem" }}>CAPABILITIES</p>
          <h2 style={{ fontSize: "2.2rem", fontWeight: 800, margin: "8px 0 8px 0", color: "#ffffff" }}>
            Skills &amp; Tools
          </h2>
          <p style={{ color: "#94a3b8", marginBottom: "30px" }}>
            Practical expertise built through analytics projects, internships, and continuous learning.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "36px",
            }}
          >
            <div>
              <p style={{ color: "#10b981", fontFamily: "monospace", fontSize: "0.82rem", marginBottom: "18px" }}>
                {"// CORE PROFICIENCY"}
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {data.coreProficiency.map((skill) => (
                  <div key={skill.name}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: "0.9rem",
                        marginBottom: "6px",
                      }}
                    >
                      <span style={{ fontWeight: 600, color: "#f8fafc" }}>{skill.name}</span>
                      <span style={{ color: "#94a3b8", fontFamily: "monospace" }}>{skill.percent}%</span>
                    </div>
                    <div style={{ width: "100%", height: "6px", backgroundColor: "#1e2638", borderRadius: "999px" }}>
                      <div
                        style={{
                          width: `${skill.percent}%`,
                          height: "100%",
                          backgroundColor: "#10b981",
                          borderRadius: "999px",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p style={{ color: "#10b981", fontFamily: "monospace", fontSize: "0.82rem", marginBottom: "18px" }}>
                {"// TOOLS & FRAMEWORKS"}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {data.toolsAndFrameworks.map((tool) => (
                  <span
                    key={tool}
                    style={{
                      backgroundColor: "#111622",
                      border: "1px solid #1e2638",
                      color: "#cbd5e1",
                      fontFamily: "monospace",
                      fontSize: "0.84rem",
                      padding: "8px 14px",
                      borderRadius: "8px",
                    }}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* QUALIFICATIONS */}
        <section id="qualifications" style={{ padding: "64px 0", borderBottom: "1px solid #1e2638" }}>
          <p style={{ color: "#10b981", fontFamily: "monospace", fontSize: "0.82rem", marginBottom: "10px" }}>
            EDUCATION &amp; CERTS
          </p>
          <h2 style={{ fontSize: "2.2rem", fontWeight: 800, margin: "8px 0 8px 0", color: "#ffffff" }}>
            Qualifications
          </h2>
          <p style={{ color: "#94a3b8", marginBottom: "28px" }}>
            Academic foundation and professional certifications backing hands-on technical and analytics work.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
              gap: "18px",
            }}
          >
            {data.qualifications.map((item) => (
              <div key={item.title} style={{ ...cardStyle, display: "flex", gap: "14px", alignItems: "flex-start" }}>
                <span style={{ fontSize: "1.4rem" }}>{item.icon}</span>
                <div>
                  <h3 style={{ margin: "0 0 6px 0", fontSize: "1rem", color: "#ffffff" }}>{item.title}</h3>
                  <p style={{ margin: 0, color: "#94a3b8", fontFamily: "monospace", fontSize: "0.8rem" }}>
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* RESUME PREVIEW */}
        <section id="resume" style={{ padding: "64px 0", borderBottom: "1px solid #1e2638" }}>
          <h2 style={{ fontSize: "2.2rem", fontWeight: 800, margin: "0 0 8px 0", color: "#ffffff" }}>
            Resume
          </h2>
          <p style={{ color: "#94a3b8", marginBottom: "24px" }}>
            A full overview of my education, internship experience, projects, and technical skills.
          </p>

          <div style={{ ...cardStyle, padding: 0, overflow: "hidden" }}>
            <div
              style={{
                padding: "16px 22px",
                borderBottom: "1px solid #1e2638",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "12px",
                backgroundColor: "#131a29",
              }}
            >
              <span style={{ fontFamily: "monospace", fontSize: "0.85rem", color: "#94a3b8" }}>
                📄 {data.resumeFileName}
              </span>
              <div style={{ display: "flex", gap: "10px" }}>
                <a
                  href={data.resumeFile}
                  download={data.resumeFileName}
                  style={{
                    backgroundColor: "#10b981",
                    color: "#052e16",
                    fontWeight: 700,
                    padding: "8px 16px",
                    borderRadius: "6px",
                    fontSize: "0.85rem",
                    textDecoration: "none",
                  }}
                >
                  Download PDF
                </a>
                <a
                  href={`mailto:${data.email}`}
                  style={{
                    backgroundColor: "#1e2638",
                    color: "#f8fafc",
                    padding: "8px 16px",
                    borderRadius: "6px",
                    fontSize: "0.85rem",
                    textDecoration: "none",
                  }}
                >
                  Email Me
                </a>
              </div>
            </div>

            <iframe
              src={data.resumeFile}
              title="Siddhi Bugade Resume"
              style={{
                width: "100%",
                height: "600px",
                border: "none",
                backgroundColor: "#0d121d",
              }}
            />
          </div>
        </section>

        {/* CONTACT */}
        <footer id="contact" style={{ padding: "48px 0", textAlign: "center", color: "#94a3b8" }}>
          <h3 style={{ color: "#ffffff", marginBottom: "8px" }}>Let&apos;s Connect</h3>
          <p style={{ marginBottom: "14px", fontSize: "0.92rem" }}>
            {data.email} • {data.phone} • {data.location}
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "20px", fontFamily: "monospace" }}>
            <a href={data.linkedin} target="_blank" rel="noreferrer" style={{ color: "#10b981" }}>
              LinkedIn
            </a>
            <a href={data.github} target="_blank" rel="noreferrer" style={{ color: "#10b981" }}>
              GitHub
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}