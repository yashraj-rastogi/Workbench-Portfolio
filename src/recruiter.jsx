import { contact, credential, projects, about } from './profile';
import { ArrowLeft, Download } from 'lucide-react';

export default function Recruiter() {
  const [degree, campus, years] = about.Education[0];
  return (
    <main className="brief">
      <nav>
        <a href="./">
          <ArrowLeft size={16} /> Workbench
        </a>
        <a className="pill blue" href={contact.cv} download>
          <Download size={16} /> Download résumé
        </a>
      </nav>
      <div className="brief-title">
        <div>
          <p className="small">Lucknow, India · Open to internships</p>
          <h1>
            Yashraj Rastogi<span>.</span>
          </h1>
          <strong>Full-Stack &amp; Applied AI Engineer</strong>
        </div>
        <img src="assets/yashraj.jpg" alt="" width="120" height="120" />
      </div>
      <div className="brief-links">
        <a href={'mailto:' + contact.email}>{contact.email}</a>
        <a href={contact.github}>GitHub ↗</a>
        <a href={contact.linkedIn}>LinkedIn ↗</a>
      </div>
      <h2>Selected projects</h2>
      {projects.map((p) => (
        <article key={p.id}>
          <div>
            <a href={'./#work/' + p.id}>{p.name} ↗</a>
            <small>{p.role}</small>
          </div>
          <div>
            <p>{p.summary}</p>
            <small>{p.stack.join(' · ')}</small>
          </div>
          <div>
            <a href={p.live}>{p.id === 'medeasy' ? 'Guide' : 'Demo'} ↗</a>
            <a href={contact.github + '/' + p.repo}>Code ↗</a>
          </div>
        </article>
      ))}
      <h2>Education and experience</h2>
      <p>
        <strong>{degree}</strong> · {campus} · {years} · CGPA 7.5/10
      </p>
      {about.Experience.map(([title, org, date, desc]) => (
        <section key={org}>
          <strong>
            {title} · {org}
          </strong>
          <small>{date}</small>
          <p>{desc}</p>
        </section>
      ))}
      <h2>Recognition</h2>
      <p>
        VoiceGuard placed fifth nationally in the India AI Impact Buildathon.{' '}
        <a href={credential}>Top 2% certificate ↗</a>
      </p>
      <a href="./#awards">Explore all credentials ↗</a>
    </main>
  );
}
