import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Headphones,
  Instagram,
  LockKeyhole,
  Menu,
  Mic,
  Pencil,
  Sparkles,
  Star,
  Twitter,
  X,
  Volume2,
  Youtube,
  Linkedin,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import monkImage from "@/assets/vaksudha-monk.png.asset.json";
import { courseLanguages, getAdjacentLanguage, type CourseLanguage } from "./content";

type DialogInfo = { title: string; message: string };

const previewMessage =
  "This is a Vaksudha preview. Account access and course enrollment are not connected yet.";

export function LandingPage() {
  const [activeLanguage, setActiveLanguage] = useState<CourseLanguage>("German");
  const [dialog, setDialog] = useState<DialogInfo | null>(null);
  const closeDialogRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!dialog) return;

    closeDialogRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDialog(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [dialog]);

  const openDialog = (title: string, message = previewMessage) => setDialog({ title, message });

  return (
    <div className="vaksudha-page" id="top">
      <Header
        activeLanguage={activeLanguage}
        onLanguageSelect={setActiveLanguage}
        onOpenDialog={openDialog}
      />

      <main>
        <Hero onOpenDialog={openDialog} />
        <LanguageSelector activeLanguage={activeLanguage} onSelect={setActiveLanguage} />
        <Benefits />
        <StorySection />
        <SkillsSection />
        <JourneySection />
        <AppShowcase />
        <ClosingCallToAction />
      </main>

      <Footer activeLanguage={activeLanguage} onLanguageSelect={setActiveLanguage} onOpenDialog={openDialog} />
      <HelpWidget />

      {dialog ? (
        <div
          className="dialog-scrim"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) setDialog(null);
          }}
        >
          <div className="preview-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
            <Button
              ref={closeDialogRef}
              type="button"
              variant="ghost"
              size="icon"
              className="dialog-close"
              aria-label="Close notice"
              onClick={() => setDialog(null)}
            >
              <X aria-hidden="true" />
            </Button>
            <span className="dialog-sparkle" aria-hidden="true">
              <Sparkles />
            </span>
            <h2 id="dialog-title">{dialog.title}</h2>
            <p>{dialog.message}</p>
            <Button type="button" className="dialog-confirm" onClick={() => setDialog(null)}>
              Got it
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

type HeaderProps = {
  activeLanguage: CourseLanguage;
  onLanguageSelect: (language: CourseLanguage) => void;
  onOpenDialog: (title: string, message?: string) => void;
};

function Header({ activeLanguage, onLanguageSelect, onOpenDialog }: HeaderProps) {
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const selectCourse = (language: CourseLanguage) => {
    onLanguageSelect(language);
    setCoursesOpen(false);
    setMobileOpen(false);
  };

  return (
    <header className="site-header">
      <div className="header-inner section-shell">
        <a className="brand-lockup" href="#top" aria-label="Vaksudha home">
          <BrandMark />
          <span>VAKSUDHA</span>
        </a>

        <nav className="desktop-navigation" aria-label="Main navigation">
          <div className="courses-control">
            <Button
              type="button"
              variant="ghost"
              className="nav-button courses-toggle"
              aria-expanded={coursesOpen}
              aria-controls="courses-menu"
              onClick={() => setCoursesOpen((open) => !open)}
            >
              Courses <ChevronDown aria-hidden="true" className={coursesOpen ? "chevron-up" : ""} />
            </Button>
            {coursesOpen ? (
              <div className="courses-menu" id="courses-menu">
                <p className="menu-caption">Choose a language</p>
                {courseLanguages.map((language) => (
                  <a
                    href="#languages"
                    key={language.name}
                    className={activeLanguage === language.name ? "course-link is-selected" : "course-link"}
                    onClick={() => selectCourse(language.name)}
                  >
                    <span>{language.name}</span>
                    {activeLanguage === language.name ? <Check aria-hidden="true" /> : null}
                  </a>
                ))}
              </div>
            ) : null}
          </div>
          <a className="nav-link" href="#how-it-works">
            How it works
          </a>
          <a className="nav-link" href="#why-vaksudha">
            Why Vaksudha
          </a>
          <Button
            type="button"
            variant="ghost"
            className="nav-button"
            onClick={() => onOpenDialog("For educators", "Educator resources are coming soon.")}
          >
            For educators
          </Button>
          <Button
            type="button"
            variant="outline"
            className="login-button"
            onClick={() => onOpenDialog("Welcome back", previewMessage)}
          >
            Log in
          </Button>
        </nav>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="mobile-menu-toggle"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>

      {mobileOpen ? (
        <nav className="mobile-navigation" id="mobile-navigation" aria-label="Mobile navigation">
          <div className="mobile-courses">
            <span>Courses</span>
            <div className="mobile-course-list">
              {courseLanguages.map((language) => (
                <a
                  href="#languages"
                  key={language.name}
                  aria-current={activeLanguage === language.name ? "true" : undefined}
                  onClick={() => selectCourse(language.name)}
                >
                  {language.name}
                </a>
              ))}
            </div>
          </div>
          <a href="#how-it-works" onClick={() => setMobileOpen(false)}>
            How it works
          </a>
          <a href="#why-vaksudha" onClick={() => setMobileOpen(false)}>
            Why Vaksudha
          </a>
          <Button
            type="button"
            variant="ghost"
            className="mobile-nav-action"
            onClick={() => {
              setMobileOpen(false);
              onOpenDialog("For educators", "Educator resources are coming soon.");
            }}
          >
            For educators
          </Button>
          <Button
            type="button"
            variant="outline"
            className="mobile-login"
            onClick={() => {
              setMobileOpen(false);
              onOpenDialog("Welcome back", previewMessage);
            }}
          >
            Log in
          </Button>
        </nav>
      ) : null}
    </header>
  );
}

function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 48 48" aria-hidden="true">
      <path d="M24 2 31 18 46 8 34 24 46 40 29 31 24 46 19 31 2 40 14 24 2 8 17 18Z" className="mark-plum" />
      <path d="m24 2 7 16-7 6-7-6Z" className="mark-gold" />
      <path d="m46 40-17-9-5-7 10 0Z" className="mark-gold" />
      <path d="M2 8 17 18l7 6-10 0Z" className="mark-gold" />
    </svg>
  );
}

function Hero({ onOpenDialog }: { onOpenDialog: (title: string, message?: string) => void }) {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="hero-inner section-shell">
        <div className="hero-artwork">
          <div className="hero-skyline" aria-hidden="true">
            <span className="mountain mountain-far" />
            <span className="mountain mountain-near" />
            <span className="cloud cloud-left" />
            <span className="cloud cloud-right" />
            <div className="monastery">
              <span className="monastery-roof" />
              <span className="monastery-body" />
              <span className="monastery-door" />
              <span className="prayer-flag" />
            </div>
          </div>
          <span className="hero-speech bubble-hello">Hello!</span>
          <span className="hero-speech bubble-hallo">Hallo!</span>
          <span className="hero-speech bubble-hola">¡Hola!</span>
          <span className="hero-speech bubble-korean">안녕하세요!</span>
          <span className="hero-speech bubble-japanese">こんにちは!</span>
          <span className="hero-sparkle sparkle-one" aria-hidden="true">
            <Sparkles />
          </span>
          <span className="hero-sparkle sparkle-two" aria-hidden="true">
            <Star />
          </span>
          <img className="hero-monk" src={monkImage.url} alt="The smiling Vaksudha monk welcoming you to learn" />
          <div className="hero-artwork-caption">
            <span className="caption-dot" />
            <span>Say hello to a new language</span>
          </div>
        </div>

        <div className="hero-copy hero-enter">
          <p className="eyebrow hero-eyebrow">
            <Sparkles aria-hidden="true" /> Five languages. One joyful path.
          </p>
          <h1 id="hero-title">
            Learn languages.
            <span>Connect with</span>
            <span>the world.</span>
          </h1>
          <p className="hero-description">
            Build real communication skills in German, Spanish, Korean, English, and Japanese.
          </p>
          <div className="hero-actions">
            <Button asChild size="lg" className="hero-primary-action">
              <a href="#languages">
                Get started <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="lg"
              className="hero-secondary-action"
              onClick={() => onOpenDialog("Welcome back", previewMessage)}
            >
              I already have an account
            </Button>
          </div>
          <p className="hero-footnote">
            <span className="footnote-avatars" aria-hidden="true">
              <span>G</span>
              <span>あ</span>
              <span>¡</span>
            </span>
            A little practice, a lot of possibility.
          </p>
        </div>
      </div>
    </section>
  );
}

type LanguageSelectorProps = {
  activeLanguage: CourseLanguage;
  onSelect: (language: CourseLanguage) => void;
};

function LanguageSelector({ activeLanguage, onSelect }: LanguageSelectorProps) {
  return (
    <section className="language-section" id="languages" aria-labelledby="languages-heading">
      <div className="language-inner section-shell">
        <div className="language-heading">
          <p className="eyebrow">Pick your first word</p>
          <h2 id="languages-heading">Choose a language</h2>
        </div>
        <div className="language-carousel">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="carousel-arrow"
            aria-label="Previous language"
            onClick={() => onSelect(getAdjacentLanguage(activeLanguage, -1))}
          >
            <ChevronLeft aria-hidden="true" />
          </Button>
          <div className="language-track" role="group" aria-label="Available courses">
            {courseLanguages.map((language) => (
              <Button
                type="button"
                variant="ghost"
                className={
                  activeLanguage === language.name ? "language-option is-active" : "language-option"
                }
                key={language.name}
                aria-pressed={activeLanguage === language.name}
                onClick={() => onSelect(language.name)}
              >
                <FlagMark country={language.country} />
                <span>{language.name}</span>
                {activeLanguage === language.name ? <span className="language-active-dot" /> : null}
              </Button>
            ))}
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="carousel-arrow"
            aria-label="Next language"
            onClick={() => onSelect(getAdjacentLanguage(activeLanguage, 1))}
          >
            <ChevronRight aria-hidden="true" />
          </Button>
        </div>
        <p className="language-status" aria-live="polite">
          {activeLanguage} selected
        </p>
      </div>
    </section>
  );
}

function FlagMark({ country }: { country: string }) {
  if (country === "Germany") {
    return (
      <svg className="flag-mark" viewBox="0 0 60 40" aria-label="Flag of Germany" role="img">
        <rect width="60" height="13.34" fill="var(--flag-ink)" />
        <rect y="13.33" width="60" height="13.34" fill="var(--flag-red)" />
        <rect y="26.66" width="60" height="13.34" fill="var(--flag-gold)" />
      </svg>
    );
  }
  if (country === "Spain") {
    return (
      <svg className="flag-mark" viewBox="0 0 60 40" aria-label="Flag of Spain" role="img">
        <rect width="60" height="10" fill="var(--flag-red)" />
        <rect y="10" width="60" height="20" fill="var(--flag-gold)" />
        <rect y="30" width="60" height="10" fill="var(--flag-red)" />
        <circle cx="20" cy="20" r="3" fill="var(--flag-red-deep)" />
      </svg>
    );
  }
  if (country === "South Korea") {
    return (
      <svg className="flag-mark" viewBox="0 0 60 40" aria-label="Flag of South Korea" role="img">
        <rect width="60" height="40" fill="var(--flag-paper)" />
        <path d="M19 20a11 11 0 0 1 22 0 5.5 5.5 0 0 1-11 0 5.5 5.5 0 0 0-11 0Z" fill="var(--flag-red)" />
        <path d="M41 20a11 11 0 0 1-22 0 5.5 5.5 0 0 1 11 0 5.5 5.5 0 0 0 11 0Z" fill="var(--flag-blue)" />
        <path d="M8 7h10M8 10h10M42 30h10M42 33h10" stroke="var(--flag-ink)" strokeWidth="2" />
      </svg>
    );
  }
  if (country === "United Kingdom") {
    return (
      <svg className="flag-mark" viewBox="0 0 60 40" aria-label="Flag of the United Kingdom" role="img">
        <rect width="60" height="40" fill="var(--flag-blue)" />
        <path d="M0 0 60 40M60 0 0 40" stroke="var(--flag-paper)" strokeWidth="9" />
        <path d="M0 0 60 40M60 0 0 40" stroke="var(--flag-red)" strokeWidth="3" />
        <path d="M30 0v40M0 20h60" stroke="var(--flag-paper)" strokeWidth="14" />
        <path d="M30 0v40M0 20h60" stroke="var(--flag-red)" strokeWidth="7" />
      </svg>
    );
  }
  return (
    <svg className="flag-mark" viewBox="0 0 60 40" aria-label="Flag of Japan" role="img">
      <rect width="60" height="40" fill="var(--flag-paper)" />
      <circle cx="30" cy="20" r="9" fill="var(--flag-red)" />
    </svg>
  );
}

function Benefits() {
  const benefits = [
    {
      icon: <Sparkles aria-hidden="true" />,
      title: "Bite-sized lessons",
      body: "Learn at your own pace, a little every day.",
      number: "01",
    },
    {
      icon: <BookOpen aria-hidden="true" />,
      title: "Real-life practice",
      body: "Build skills you can actually use.",
      number: "02",
    },
    {
      icon: <Star aria-hidden="true" />,
      title: "Track your progress",
      body: "Stay motivated and grow daily.",
      number: "03",
    },
  ];

  return (
    <section className="benefits-section" id="why-vaksudha" aria-labelledby="benefits-heading">
      <div className="section-shell">
        <Reveal className="section-heading centered-heading">
          <p className="eyebrow">Small steps, real momentum</p>
          <h2 id="benefits-heading">
            Bite-sized lessons.
            <span>Learn anytime, anywhere.</span>
          </h2>
        </Reveal>
        <div className="benefit-grid">
          {benefits.map((benefit, index) => (
            <Reveal className="benefit-reveal" key={benefit.number}>
              <article className={`benefit-item benefit-item-${index + 1}`}>
                <span className="benefit-number">{benefit.number}</span>
                <span className="benefit-icon">{benefit.icon}</span>
                <h3>{benefit.title}</h3>
                <p>{benefit.body}</p>
                <span className="benefit-rule" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function StorySection() {
  return (
    <section className="story-section section-shell" id="stories" aria-labelledby="stories-heading">
      <Reveal className="story-copy">
        <p className="eyebrow">A new world in every story</p>
        <h2 id="stories-heading">Learn through stories</h2>
        <p className="section-description">
          Build your language skills with engaging stories and real-life conversations.
        </p>
        <a className="text-link" href="#how-it-works">
          Find your learning path <ArrowRight aria-hidden="true" />
        </a>
      </Reveal>
      <Reveal className="story-visual-reveal">
        <div className="story-visual scene-frame">
          <div className="story-sky" aria-hidden="true">
            <span className="scene-mountain scene-mountain-back" />
            <span className="scene-mountain scene-mountain-front" />
            <span className="scene-tree scene-tree-left" />
            <span className="scene-tree scene-tree-right" />
            <span className="scene-temple" />
          </div>
          <div className="student-figure" aria-hidden="true">
            <span className="student-head" />
            <span className="student-body" />
            <span className="student-pack" />
          </div>
          <img className="story-monk" src={monkImage.url} alt="The Vaksudha monk sharing a story with a learner" />
          <span className="conversation-bubble">¡Hola!</span>
          <span className="story-ground" aria-hidden="true" />
        </div>
      </Reveal>
    </section>
  );
}

function SkillsSection() {
  const skills = [
    { name: "Reading", icon: <BookOpen aria-hidden="true" /> },
    { name: "Listening", icon: <Headphones aria-hidden="true" /> },
    { name: "Writing", icon: <Pencil aria-hidden="true" /> },
    { name: "Speaking", icon: <Mic aria-hidden="true" /> },
  ];

  return (
    <section className="skills-section section-shell" aria-labelledby="skills-heading">
      <Reveal className="skills-visual-reveal">
        <div className="skills-visual scene-frame">
          <span className="skills-sun" aria-hidden="true" />
          <div className="headphone-arc" aria-hidden="true">
            <span />
            <span />
          </div>
          <img className="skills-monk" src={monkImage.url} alt="The Vaksudha monk practicing with headphones" />
          <div className="waveform" aria-hidden="true">
            {[16, 25, 34, 20, 42, 27, 38, 18, 30, 22, 36, 16].map((height, index) => (
              <span key={index} style={{ "--wave-height": `${height}px` } as React.CSSProperties} />
            ))}
          </div>
          <span className="sound-note sound-note-one">hola</span>
          <span className="sound-note sound-note-two">listen</span>
        </div>
      </Reveal>
      <Reveal className="skills-copy">
        <p className="eyebrow">Practice every kind of conversation</p>
        <h2 id="skills-heading">
          Read. Listen.
          <span>Write. Speak.</span>
        </h2>
        <p className="section-description">
          Practice all the key skills you need — from understanding and reading to writing and confidently speaking.
        </p>
        <div className="skill-list">
          {skills.map((skill) => (
            <span className="skill-chip" key={skill.name}>
              {skill.icon}
              {skill.name}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function JourneySection() {
  const steps = [
    { title: "First words", detail: "Start with a hello", status: "complete" },
    { title: "Everyday phrases", detail: "Make it part of your day", status: "complete" },
    { title: "Little conversations", detail: "Put your words together", status: "complete" },
    { title: "Stories & practice", detail: "Keep finding your voice", status: "open" },
    { title: "Real conversations", detail: "A new summit to reach", status: "locked" },
  ] as const;

  return (
    <section className="journey-section section-shell" id="how-it-works" aria-labelledby="journey-heading">
      <Reveal className="journey-copy">
        <p className="eyebrow">A path that grows with you</p>
        <h2 id="journey-heading">Grow one lesson at a time</h2>
        <p className="section-description">
          Follow a clear, step-by-step path across all five languages, from basics to real conversations.
        </p>
        <a className="text-link" href="#languages">
          Choose your language <ArrowRight aria-hidden="true" />
        </a>
      </Reveal>
      <Reveal className="journey-visual-reveal">
        <div className="journey-visual">
          <div className="journey-landscape" aria-hidden="true">
            <span className="journey-peak journey-peak-back" />
            <span className="journey-peak journey-peak-front" />
            <span className="journey-temple" />
          </div>
          <div className="journey-path" aria-hidden="true" />
          <ol className="journey-steps">
            {steps.map((step, index) => (
              <li className={`journey-step journey-step-${index + 1} is-${step.status}`} key={step.title}>
                <span className="journey-checkpoint" aria-hidden="true">
                  {step.status === "complete" ? <Check /> : step.status === "locked" ? <LockKeyhole /> : <Star />}
                </span>
                <span className="journey-step-copy">
                  <strong>{step.title}</strong>
                  <small>{step.detail}</small>
                </span>
              </li>
            ))}
          </ol>
          <img className="journey-monk" src={monkImage.url} alt="The Vaksudha monk celebrating progress along a learning path" />
          <span className="journey-sparkle" aria-hidden="true">
            <Sparkles />
          </span>
        </div>
      </Reveal>
    </section>
  );
}

function AppShowcase() {
  return (
    <section className="app-showcase" aria-labelledby="app-heading">
      <div className="app-showcase-inner section-shell">
        <Reveal className="phone-pair-reveal">
          <div className="phone-pair" aria-label="Preview of Vaksudha mobile learning screens">
            <PhoneProgress />
            <PhoneExercise />
          </div>
        </Reveal>
        <Reveal className="app-copy">
          <p className="eyebrow app-eyebrow">Your learning, wherever you go</p>
          <h2 id="app-heading">Learn on the go</h2>
          <p className="app-description">
            Take Vaksudha with you anywhere.
            <span>Practice a little, achieve a lot.</span>
          </p>
          <div className="store-badges" aria-label="Mobile apps coming soon">
            <div className="store-badge">
              <span className="store-badge-caption">Coming soon to</span>
              <strong>App Store</strong>
            </div>
            <div className="store-badge">
              <span className="store-badge-caption">Coming soon to</span>
              <strong>Google Play</strong>
            </div>
          </div>
          <span className="app-note">Mobile apps are in the works</span>
        </Reveal>
      </div>
      <div className="prayer-flags" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
    </section>
  );
}

function PhoneProgress() {
  return (
    <div className="phone phone-back" aria-label="Sample language progress screen">
      <div className="phone-frame">
        <span className="phone-speaker" />
        <div className="phone-screen">
          <div className="phone-status"><span>9:41</span><span>•••</span></div>
          <div className="phone-brand">VAKSUDHA <Sparkles aria-hidden="true" /></div>
          <div className="phone-greeting">Good morning, friend.</div>
          <div className="phone-course-row"><FlagMark country="Germany" /><strong>German</strong><span>Change</span></div>
          <div className="phone-progress-block">
            <div className="phone-progress-title"><strong>Your journey</strong><span>4 / 8</span></div>
            <div className="phone-progress-track"><span /></div>
            <div className="phone-milestones"><span /><span /><span /><span /></div>
          </div>
          <div className="phone-lesson-heading">Today’s lesson</div>
          <div className="phone-lesson-row">
            <span className="phone-lesson-icon"><BookOpen aria-hidden="true" /></span>
            <span><strong>First greetings</strong><small>5 min · Beginner</small></span>
            <ArrowRight aria-hidden="true" />
          </div>
          <div className="phone-mascot-mini"><img src={monkImage.url} alt="" /></div>
          <div className="phone-bottom-nav"><span className="is-current" /><span /><span /><span /></div>
        </div>
      </div>
    </div>
  );
}

function PhoneExercise() {
  return (
    <div className="phone phone-front" aria-label="Sample interactive German exercise screen">
      <div className="phone-frame">
        <span className="phone-speaker" />
        <div className="phone-screen">
          <div className="phone-status"><span>9:41</span><span>•••</span></div>
          <div className="exercise-topline"><ChevronLeft aria-hidden="true" /><span>Lesson 02</span><span>3 / 5</span></div>
          <div className="exercise-progress"><span /></div>
          <p className="exercise-prompt">Choose the right meaning</p>
          <div className="exercise-word">Guten Morgen</div>
          <div className="exercise-word-hint"><Volume2 aria-hidden="true" /> Listen again</div>
          <div className="exercise-options">
            <span>Good night</span>
            <span className="is-correct"><Check aria-hidden="true" /> Good morning</span>
            <span>See you later</span>
          </div>
          <div className="exercise-feedback"><Check aria-hidden="true" /><span><strong>That’s right!</strong><small>Guten Morgen means good morning.</small></span></div>
          <div className="exercise-continue">Continue</div>
        </div>
      </div>
    </div>
  );
}

function ClosingCallToAction() {
  return (
    <section className="closing-section" aria-labelledby="closing-heading">
      <div className="closing-inner section-shell">
        <Reveal className="closing-copy">
          <p className="eyebrow">The next word is yours</p>
          <h2 id="closing-heading">Your journey begins with a word.</h2>
          <p>Five languages. One joyful adventure.</p>
          <Button asChild size="lg" className="closing-action">
            <a href="#languages">Start learning <ArrowRight aria-hidden="true" /></a>
          </Button>
        </Reveal>
        <Reveal className="closing-art-reveal">
          <div className="closing-art">
            <span className="closing-mountain" aria-hidden="true" />
            <span className="closing-cloud" aria-hidden="true" />
            <img src={monkImage.url} alt="The Vaksudha monk cheering you on" />
            <span className="closing-sparkle" aria-hidden="true"><Sparkles /></span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

type FooterProps = HeaderProps;

function Footer({ activeLanguage, onLanguageSelect, onOpenDialog }: FooterProps) {
  const linkMessage = "This part of the Vaksudha site is coming soon.";

  return (
    <footer className="site-footer">
      <div className="footer-main section-shell">
        <div className="footer-brand-column">
          <a className="brand-lockup footer-brand" href="#top" aria-label="Vaksudha home">
            <BrandMark />
            <span>VAKSUDHA</span>
          </a>
          <p>
            A language learning platform that helps you build real communication skills through fun, effective, and guided practice.
          </p>
          <div className="social-links" aria-label="Social media">
            <Button type="button" variant="ghost" size="icon" aria-label="YouTube" onClick={() => onOpenDialog("Vaksudha on YouTube", "Official social links will be shared here when they launch.")}><Youtube aria-hidden="true" /></Button>
            <Button type="button" variant="ghost" size="icon" aria-label="Instagram" onClick={() => onOpenDialog("Vaksudha on Instagram", "Official social links will be shared here when they launch.")}><Instagram aria-hidden="true" /></Button>
            <Button type="button" variant="ghost" size="icon" aria-label="LinkedIn" onClick={() => onOpenDialog("Vaksudha on LinkedIn", "Official social links will be shared here when they launch.")}><Linkedin aria-hidden="true" /></Button>
            <Button type="button" variant="ghost" size="icon" aria-label="X" onClick={() => onOpenDialog("Vaksudha on X", "Official social links will be shared here when they launch.")}><Twitter aria-hidden="true" /></Button>
          </div>
        </div>
        <FooterColumn
          title="Courses"
          links={courseLanguages.map((language) => ({
            label: language.name,
            href: "#languages",
            onClick: () => onLanguageSelect(language.name),
          }))}
        />
        <FooterColumn title="Company" links={[
          { label: "About us", onClick: () => onOpenDialog("About Vaksudha", linkMessage) },
          { label: "Careers", onClick: () => onOpenDialog("Careers", linkMessage) },
          { label: "Contact", onClick: () => onOpenDialog("Contact Vaksudha", linkMessage) },
        ]} />
        <FooterColumn title="Resources" links={[
          { label: "Help center", onClick: () => onOpenDialog("Help center", linkMessage) },
          { label: "Blog", onClick: () => onOpenDialog("Vaksudha blog", linkMessage) },
          { label: "For educators", onClick: () => onOpenDialog("For educators", "Educator resources are coming soon.") },
        ]} />
        <FooterColumn title="Legal" links={[
          { label: "Terms of service", onClick: () => onOpenDialog("Terms of service", linkMessage) },
          { label: "Privacy policy", onClick: () => onOpenDialog("Privacy policy", linkMessage) },
          { label: "Cookie policy", onClick: () => onOpenDialog("Cookie policy", linkMessage) },
        ]} />
      </div>
      <div className="footer-bottom section-shell">
        <p>© 2026 VAKSUDHA. Made for curious minds.</p>
        <label className="site-language-select">
          <span>Website language</span>
          <select aria-label="Website language" defaultValue="English">
            <option>English</option>
            <option disabled>हिन्दी · Coming soon</option>
          </select>
        </label>
        <p className="footer-course-status">Course preview: {activeLanguage}</p>
      </div>
    </footer>
  );
}

type FooterLink = { label: string; href?: string; onClick?: () => void };

function FooterColumn({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div className="footer-column">
      <h3>{title}</h3>
      <ul>
        {links.map((link) => (
          <li key={link.label}>
            {link.href ? (
              <a href={link.href} onClick={link.onClick}>{link.label}</a>
            ) : (
              <Button type="button" variant="ghost" className="footer-link-button" onClick={link.onClick}>
                {link.label}
              </Button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function HelpWidget() {
  const [open, setOpen] = useState(false);
  return (
    <div className="help-widget">
      {open ? (
        <div className="help-popover" id="help-panel" role="region" aria-label="Vaksudha help">
          <div className="help-popover-heading">
            <span className="help-icon"><CircleHelp aria-hidden="true" /></span>
            <div><strong>Need a hand?</strong><small>Vaksudha guide</small></div>
            <Button type="button" variant="ghost" size="icon" aria-label="Close help" onClick={() => setOpen(false)}><X aria-hidden="true" /></Button>
          </div>
          <p>Choose a language to explore the learning preview. A guided help center is on its way.</p>
          <a href="#languages" onClick={() => setOpen(false)}>Explore courses <ArrowRight aria-hidden="true" /></a>
        </div>
      ) : null}
      <Button
        type="button"
        variant="default"
        size="icon"
        className="help-trigger"
        aria-label={open ? "Close help panel" : "Open help panel"}
        aria-expanded={open}
        aria-controls="help-panel"
        onClick={() => setOpen((isOpen) => !isOpen)}
      >
        {open ? <X aria-hidden="true" /> : <CircleHelp aria-hidden="true" />}
      </Button>
    </div>
  );
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window)) {
      setReady(true);
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14 },
    );
    setReady(true);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const revealState = !ready || visible ? "is-visible" : "";
  return <div ref={ref} className={`reveal ${revealState} ${className}`}>{children}</div>;
}

function PhoneStatus({ children }: { children: ReactNode }) {
  return <span className="phone-label">{children}</span>;
}