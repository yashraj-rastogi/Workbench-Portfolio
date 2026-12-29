import { useState } from 'react';
import { FlipHorizontal2, MapPin, Download, Cpu, Check } from 'lucide-react';
import { contact } from './profile';

export function ProfilePhoto() {
  const [flipped, flip] = useState(false);
  return (
    <div className="profile">
      <button
        type="button"
        className="portrait"
        aria-label="Flip profile card"
        aria-pressed={flipped}
        aria-describedby={flipped ? 'developer-details' : undefined}
        onClick={() => flip(!flipped)}
      >
        <span className="portrait-turn">
          <span className="polaroid" aria-hidden={flipped}>
            <span className="tape" />
            <img
              src="assets/yashraj.jpg"
              alt="Yashraj presenting at a lectern"
              width="460"
              height="460"
              loading="lazy"
            />
            <span className="signature">
              Yashraj Rastogi <span>✳</span>
            </span>
          </span>
          <span className="id-back" aria-hidden={!flipped}>
            <span className="card-strip">
              <Cpu /> Developer ID <b>YR.</b>
            </span>
            <span className="id-body" id="developer-details">
              <strong>Yashraj Rastogi</strong>
              <span>Full-Stack &amp; Applied AI Engineer</span>
              <span className="id-lines">
                <span>
                  <small>Campus</small>SRMCEM, Lucknow
                </span>
                <span>
                  <small>Degree</small>B.Tech CSE · 2024–28
                </span>
                <span>
                  <small>CGPA</small>7.5 / 10
                </span>
                <span>
                  <small>Chapter</small>AlgoZenith
                </span>
                <span>
                  <small>Role</small>Tech &amp; Co-lead
                </span>
              </span>
              <span className="card-foot">
                <i /> <span>Open to internships</span>
              </span>
            </span>
          </span>
        </span>
        <span className="flip-hint">
          <FlipHorizontal2 />
          {flipped ? 'See photo' : 'Flip card'}
        </span>
      </button>
      <div className="pin">
        <MapPin /> Lucknow, Uttar Pradesh
      </div>
    </div>
  );
}

export function ResumePrinter() {
  const [job, print] = useState(0);
  return (
    <a
      href={contact.cv}
      className="printer-link"
      download
      aria-label="Download résumé PDF"
      onClick={() => print((n) => n + 1)}
    >
      <span className="printer" aria-hidden="true">
        <span className="feed">
          <i>YR.</i>
          <b />
          <b />
          <b />
        </span>
        <span className="machine-body">
          <span
            className="printer-light"
            key={job}
            data-run={!!job || undefined}
          />
          <span className="printer-vents" />
          <span className="print-key">
            <Download />
          </span>
          <span className="paper-slot" />
        </span>
        <span className="paper-exit">
          <span className="printout" key={job} data-run={!!job || undefined}>
            <b /> <b /> <b /> <i>Yashraj</i>
          </span>
        </span>
      </span>
      <span className="printer-copy">
        <strong>{job ? <Check /> : <Download />} Download résumé</strong>
        <small>PDF · 1 page</small>
      </span>
    </a>
  );
}
