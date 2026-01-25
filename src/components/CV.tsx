import { MapPin, Mail, Briefcase, GraduationCap, Code, Lightbulb, Target, User, Github, Calendar } from "lucide-react";

const CV = () => {
  return (
    <div className="min-h-screen bg-background py-8 px-4 sm:py-12 print:py-0 print:px-0 print:min-h-0">
      <div className="max-w-[850px] mx-auto cv-container">
        {/* CV Container */}
        <div className="bg-card rounded-xl shadow-[var(--shadow-card)] border border-border overflow-hidden cv-card">
          
          {/* Header */}
          <header className="bg-primary text-primary-foreground px-6 sm:px-8 py-6 cv-header">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-0.5">
                  Snothando Mangaliso
                </h1>
                <p className="text-primary-foreground/80 text-base font-medium">
                  Application Developer (Student)
                </p>
              </div>
              <div className="flex flex-col gap-1 text-sm text-primary-foreground/80">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5" />
                  <span>snothando.mangaliso@email.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Cape Town, South Africa</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Open to opportunities</span>
                </div>
              </div>
            </div>
          </header>

          {/* Content - Main Panel */}
          <div className="px-6 sm:px-8 py-5 sm:py-6 cv-content">
            
            {/* Profile Summary - Top of Panel */}
            <section className="cv-section">
              <h2 className="cv-section-title">
                <User className="w-4 h-4" />
                Profile
              </h2>
              <p className="text-foreground/80 text-sm leading-relaxed">
                I am an Application Development student with a growing foundation in programming, 
                databases, and web development. I have experience designing projects before development 
                through multimedia and UI/UX modules. I am eager to learn, improve my technical skills, 
                and gain real-world experience in application development.
              </p>
            </section>

            {/* Two Column Layout - Center Panel with BorderLayout style */}
            <div className="flex flex-col md:flex-row gap-6 cv-main-panel">
              
              {/* LEFT PANEL: Education, Technical Skills, Projects */}
              <div className="flex-1 md:flex-[2] space-y-5 cv-left-panel">
                
                {/* Education */}
                <section className="cv-section mb-0">
                  <h2 className="cv-section-title">
                    <GraduationCap className="w-4 h-4" />
                    Education
                  </h2>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      Diploma in Application Development
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">In Progress (2024–2026)</p>
                    <div>
                      <p className="text-xs font-medium text-foreground/70 mb-2">Relevant Modules:</p>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          "Application Development Foundation",
                          "Python Programming",
                          "MySQL",
                          "Project Development",
                          "Multimedia (UI/UX)"
                        ].map((module) => (
                          <span key={module} className="skill-tag">
                            {module}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>

                {/* Technical Skills */}
                <section className="cv-section mb-0">
                  <h2 className="cv-section-title">
                    <Code className="w-4 h-4" />
                    Technical Skills
                  </h2>
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs font-medium text-foreground/70 mb-1.5">Programming Languages</p>
                      <div className="flex flex-wrap gap-1.5">
                        {["Java", "Python", "JavaScript"].map((skill) => (
                          <span key={skill} className="skill-tag-accent">{skill}</span>
                        ))}
                        <span className="text-xs text-muted-foreground self-center ml-1">(basic to intermediate)</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-foreground/70 mb-1.5">Web Technologies</p>
                      <div className="flex flex-wrap gap-1.5">
                        {["HTML", "CSS", "JavaScript"].map((skill) => (
                          <span key={skill} className="skill-tag-accent">{skill}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-foreground/70 mb-1.5">Databases & Tools</p>
                      <div className="flex flex-wrap gap-1.5">
                        {["MySQL", "Git", "GitHub", "NetBeans", "IntelliJ IDEA"].map((skill) => (
                          <span key={skill} className="skill-tag-accent">{skill}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-foreground/70 mb-1.5">Concepts</p>
                      <div className="flex flex-wrap gap-1.5">
                        {["Object-Oriented Programming", "Data Structures"].map((skill) => (
                          <span key={skill} className="skill-tag">{skill}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>

                {/* Projects */}
                <section className="cv-section mb-0">
                  <h2 className="cv-section-title">
                    <Briefcase className="w-4 h-4" />
                    Projects
                  </h2>
                  <p className="text-foreground/80 text-sm leading-relaxed">
                    Academic and personal projects completed during studies, focusing on application logic, 
                    basic database usage, and simple user interfaces. Projects demonstrate problem-solving 
                    and learning progress rather than advanced features.
                  </p>
                </section>

              </div>

              {/* RIGHT PANEL: Design & Planning, Soft Skills, Looking For */}
              <div className="md:flex-1 space-y-5 md:border-l md:border-border md:pl-6 cv-right-panel">
                
                {/* Design & Planning */}
                <section className="cv-section mb-0">
                  <h2 className="cv-section-title">
                    <Lightbulb className="w-4 h-4" />
                    Design & Planning
                  </h2>
                  <ul className="space-y-1.5 text-sm text-foreground/80">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                      Basic UI/UX design
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                      Wireframing
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                      Project planning
                    </li>
                  </ul>
                </section>

                {/* Soft Skills */}
                <section className="cv-section mb-0">
                  <h2 className="cv-section-title">
                    <User className="w-4 h-4" />
                    Soft Skills
                  </h2>
                  <ul className="space-y-1.5 text-sm text-foreground/80">
                    {[
                      "Willingness to learn",
                      "Problem solving",
                      "Teamwork",
                      "Communication",
                      "Time management",
                      "Adaptability",
                      "Attention to detail"
                    ].map((skill) => (
                      <li key={skill} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40 mt-1.5 shrink-0" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Looking For */}
                <section className="cv-section mb-0">
                  <h2 className="cv-section-title">
                    <Briefcase className="w-4 h-4" />
                    Looking For
                  </h2>
                  <div className="flex flex-wrap gap-1.5">
                    {["Internships", "Graduate Programs", "Entry-level Roles"].map((item) => (
                      <span key={item} className="skill-tag text-xs">
                        {item}
                      </span>
                    ))}
                  </div>
                </section>

              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM PANEL: Career Objective - Separate Panel */}
        <div className="bg-card rounded-xl shadow-[var(--shadow-card)] border border-border mt-4 px-6 sm:px-8 py-5 cv-objective-panel">
          <section>
            <h2 className="cv-section-title">
              <Target className="w-4 h-4" />
              Career Objective
            </h2>
            <p className="text-foreground/80 text-sm leading-relaxed">
              To secure an entry-level, internship, or graduate position in Application Development 
              where I can learn, grow, and contribute to real-world projects.
            </p>
          </section>
        </div>

        {/* Footer - Print button */}
        <div className="mt-6 text-center no-print">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Print CV
          </button>
        </div>
      </div>
    </div>
  );
};

export default CV;
