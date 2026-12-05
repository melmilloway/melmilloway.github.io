const speakingEvents = [
  "DevLearn 2026, Las Vegas, November 2026",
  "iSpring L&D Leadership Series, New York, September 2026",
  "Articuland 2026, Orlando, September 2026",
  "ATD 2026, May 2026",
  "CLO Exchange Austin, April 2026",
  "DevLearn 2025: From Product Roadmap to Prototype",
  "DevLearn 2025: Tracking Impact with xAPI and Articulate Rise",
  "Articuland 2025: Design AI Simulations",
  "ATD AI Intensive 2025: Using GenAI to Power Learning Design and Development",
  "ATD AI Intensive 2025: Design AI Simulations",
  "DevLearn 2024: AI Face Off: Solutions in the Spotlight",
  "DevLearn 2024: E-Learning Trends: Perspectives from the Articulate Community",
  "Adobe Learning World 2024: Empowering Learning Teams with UX in Instructional Design",
];

import Image from "next/image";
import Link from "next/link";
import AnimatedHeading from "./AnimatedHeading";

export default function SpeakingWriting() {
  return (
    <section
      id="speaking"
      className="py-24"
      aria-labelledby="speaking-heading"
    >
      <div className="max-w-[1400px] mx-auto px-6">
        <AnimatedHeading
          id="speaking-heading"
          className="font-serif text-ink text-[40px] leading-tight tracking-[-0.02em] mb-4"
        >
          Speaking & Writing
        </AnimatedHeading>

        <div className="grid md:grid-cols-3 gap-12">
          {/* The Book */}
          <div>
            <h3 className="font-serif text-ink text-[24px] tracking-[-0.01em] mb-4">
              My Book
            </h3>
            <a
              href="https://www.amazon.com/Getting-Unstuck-Learning-Design-Clarity/dp/1963392949"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-[200px] mb-5 no-underline transition-transform duration-200 hover:-translate-y-0.5"
            >
              <Image
                src="/images/book/getting-unstuck-cover.jpg"
                alt="Cover of Getting Unstuck in Learning Design: How to Create Clarity and Move Work Forward, by Melissa Milloway"
                width={600}
                height={900}
                className="w-full h-auto shadow-[0_6px_20px_rgba(26,24,20,0.18)]"
              />
            </a>
            <p className="font-serif italic text-ink text-[17px] mb-3 leading-snug">
              Getting Unstuck in Learning Design: How to Create Clarity and Move
              Work Forward
            </p>
            <p className="font-sans text-ink text-[15px] font-medium mb-3">
              Out February 1, 2027 from ATD, and open for pre-order now.
            </p>
            <p className="font-sans text-ink/80 text-[16px] leading-relaxed mb-4">
              Learning designers don&apos;t get a playbook. This book is the next
              best thing. A practical guide for the gray areas, unclear
              direction, changing priorities, and figuring out what to build
              when everyone tells you what they want but not what they need.
              Centered around stories from me and practitioners across the
              industry, with try-it activities you can apply the same day you
              read them.
            </p>
            <p className="font-sans italic text-muted text-[15px]">
              Follow along on{" "}
              <a
                href="https://linkedin.com/in/melmilloway"
                target="_blank"
                rel="noopener noreferrer"
                className="no-underline text-purple underline decoration-purple underline-offset-4 hover:text-purple-medium transition-colors not-italic"
              >
                LinkedIn
              </a>{" "}
              for updates on the release, or{" "}
              <a
                href="https://www.amazon.com/Getting-Unstuck-Learning-Design-Clarity/dp/1963392949"
                target="_blank"
                rel="noopener noreferrer"
                className="no-underline text-purple underline decoration-purple underline-offset-4 hover:text-purple-medium transition-colors not-italic"
              >
                preorder on Amazon
              </a>
              .
            </p>
          </div>

          {/* Speaking */}
          <div>
            <h3 className="font-serif text-ink text-[24px] tracking-[-0.01em] mb-4">
              Speaking
            </h3>
            <figure className="mb-5">
              <Image
                src="/images/speaking/clo-exchange-panel.jpg"
                alt="Mel Milloway speaking into a microphone on a panel at CLO Exchange, seated beside another panellist against a blue stage curtain"
                width={1200}
                height={800}
                className="w-full h-auto"
              />
              <figcaption className="font-sans text-muted text-[13px] mt-2 leading-relaxed">
                On a panel at CLO Exchange, Austin.
              </figcaption>
            </figure>
            <p className="font-sans text-ink/80 text-[16px] leading-relaxed mb-6">
              I speak regularly at industry events on learning strategy, AI in
              learning design, and building experiences that scale. Recent talks:
            </p>
            <ul className="flex flex-col gap-2" role="list">
              {speakingEvents.map((event) => (
                <li
                  key={event}
                  className="font-sans text-ink/80 text-[15px] leading-snug pl-3 border-l border-teal/30"
                >
                  {event}
                </li>
              ))}
            </ul>
            <p className="font-sans italic text-muted text-[15px] mt-6">
              Interested in having me speak?{" "}
              <a
                href="#contact"
                className="no-underline text-purple underline decoration-purple underline-offset-4 hover:text-purple-medium transition-colors not-italic"
              >
                Get in touch.
              </a>
            </p>
          </div>

          {/* Community & Recognition */}
          <div className="pl-4 relative">
            <div className="absolute left-0 inset-y-0 w-[1px]" style={{ background: 'linear-gradient(180deg, rgba(45, 110, 110, 0.3) 0%, rgba(66, 49, 169, 0.3) 100%)' }} />
            <h3 className="font-serif text-ink text-[24px] tracking-[-0.01em] mb-4">
              Community &amp; Recognition
            </h3>
            <p className="font-sans text-ink/80 text-[16px] leading-relaxed mb-4">
              Named a Guild Master by The Learning Guild at DevLearn 2026. The
              award goes to members who have contributed to the community
              consistently, in both the amount and the quality of what they share.{" "}
              <Link
                href="/guild-master"
                className="no-underline text-purple underline decoration-purple underline-offset-4 hover:text-purple-medium transition-colors"
              >
                Watch the award presentation.
              </Link>
            </p>
            <p className="font-sans text-ink/80 text-[16px] leading-relaxed mb-4">
              One of{" "}
              <a
                href="https://www.linkedin.com/pulse/linkedin-top-voices-2019-education-george-anders/"
                target="_blank"
                rel="noopener noreferrer"
                className="no-underline text-purple underline decoration-purple underline-offset-4 hover:text-purple-medium transition-colors"
              >
                LinkedIn&apos;s Top Voices in Education
              </a>{" "}
              for 2019, now with 114K+ followers, sharing ideas on learning
              design, AI, and building work that scales.
            </p>
            <p className="font-sans text-ink/80 text-[16px] leading-relaxed mb-4">
              LinkedIn Learning instructor. My course,{" "}
              <a
                href="https://www.linkedin.com/learning/skill-sprint-build-a-proof-of-concept-with-ai-to-resolve-a-recurring-problem"
                target="_blank"
                rel="noopener noreferrer"
                className="no-underline text-purple underline decoration-purple underline-offset-4 hover:text-purple-medium transition-colors"
              >
                Skill Sprint: Build a Proof of Concept with AI to Resolve a
                Recurring Problem
              </a>
              , came out in June 2026.
            </p>
            <p className="font-sans text-ink/80 text-[16px] leading-relaxed">
              Featured in Amazon&apos;s internal Impact Stories distributed to
              Jeff Bezos&apos;s direct reports for process improvements that
              raised team performance scores from 25% to 80% in five months.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
