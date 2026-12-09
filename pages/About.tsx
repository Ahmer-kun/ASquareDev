import React from 'react';
import { Link } from 'react-router-dom';

// Path of the CV file inside /public. Change this if you rename the PDF.
const CV_FILE = '/Muhammad_Ahmer_CV.pdf';

// Paste each certificate's verification link into `url`.
// A card with a url opens that link in a new tab; a card with url: '' stays plain text.
const certifications = [
  { name: 'IBM Full Stack JavaScript Developer', issuer: 'IBM', url: '' },
  { name: 'IBM Cybersecurity Analyst', issuer: 'IBM', url: '' },
  { name: 'Certified in Cybersecurity (CC) Training Course', issuer: 'ISC2 · Coursera', url: '' },
  { name: 'Google IT Support Professional', issuer: 'Google', url: '' },
];

const timeline = [
  {
    title: 'Trainee Developer',
    org: 'Techoid',
    period: 'Jun 2026 – Jul 2026',
    points: [
      'Completed a 2-month summer internship in the Software Development department.',
      'Carried out assigned development duties responsibly, showing strong professional commitment.',
    ],
  },
  {
    title: 'Web Development & Designing Intern',
    org: 'Synent Technologies (Remote)',
    period: 'Apr 2026 – May 2026',
    points: [
      'Worked independently on corporate web development projects, handling front-end design and development end-to-end.',
      'Recognized for strong technical proficiency, self-driven work ethic, and consistent delivery within deadlines.',
    ],
  },
  {
    title: 'Marketing Intern',
    org: 'BariTechSol',
    period: 'Aug 2025 – Sep 2025',
    points: [
      'Conducted keyword research, SEO audits, and analyzed website traffic via Google Analytics and Search Console.',
      'Contributed to front-end tasks (HTML, CSS, JavaScript) and supported 5+ social media campaigns.',
    ],
  },
  {
    title: 'Cyber Security Intern',
    org: 'Hack Secure (Remote)',
    period: 'Apr 2025 – May 2025',
    points: [
      'Assisted in 3+ vulnerability assessments and penetration testing exercises using Nmap, Nessus, Wireshark, Burp Suite, and Metasploit.',
      'Supported incident response, contributing to root cause analysis and drafting incident reports.',
      'Completed CTF challenges and other assigned security tasks independently.',
    ],
  },
  {
    title: 'BS Computer Science',
    org: 'Iqra University, Karachi',
    period: '2021 – 2026',
    points: [
      'Relevant coursework: Financial Accounting Principles, E-Business, Academic & Professional Writing, Communication Skills.',
    ],
  },
];

const whatIDo = [
  { title: 'MERN Engineering', desc: 'End-to-end web applications with optimized backends and clean frontends.', features: ['React & Hooks', 'Node/Express', 'MongoDB modeling'] },
  { title: 'Web3 & Blockchain', desc: 'Decentralized solutions and smart contracts integrated into modern web apps.', features: ['Smart contracts', 'DApp architecture', 'MetaMask login'] },
  { title: 'Frontend', desc: 'Responsive, accessible interfaces built with React and Tailwind CSS.', features: ['Tailwind CSS', 'Responsive design', 'Component architecture'] },
  { title: 'Backend & APIs', desc: 'RESTful APIs with authentication, validation and role-based access.', features: ['REST API design', 'Express middleware', 'JWT auth'] },
  { title: 'Security Mindset', desc: 'Basic vulnerability assessment skills that shape how I write code.', features: ['Burp Suite & Nmap', 'Incident reports', 'OWASP awareness'] },
  { title: 'Databases', desc: 'Data models that stay tidy and fast as an application grows.', features: ['Schema design', 'Mongoose', 'SQL basics'] },
];

const toolbox: Record<string, string[]> = {
  Languages: ['JavaScript', 'TypeScript', 'Python', 'Solidity'],
  Frontend: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Redux', 'Tailwind CSS'],
  Backend: ['Node.js', 'Express.js', 'REST APIs'],
  Database: ['MongoDB', 'SQL'],
  Blockchain: ['Ethereum', 'Web3.js', 'Smart Contracts', 'MetaMask'],
  Security: ['JWT', 'RBAC', 'Burp Suite', 'Metasploit', 'Nmap', 'Nessus', 'Wireshark'],
  'Core CS': ['Data Structures & Algorithms', 'OOP', 'Operating Systems', 'Computer Networks', 'System Administration'],
  Tools: ['Git', 'GitHub', 'Postman', 'Docker', 'Bash', 'PowerShell', 'Vite'],
};

const SectionTitle: React.FC<{ children: React.ReactNode; id?: string }> = ({ children, id }) => (
  <h2 id={id} className="text-2xl font-black uppercase tracking-widest text-white border-l-4 border-blue-500 pl-6 mb-10">
    {children}
  </h2>
);

const About: React.FC = () => {
  return (
    <div className="min-h-screen pt-16 pb-32">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <header className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
            <div>
              <div className="inline-flex items-center space-x-2 text-blue-500 font-black uppercase text-[10px] tracking-[0.3em] mb-6">
                <span className="w-8 h-px bg-blue-500" aria-hidden="true"></span>
                <span>About</span>
              </div>
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white uppercase leading-none">
                About <span className="text-blue-500">Me</span>
              </h1>
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                href={CV_FILE}
                download="Muhammad_Ahmer_CV.pdf"
                className="px-8 py-4 bg-white text-black font-black uppercase text-[10px] tracking-[0.3em] hover:bg-blue-500 hover:text-white transition-all flex items-center gap-3"
              >
                <i className="fas fa-download" aria-hidden="true"></i>
                Download CV
              </a>
              <Link
                to="/contact"
                className="px-8 py-4 border border-white/10 text-white font-black uppercase text-[10px] tracking-[0.3em] hover:border-white/40 transition-all"
              >
                Contact Me
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-white/10 divide-y sm:divide-y-0 sm:divide-x divide-white/10 bg-white/[0.02]">
            {[
              { label: 'Name', value: 'Muhammad Ahmer', color: 'text-white' },
              { label: 'Location', value: 'Karachi, Pakistan (UTC+5)', color: 'text-white' },
              { label: 'Email', value: 'muhammadahmer1qw2@gmail.com', color: 'text-white' },
              { label: 'Availability', value: 'Open for opportunities', color: 'text-emerald-400' },
            ].map(({ label, value, color }) => (
              <div key={label} className="p-6">
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black mb-2">{label}</p>
                <p className={`${color} font-bold tracking-tight text-sm break-words`}>{value}</p>
              </div>
            ))}
          </div>
        </header>

        {/* Story */}
        <section className="mb-24 grid md:grid-cols-[1fr_2fr] gap-10" aria-labelledby="story-heading">
          <h2 id="story-heading" className="text-2xl font-black uppercase tracking-widest text-white border-l-4 border-blue-500 pl-6 self-start">
            My Story
          </h2>
          <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
            <p>
              I'm Ahmer, a Computer Science graduate from Iqra University in Karachi who builds full-stack web
              applications with the MERN stack and Web3. Most of what I know, I learned by building: a pharmaceutical
              tracking system on Ethereum, an AI sales assistant, a video downloader and a hospital website, among others.
            </p>
            <p>
              Across four internships in software development, web development, cybersecurity and digital marketing, I
              learned how real teams work, why clear documentation matters, and how to deliver on time. That mix is why I
              care about clean code, security from the start, and being easy to work with.
            </p>
            <p>
              I'm currently open to junior developer roles, full-time positions and freelance builds.
            </p>
          </div>
        </section>

        {/* What I do */}
        <section className="mb-24" aria-labelledby="what-i-do">
          <SectionTitle id="what-i-do">What I Do</SectionTitle>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10">
            {whatIDo.map((item) => (
              <article key={item.title} className="bg-[#050505] p-8 hover:bg-white/[0.03] transition-colors group">
                <h3 className="text-lg font-black uppercase tracking-widest text-white mb-3 group-hover:text-blue-500 transition-colors">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">{item.desc}</p>
                <ul className="space-y-2">
                  {item.features.map((f) => (
                    <li key={f} className="text-[10px] font-bold uppercase tracking-widest text-slate-300 flex items-center">
                      <span className="w-1.5 h-1.5 bg-blue-500 mr-3" aria-hidden="true"></span>
                      {f}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Journey */}
        <section className="mb-24" aria-labelledby="journey">
          <SectionTitle id="journey">Experience &amp; Education</SectionTitle>
          {timeline.map((item) => (
            <div key={item.title + item.org} className="border-l-2 border-blue-500/30 pl-8 mb-12 last:mb-0">
              <div className="flex flex-wrap justify-between items-start gap-3 mb-4">
                <div>
                  <h3 className="text-xl font-black uppercase tracking-wider text-white">{item.title}</h3>
                  <p className="text-blue-500 font-bold text-sm uppercase tracking-widest mt-1">{item.org}</p>
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 bg-white/5 px-4 py-2">{item.period}</span>
              </div>
              <ul className="space-y-2">
                {item.points.map((p) => (
                  <li key={p} className="text-slate-400 text-sm flex items-start gap-3">
                    <span className="text-blue-500 mt-1 shrink-0" aria-hidden="true">▸</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Toolbox */}
        <section className="mb-24" aria-labelledby="toolbox">
          <SectionTitle id="toolbox">Toolbox</SectionTitle>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(toolbox).map(([cat, items]) => (
              <div key={cat} className="border border-white/10 p-5 bg-white/[0.02]">
                <h3 className="text-[10px] font-black uppercase tracking-[0.25em] text-blue-500 mb-3">{cat}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {items.map((s) => (
                    <span key={s} className="text-[10px] font-bold text-slate-300 bg-white/5 px-2 py-1">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section className="mb-24" aria-labelledby="certifications">
          <SectionTitle id="certifications">Certifications</SectionTitle>
          <div className="grid md:grid-cols-2 gap-4">
            {certifications.map((c) => {
              const inner = (
                <>
                  <div>
                    <p className="text-white font-bold text-sm">{c.name}</p>
                    <p className="text-slate-500 text-[10px] uppercase tracking-widest mt-1">{c.issuer}</p>
                  </div>
                  {c.url ? (
                    <span className="text-[10px] font-black uppercase tracking-widest text-blue-500 shrink-0 ml-4 flex items-center gap-2">
                      Verify <i className="fas fa-external-link-alt text-[8px]" aria-hidden="true"></i>
                    </span>
                  ) : (
                    <i className="fas fa-certificate text-blue-500 shrink-0 ml-4" aria-hidden="true"></i>
                  )}
                </>
              );
              const base = 'flex justify-between items-center border border-white/10 p-6 bg-white/[0.02]';
              return c.url ? (
                <a
                  key={c.name}
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${c.name} by ${c.issuer} (opens in a new tab)`}
                  className={`${base} hover:border-blue-500/40 hover:bg-white/[0.04] transition-all`}
                >
                  {inner}
                </a>
              ) : (
                <div key={c.name} className={base}>{inner}</div>
              );
            })}
          </div>
        </section>

        {/* Links */}
        <section className="mb-24" aria-labelledby="find-me">
          <SectionTitle id="find-me">Find Me Online</SectionTitle>
          <div className="flex flex-wrap gap-4">
            {[
              { label: 'LinkedIn', url: 'https://www.linkedin.com/in/muhammad-ahmer-b88485283/', icon: 'fab fa-linkedin' },
              { label: 'GitHub', url: 'https://github.com/Ahmer-kun', icon: 'fab fa-github' },
            ].map(({ label, url, icon }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 border border-white/10 px-6 py-4 bg-white/[0.02] text-white hover:border-blue-500/50 hover:text-blue-400 transition-all"
              >
                <i className={`${icon} text-blue-500`} aria-hidden="true"></i>
                <span className="font-black uppercase text-[10px] tracking-[0.25em]">{label}</span>
              </a>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-white/10 pt-16">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 p-12 border border-white/10 bg-white/[0.02]">
            <div>
              <h2 className="text-2xl font-black uppercase tracking-tighter text-white mb-2">Want to work together?</h2>
              <p className="text-slate-500 text-sm">Open to junior developer roles, freelance builds, and full-time positions.</p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0">
              <Link to="/contact" className="px-10 py-4 bg-white text-black font-black uppercase text-xs tracking-[0.3em] hover:bg-blue-500 hover:text-white transition-all">
                Contact Me
              </Link>
              <Link to="/portfolio" className="px-10 py-4 border border-white/10 text-white font-black uppercase text-xs tracking-[0.3em] hover:border-white/40 transition-all">
                See Projects
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;