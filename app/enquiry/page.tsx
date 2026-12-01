import PageIntro from "@/components/PageIntro";
import EnquiryForm from "@/components/EnquiryForm";
import { ShieldCheck, MessageCircle, BookOpen } from "lucide-react";
export default function Enquiry() {
  return (
    <>
      <PageIntro
        tag="Enquiry"
        title="Tell us what you’re aiming for."
        copy="Share a few details and our team can help you understand the courses, learning options and next steps."
      />
      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <h2 className="text-2xl font-black">Start a conversation.</h2>
            <p className="mt-3 text-sm leading-7 text-slate-500">
              Whether you’re a student or a parent, we’ll help you find the
              information you need to make a confident decision.
            </p>
            <div className="mt-8 grid gap-5">
              {[
                {
                  icon: MessageCircle,
                  title: "Personal guidance",
                  copy: "Get answers to your questions from our team.",
                },
                {
                  icon: BookOpen,
                  title: "Course information",
                  copy: "Understand subjects, schedules and learning options.",
                },
                {
                  icon: ShieldCheck,
                  title: "No-pressure enquiry",
                  copy: "Share your interest and decide what works for you.",
                },
              ].map((x) => (
                <div className="flex gap-4" key={x.title}>
                  <div className="icon-tile shrink-0">
                    <x.icon />
                  </div>
                  <div>
                    <b>{x.title}</b>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      {x.copy}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
