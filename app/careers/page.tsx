import PageIntro from "@/components/PageIntro";
import SectionHeading from "@/components/SectionHeading";
import {
  BriefcaseBusiness,
  HeartHandshake,
  Lightbulb,
  Users,
} from "lucide-react";
import CareersForm from "@/components/CareersForm";
export default function Careers() {
  return (
    <>
      <PageIntro
        tag="Careers"
        title="Help shape the next generation of achievers."
        copy="Join a learning-focused team that believes in thoughtful teaching, meaningful mentorship and student growth."
      />
      <section className="section">
        <div className="container">
          <SectionHeading
            tag="Life at Career Achievers"
            title="Bring your knowledge. Make an impact."
            copy="Use this section to explain your teaching culture, professional development opportunities and what makes the institute a good place to work."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Users,
                title: "Collaborative team",
                copy: "Work alongside educators who share ideas and support one another.",
              },
              {
                icon: Lightbulb,
                title: "Learning mindset",
                copy: "Keep growing through reflection, training and new teaching approaches.",
              },
              {
                icon: HeartHandshake,
                title: "Student impact",
                copy: "Help learners build confidence and make progress that matters.",
              },
            ].map((x) => (
              <div className="card p-7" key={x.title}>
                <div className="icon-tile">
                  <x.icon />
                </div>
                <h3 className="mt-4 font-extrabold">{x.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {x.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <SectionHeading
              tag="Open positions"
              title="We'd love to hear from you."
              copy="Add your real vacancies below. Until then, use the application form to collect interest from prospective candidates."
            />
            <div className="card p-6">
              <div className="flex items-center gap-3">
                <BriefcaseBusiness className="text-purple-700" />
                <b>[Subject Teacher / Faculty]</b>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                [Full-time / Part-time] · [Location] · [Experience required]
              </p>
              <p className="mt-3 text-sm text-slate-500">
                Responsibilities: [Add 2–3 key responsibilities.]
              </p>
            </div>
          </div>
          <div>
            <h2 className="mb-5 text-2xl font-extrabold">
              Apply / register your interest
            </h2>
            <CareersForm />
          </div>
        </div>
      </section>
    </>
  );
}
