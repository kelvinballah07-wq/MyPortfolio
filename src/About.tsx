import { profile } from "./data";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap about">
        <div>
          <div className="title"><h2>About me</h2></div>
          <p>{profile.about}</p>
        </div>
        <div className="stats">
          {profile.stats.map((s) => (
            <div key={s.label} className="stat"><b>{s.value}</b><span>{s.label}</span></div>
          ))}
        </div>
      </div>
    </section>
  );
}