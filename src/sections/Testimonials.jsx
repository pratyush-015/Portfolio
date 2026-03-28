import { achievements } from "../constants";
import TitleHeader from "../components/TitleHeader";

const Testimonials = () => {
  return (
    <section id="achievements" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="Achievements & Leadership"
          sub="🏆 Hackathons, rankings, and highlights"
        />

        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5 mt-16">
          {achievements.map((item, index) => (
            <div
              key={index}
              className="relative rounded-xl p-5 border border-white/10 bg-white/5
                         backdrop-blur-sm transition-all duration-300"
              style={{ boxShadow: "0 0 0 0 transparent" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 0 22px 3px ${item.color}45`;
                e.currentTarget.style.borderColor = `${item.color}60`;
                e.currentTarget.style.background = `${item.color}0d`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "0 0 0 0 transparent";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                e.currentTarget.style.background = "rgba(255,255,255,0.05)";
              }}
            >
              {/* Colored top accent bar */}
              <div
                className="absolute top-0 left-0 right-0 h-1 rounded-t-xl"
                style={{ backgroundColor: item.color }}
              />

              {/* Type badge + year */}
              <div className="flex items-center justify-between mt-1 mb-4">
                <span
                  className="text-xs px-2 py-1 rounded-full font-medium capitalize"
                  style={{
                    backgroundColor: `${item.color}20`,
                    color: item.color,
                    border: `1px solid ${item.color}40`,
                  }}
                >
                  {item.type}
                </span>
                <span className="text-xs text-white-50">{item.year}</span>
              </div>

              {/* Icon + content */}
              <div className="flex items-start gap-3">
                <span className="text-3xl mt-0.5">{item.icon}</span>
                <div>
                  <p className="font-bold text-white">{item.title}</p>
                  <p className="text-white-50 text-sm mt-1">{item.subtitle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;