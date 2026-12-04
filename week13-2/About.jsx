const skills = ["HTML", "CSS", "JavaScript", "React", "Git & GitHub", "Responsive Design"];

export default function About() {
  return (
    <section className="page-section">
      <p className="eyebrow">GET TO KNOW ME</p>
      <h1 className="page-title">About <span>me</span></h1>
      <div className="about-grid">
        <div className="profile-art" aria-label="Decorative profile illustration">
          <div className="profile-circle">SS</div>
          <span className="spark spark-one">✦</span><span className="spark spark-two">✧</span>
          <p>LEARN · CREATE · GROW</p>
        </div>
        <div className="about-copy">
          <h2>A student with a passion for technology.</h2>
          <p>My name is Smriti Shrestha, and I am a Computer Engineering student at Gachon University. I enjoy learning how websites and applications work and turning new ideas into practical projects.</p>
          <p>Through Web Programming, I have been building my skills in HTML, CSS, JavaScript, React, and front-end development. I am excited to keep learning and improving with every project.</p>
          <h3>Education</h3>
          <div className="education-card"><strong>Gachon University</strong><span>Bachelor's Degree · Computer Engineering</span><small>South Korea · 2026–Present</small></div>
          <h3>Skills I'm developing</h3>
          <div className="skill-list">{skills.map(skill => <span key={skill}>{skill}</span>)}</div>
        </div>
      </div>
    </section>
  );
}
