
import React, { useEffect, useRef, useState } from "react";
import "../App.css";
const teamMembers = [
  {
    name: "Dilip Kumar Mahto",
    role: "Managing Director",
    image: "../dilip.jpeg",
    description:
      "Guiding the company's overall vision and long-term direction, with a focus on quality, trust and sustainable growth.",
   
  },
  {
    name: "Madhumita Prasad",
    role: "Chief Executive Officer",
    image: "../madhu.jpeg",
    description:
      "Overseeing leadership and strategic priorities, helping turn the company's vision into meaningful action.",
    
  },
  {
    name: "Rajnish Prasad",
    role: "Director",
    image: "../rajnish.jpeg",
    description:
      "Contributing to important business decisions, planning and the company's continued development.",
    
  },
  {
    name: "Snehil Mehta",
    role: "Director",
    image: "../snehil.jpeg",
    description:
      "Supporting strategic direction and business development as the company continues to grow.",
   
  },
  {
    name: "Manoj Prasad",
    role: "Marketing Manager",
    image: "../manoj.jpeg",
    description:
      "Leading marketing planning and campaigns that help introduce Veenuts to more people.",
    
  },
  {
    name: "Suman Kushwaha",
    role: "Brand Manager",
    image: "../sumankush.jpeg",
    description:
      "Shaping the brand's identity and digital presence through creative direction and consistent communication.",
    
  },
  {
    name: "Vikram Kumar",
    role: "Marketing Coordinator",
    image: "../vikram.jpeg",
    description:
      "Coordinating marketing activities and helping keep campaigns and communication moving smoothly.",
    
  },
  {
    name: "Suman Kumar",
    role: "Marketing Associate",
    image: "sumanK.jpg",
    description:
      "Supporting outreach, audience engagement and the execution of marketing initiatives.",
    
  },
  
];

const TeamSection = () => {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const scrollToMember = (index) => {
    if (!trackRef.current) return;

    const safeIndex = Math.max(
      0,
      Math.min(index, teamMembers.length - 1)
    );

    setActiveIndex(safeIndex);

    trackRef.current.scrollTo({
      left: safeIndex * trackRef.current.clientWidth,
      behavior: "smooth",
    });
  };

  const handleScroll = () => {
    if (!trackRef.current) return;

    const width = trackRef.current.clientWidth;
    if (!width) return;

    const nextIndex = Math.round(
      trackRef.current.scrollLeft / width
    );

    setActiveIndex((current) =>
      current === nextIndex ? current : nextIndex
    );
  };

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setActiveIndex((current) => {
        const next = (current + 1) % teamMembers.length;

        trackRef.current?.scrollTo({
          left: next * trackRef.current.clientWidth,
          behavior: "smooth",
        });

        return next;
      });
    }, 5500);

    return () => clearInterval(timer);
  }, [isPaused]);

  const previousMember = () => {
    scrollToMember(
      activeIndex === 0
        ? teamMembers.length - 1
        : activeIndex - 1
    );
  };

  const nextMember = () => {
    scrollToMember((activeIndex + 1) % teamMembers.length);
  };

  return (
    <section className="team-gallery-section" id="team">
      <div className="team-gallery-container">

        <div className="team-gallery-heading">
          <div>
            <h3 className="team-eyebrow">
              THE PEOPLE BEHIND THE BRAND
            </h3>

            <h2>
              People make the
              <br />
              <span>difference.</span>
            </h2>
          </div>

          <p>
            Behind every idea, every milestone and every
            achievement, there are people who make it happen.
            Get to know the team behind Veenuts.
          </p>
        </div>

        <div
          className="team-gallery-stage"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsPaused(false);
            }
          }}
        >
          <div
            className="team-gallery-track"
            ref={trackRef}
            onScroll={handleScroll}
            aria-label="Veenuts team members"
          >
            {teamMembers.map((member, index) => (
              <article
                className={`team-gallery-slide ${
                  activeIndex === index ? "is-active" : ""
                }`}
                key={member.number}
              >
                <div className="team-stage-top">
                  <span>VEENUTS / OUR TEAM</span>
                  
                </div>

                <div className="team-profile-layout">
                  <div className="team-gallery-image">
                    <div className="team-image-frame">
                      <img
                        src={member.image}
                        alt={`Portrait of ${member.name}`}
                        loading={index === 0 ? "eager" : "lazy"}
                      />
                    </div>
                    <span className="team-image-caption">
                      THE PEOPLE BEHIND THE JOURNEY
                    </span>
                  </div>

                  <div className="team-gallery-copy">
                    

                    <span className="team-member-role">
                      {member.role}
                    </span>

                    <h3>{member.name}</h3>

                    <div className="team-copy-divider"></div>

                    <p>{member.description}</p>

                    <span className="team-copy-signature">
                      VEENUTS
                    </span>
                  </div>
                </div>

                <div className="team-stage-bottom">
                  <span>ONE TEAM. ONE VISION.</span>
                  <span>EST. IN INDIA</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="team-gallery-controls">
          <div className="team-gallery-progress">
            {teamMembers.map((member, index) => (
              <button
                key={member.number}
                className={`team-progress-item ${
                  activeIndex === index ? "active" : ""
                }`}
                onClick={() => scrollToMember(index)}
                aria-label={`Show ${member.name}`}
                aria-current={
                  activeIndex === index ? "true" : undefined
                }
              />
            ))}
          </div>

          <div className="team-gallery-navigation">
            <span className="team-counter">
              {String(activeIndex + 1).padStart(2, "0")}
              <span> / 08</span>
            </span>

            <button
              className="team-nav-button"
              onClick={previousMember}
              aria-label="Previous member"
            >
              &#8592;
            </button>

            <button
              className="team-nav-button"
              onClick={nextMember}
              aria-label="Next member"
            >
              &#8594;
            </button>
          </div>
        </div>

        <p className="team-gallery-footer">
          One team. One vision. A journey together.
        </p>

      </div>
    </section>
  );
};

export default TeamSection;
