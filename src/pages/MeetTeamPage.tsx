import React from 'react';
import SubPageTemplate from '../components/SubPageTemplate';

import AboutNav from '../components/AboutNav';

const MeetTeamPage: React.FC = () => {
  const team = [
    { name: "Mutaz", role: "Leadership", img: "/assets/team/MUTAZ-500x500.jpg.jpeg" },
    { name: "Amani", role: "Expert Advisor", img: "/assets/team/AMANI-500x500.jpg.jpeg" },
    { name: "Brendan", role: "Operations", img: "/assets/team/BRENDAN-500x500.jpg.jpeg" },
    { name: "Arlinda", role: "Talent Specialist", img: "/assets/team/ARLINDA-500x500.jpg.jpeg" },
    { name: "Zaid", role: "Technology Lead", img: "/assets/team/ZAID-500x500.jpg.jpeg" },
    { name: "Manal", role: "Partnerships", img: "/assets/team/MANAL-500x500.jpg.jpeg" },
    { name: "Saif", role: "Strategy", img: "/assets/team/SAIF-500x500.jpg.jpeg" },
    { name: "Sherwin", role: "Technology Partner", img: "/assets/team/SHERWIN-500x500.jpg.jpeg" },
    { name: "Revathy", role: "HR Excellence", img: "/assets/team/REVATHY-500x500.jpg.jpeg" },
    { name: "Rajitha", role: "Client Success", img: "/assets/team/Rajitha-500x500.jpg.jpeg" },
    { name: "Nora", role: "Talent Acquisition", img: "/assets/team/NORA-500x500.jpg.jpeg" },
    { name: "Fulla", role: "Operations Support", img: "/assets/team/FULLA-500x500.jpg.jpeg" },
    { name: "Evelyn", role: "Business Growth", img: "/assets/team/EVELYN-500x500.jpg.jpeg" },
    { name: "Catherine", role: "Administration", img: "/assets/team/CATHERINE-500x500.jpg.jpeg" },
    { name: "Team Member", role: "Technical Specialist", img: "/assets/team/0F174B7B-520B-4E5C-94AB-F683F9D1D8B6-500x500.jpeg" },
    { name: "Team Member", role: "Recruitment lead", img: "/assets/team/51088694-ABC6-414F-89B3-8496394E2F28_1_105_c-500x500.jpeg" },
    { name: "Team Member", role: "Consultant", img: "/assets/team/5870D192-2F3C-43AB-8F1C-BC8B4EA96883_1_105_c-500x500.jpeg" },
    { name: "Team Member", role: "HR Advisor", img: "/assets/team/6D10EF23-4A04-497D-8016-674805FAFA00-500x500.jpeg" },
    { name: "Team Member", role: "Talent Scout", img: "/assets/team/7A481FA5-D9EE-4C51-B219-F64007D7CE73_1_105_c-500x500.jpeg" },
    { name: "Team Member", role: "Expert", img: "/assets/team/8CA13C7B-E730-415F-84E4-E45C516B7915_1_105_c-500x500.jpeg" },
  ];

  return (
    <>
      <AboutNav />
      <SubPageTemplate
        title="Meet the<br/>Marc Ellis team"
        subtitle="Meet Our Tech Industry Experts. Passionate professionals dedicated to recruitment and training, shaping a tech-savvy world by connecting top talent with leading companies. Our experienced team brings years of expertise in their fields to empower success."
        seoTitle="Meet the Team | Marc Ellis Tech Experts"
        seoDesc="Meet the tech industry experts at Marc Ellis. Passionate professionals dedicated to recruitment and training in the UAE, KSA, and Qatar."
        canonical="/about/team"
        content={
          <section className="sub-section">
            <div className="team-grid" style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
              gap: '3rem', 
              marginTop: '4rem' 
            }}>
              {team.map((m, i) => (
                <div key={i} className="team-card reveal-text" style={{ 
                  background: 'rgba(255, 255, 255, 0.03)', 
                  padding: '1.5rem', 
                  borderRadius: '16px', 
                  textAlign: 'center',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  transition: 'all 0.4s ease'
                }}>
                  <div className="team-img-wrap" style={{ 
                    aspectRatio: '4/5', 
                    overflow: 'hidden', 
                    borderRadius: '8px', 
                    marginBottom: '1.5rem', 
                    border: '1px solid rgba(255, 255, 255, 0.1)'
                  }}>
                    <img src={m.img} alt={m.name} style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'cover'
                    }} />
                  </div>
                  <h3 style={{ 
                    fontSize: '1.6rem', 
                    fontFamily: 'var(--font-display)', 
                    fontWeight: 950, 
                    textTransform: 'uppercase', 
                    marginBottom: '0.5rem',
                    color: '#fff'
                  }}>{m.name}</h3>
                  <p className="text-mono" style={{ color: 'var(--color-marigold)', fontSize: '0.8rem', letterSpacing: '0.15em' }}>{m.role}</p>
                </div>
              ))}
            </div>
          </section>
        }
      />
    </>
  );
};

export default MeetTeamPage;
