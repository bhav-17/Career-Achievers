import LearningJourneyIllustration from "@/components/LearningJourneyIllustration";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Users,
  Trophy,
  Target,
  Lightbulb,
  ClipboardCheck,
  Star,
  ChevronRight,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
// import HeroArt from "@/components/HeroArt";
const courses = [
  {
    title: "JEE Preparation",
    desc: "Build conceptual clarity and problem-solving confidence for engineering entrance exams.",
    tag: "Engineering",
    icon: GraduationCap,
  },
  {
    title: "NEET Preparation",
    desc: "Strengthen your fundamentals with a focused approach to medical entrance preparation.",
    tag: "Medical",
    icon: BookOpen,
  },
  {
    title: "Foundation Courses",
    desc: "Develop strong academic fundamentals and learning habits for the years ahead.",
    tag: "School level",
    icon: Target,
  },
];
export default function Home() {
  return (
    <>
      <section className="home-hero relative isolate overflow-hidden bg-[linear-gradient(120deg,#fbfaff_0%,#f5f1ff_55%,#eefaf2_100%)]">
        <div className="container grid min-h-[620px] items-center gap-8 py-14 lg:grid-cols-[1.03fr_.97fr]">
          <div className="hero-copy relative z-10">
            <span className="eyebrow">
              <span className="h-2 w-2 rounded-full bg-green-500" /> Welcome to
              Career Achievers
            </span>
            <h1 className="hero-title mt-6 max-w-[650px] text-[clamp(44px,6vw,68px)] font-black leading-[1.02] tracking-[-.055em]">
              Learn Today.
              <br />
              <span className="gradient-text">Achieve</span> Tomorrow.
            </h1>
            <p className="hero-description mt-6 max-w-xl text-[17px] leading-8 text-slate-600">
              A supportive learning environment to build strong concepts,
              practice with purpose and move confidently towards your academic
              goals.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/courses" className="btn btn-primary">
                Explore Courses <ArrowRight size={16} />
              </Link>
              <Link href="/enquiry" className="btn btn-outline">
                Make an Enquiry
              </Link>
            </div>
            <div className="mt-12 grid max-w-[520px] grid-cols-3 gap-4 border-t border-[#e5e0f2] pt-7">
              <div>
                <b className="text-2xl font-black">[1,000+]</b>
                <p className="mt-1 text-xs text-slate-500">Students guided</p>
              </div>
              <div>
                <b className="text-2xl font-black">[50+]</b>
                <p className="mt-1 text-xs text-slate-500">Expert educators</p>
              </div>
              <div>
                <b className="text-2xl font-black">[95%]</b>
                <p className="mt-1 text-xs text-slate-500">Success rate*</p>
              </div>
            </div>
          </div>
          <div className="relative z-10 flex w-full items-center justify-center">
            <LearningJourneyIllustration />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            tag="Why Career Achievers"
            title="A better way to learn, practice and grow."
            copy="We bring together thoughtful teaching, structured practice and personal guidance to help every learner make meaningful progress."
            center
          />
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                icon: BookOpen,
                title: "Concept-first learning",
                copy: "Understand the why behind every concept with clear explanations and guided examples.",
              },
              {
                icon: ClipboardCheck,
                title: "Purposeful practice",
                copy: "Build confidence through regular practice, revision and feedback that helps you improve.",
              },
              {
                icon: Users,
                title: "Personal guidance",
                copy: "Learn in a supportive environment where questions are welcomed and progress matters.",
              },
            ].map((x) => (
              <div key={x.title} className="card p-7">
                <div className="icon-tile">
                  <x.icon size={23} />
                </div>
                <h3 className="mt-5 text-xl font-extrabold">{x.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {x.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <SectionHeading
            tag="Explore our courses"
            title="Find the right path for your goals."
            copy="Explore our learning programmes and find the support that fits your next academic milestone."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {courses.map((c, i) => (
              <article key={c.title} className="card overflow-hidden">
                <div
                  className={`flex h-36 items-center justify-between p-7 ${i === 1 ? "bg-[#f2eaff]" : i === 2 ? "bg-[#eaf8ef]" : "bg-[#f0f2ff]"}`}
                >
                  <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-bold text-slate-600">
                    {c.tag}
                  </span>
                  <c.icon
                    size={54}
                    strokeWidth={1.5}
                    className="text-[#8B2CBF]"
                  />
                </div>
                <div className="p-7">
                  <h3 className="text-xl font-extrabold">{c.title}</h3>
                  <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-500">
                    {c.desc}
                  </p>
                  <Link
                    href="/courses"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-green-700"
                  >
                    Explore course <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/courses" className="btn btn-outline">
              View all courses <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="eyebrow">Our promise</span>
            <h2 className="section-title">
              Your goals deserve a{" "}
              <span className="gradient-text">thoughtful plan.</span>
            </h2>
            <p className="section-copy">
              At Career Achievers, learning is more than completing a syllabus.
              It is about developing curiosity, consistency and the confidence
              to take on new challenges.
            </p>
            <div className="mt-7 grid gap-4">
              {[
                "Clear learning milestones",
                "Regular practice and revision",
                "Encouraging feedback and mentorship",
              ].map((t) => (
                <div
                  key={t}
                  className="flex items-center gap-3 text-sm font-semibold"
                >
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-green-50 text-green-600">
                    ✓
                  </span>
                  {t}
                </div>
              ))}
            </div>
            <Link href="/about" className="btn btn-primary mt-8">
              Know more about us <ArrowRight size={16} />
            </Link>
          </div>
          <div className="card relative overflow-hidden bg-gradient-to-br from-[#eaf8ef] via-white to-[#f0e8ff] p-8 sm:p-12">
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-purple-200/40 blur-2xl" />
            <div className="relative grid grid-cols-2 gap-4">
              {[
                { icon: Target, title: "Focus", copy: "Learn with direction" },
                {
                  icon: Lightbulb,
                  title: "Curiosity",
                  copy: "Ask and understand",
                },
                { icon: Trophy, title: "Growth", copy: "Celebrate progress" },
                {
                  icon: Star,
                  title: "Confidence",
                  copy: "Prepare for what’s next",
                },
              ].map((x) => (
                <div
                  key={x.title}
                  className="rounded-2xl border border-white bg-white/80 p-5 shadow-sm"
                >
                  <x.icon className="text-[#8B2CBF]" size={25} />
                  <h3 className="mt-5 font-extrabold">{x.title}</h3>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {x.copy}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="pb-20">
        <div className="container">
          <div className="relative overflow-hidden rounded-[30px] bg-[#101b38] px-7 py-12 text-white sm:px-12">
            <div className="absolute -right-10 -top-20 h-72 w-72 rounded-full bg-purple-600/40 blur-3xl" />
            <div className="relative flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
              <div>
                <span className="text-xs font-bold uppercase tracking-[.18em] text-green-300">
                  Take the next step
                </span>
                <h2 className="mt-3 max-w-xl text-3xl font-black tracking-tight sm:text-4xl">
                  Let’s make your learning journey count.
                </h2>
                <p className="mt-3 text-sm text-slate-300">
                  Talk to our team and find the right course for you.
                </p>
              </div>
              <Link
                href="/enquiry"
                className="btn bg-white text-[#0F172A] hover:bg-green-50"
              >
                Enquire Now <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
