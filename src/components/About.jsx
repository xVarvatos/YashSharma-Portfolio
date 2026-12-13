export default function About() {
  const chip = (c, t) => <span className={'chip ' + c}>{t}</span>
  return (
    <section id="about"><div className="wrap">
      <div className="rv"><span className="tag">// player profile</span><h2>More than a player.</h2><p className="lead">A builder in progress, learning by making things.</p></div>
      <div className="about">
        <aside className="box prof rv"><div className="av">Y</div><b style={{ fontSize: 22, letterSpacing: '.06em' }}>YASH SHARMA</b>
          <dl><dt>Class</dt><dd>Engineering Student</dd><dt>Degree</dt><dd>B.Tech, AI &amp; ML</dd><dt>Year</dt><dd>2nd year</dd><dt>Location</dt><dd>India</dd><dt>Status</dt><dd style={{ color: 'var(--g)' }}>Online, learning</dd></dl></aside>
        <div className="box abt rv">
          <p>I’m an engineering student interested in software development, artificial intelligence, machine learning, and building practical technology solutions.</p>
          <p>I enjoy experimenting with technologies, developing applications, solving programming problems, and learning by building.</p>
          <span className="mono" style={{ fontSize: 12, color: 'var(--mut)' }}>Currently focusing on</span>
          <div className="chips">{chip('g', 'Data Structures & Algorithms')}{chip('g', 'Java & C++')}{chip('c', 'Frontend development')}{chip('p', 'AI & Machine Learning')}{chip('', 'Exploring game development')}</div>
        </div>
      </div>
    </div></section>
  )
}
