import "../App.css"

const teamMembers = [
  {
    name: "Dilip Kumar Mahto",
    role: "Managing Director",
    image: "../dilip.jpeg",
  },
  {
    name: "Madhumita Prasad",
    role: "Chief Executive Officer",
    image: "../madhu.jpeg",
  },
  {
    name: "Rajnish Prasad",
    role: "Director",
    image: "../rajnish.jpeg",
  },
  {
    name: "Snehil Mehta",
    role: "Director",
    image: "../snehil.jpeg",
  },
  {
    name: "Manoj Prasad",
    role: "Marketing Manager",
    image: "public/manoj.jpeg",
  },
  {
    name: "Suman Kushwaha",
    role: "Brand Manager",
    image: "public/sumankush.jpeg",
  },
  {
    name: "Vikram Kumar",
    role: "Marketing Coordinator",
    image: "public/vikram.jpeg",
  },
  {
    name: "Suman Kumar",
    role: "Marketing Associate",
    image: "public/sumanK.jpg",
  },
  
];

export default function TeamSection() {
  return (
    <section className="core-team-section">
      <div className="core-team-container">

        <div className="core-team-title">
          <h2 className="core-team-heading">CORE TEAM</h2>
          
        </div>
        
        {/* DESKTOP LAYOUT */}
        <div className="core-team-desktop">
          {teamMembers.map((member) => (
            <div className="core-team-member" key={member.name}>
              <div className="core-team-photo">
                <img src={member.image} alt={member.name} />
              </div>

              <p className="core-team-role">{member.role}</p>
              <h3>{member.name}</h3>
            </div>
          ))}
        </div>

        {/* MOBILE LAYOUT */}
        <div className="core-team-mobile">
          <div className="mobile-team-list">
            {teamMembers.map((member) => (
              <div className="mobile-team-name" key={member.name}>
                <span>{member.role}</span>
                <h3>{member.name}</h3>
              </div>
            ))}
          </div>

          <div className="mobile-team-collage">
            {teamMembers.map((member, index) => (
              <div
                className={`mobile-team-photo mobile-team-photo-${index + 1}`}
                key={member.name}
              >
                <img src={member.image} alt={member.name} />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}