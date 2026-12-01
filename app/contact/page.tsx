import PageIntro from "@/components/PageIntro";
import EnquiryForm from "@/components/EnquiryForm";
import { Mail, MapPin, Phone, Clock } from "lucide-react";

export default function Contact() {
  return (
    <>
      <PageIntro
        tag="Contact us"
        title="We’re here to help you take the next step."
        copy="Have a question about courses, admissions or the institute? Reach out and our team will be happy to help."
      />

      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <h2 className="text-2xl font-black">Get in touch</h2>

            <p className="mt-3 text-sm leading-7 text-slate-500">
              Replace the sample contact information below with your official
              institute details.
            </p>

            <div className="mt-8 grid gap-6">
              {[
                {
                  icon: MapPin,
                  title: "Visit us",
                  text: "Career Achievers, opp. Kanke General Hospital, Kanke, Ranchi 834006",
                },
                {
                  icon: Phone,
                  title: "Call us",
                  text: "+91 8252363981",
                },
                {
                  icon: Mail,
                  title: "Email us",
                  text: "[Official Email Address]",
                },
                {
                  icon: Clock,
                  title: "Office hours",
                  text: "Mon-Sat, 4-7pm",
                },
              ].map((x) => (
                <div className="flex gap-4" key={x.title}>
                  <div className="icon-tile shrink-0">
                    <x.icon size={21} />
                  </div>

                  <div>
                    <b>{x.title}</b>
                    <p className="mt-1 text-sm text-slate-500">{x.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Google Maps Embed */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-lg shadow-purple-100/40 transition-shadow duration-300 hover:shadow-xl hover:shadow-purple-100/60">
              <div className="border-b border-slate-100 px-5 py-4">
                <div className="flex items-center gap-2">
                  <MapPin size={19} className="text-purple-600" />
                  <b className="text-sm">Find us on the map</b>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  Visit Career Achievers, Ranchi.
                </p>
              </div>

              <iframe
                src="https://www.google.com/maps?q=23.42990845960976,85.33436877459762&z=16&output=embed"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Career Achievers Location"
                className="block w-full"
              />
            </div>
          </div>

          <div>
            <h2 className="mb-5 text-2xl font-black">Send us a message</h2>

            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
