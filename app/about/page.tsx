import Image from "next/image";
import PageIntro from "@/components/PageIntro";
import SectionHeading from "@/components/SectionHeading";
import {
  BookOpen,
  Eye,
  HeartHandshake,
  Target,
  Users,
  TrendingUp,
  Trophy,
  GraduationCap,
} from "lucide-react";

const faculty = [
  {
    name: "Parinay Singh",
    subjects: "Maths, Physics",
    experience: "8+ years",
  },
  {
    name: "Ashutosh Kumar",
    subjects: "Biology, Maths",
    experience: "5+ years",
  },
  {
    name: "Gyan",
    subjects: "Maths",
    experience: "3+ years",
  },
];

const philosophy = [
  {
    icon: BookOpen,
    title: "Learn",
    copy: "Build strong fundamentals and understanding.",
  },
  {
    icon: Target,
    title: "Practice",
    copy: "Apply knowledge through regular practice.",
  },
  {
    icon: TrendingUp,
    title: "Improve",
    copy: "Identify weaknesses and grow consistently.",
  },
  {
    icon: Trophy,
    title: "Achieve",
    copy: "Move confidently towards academic goals.",
  },
];

export default function About() {
  return (
    <>
      <PageIntro
        tag="About Career Achievers"
        title="Empowering learners. Building brighter futures."
        copy="We are here to make learning clearer, more purposeful and more rewarding for every student who walks through our doors."
      />

      {/* Who We Are */}
      <section className="section">
        <div className="container grid items-center gap-14 lg:grid-cols-2">
          {/* Image Collage */}
          <div className="relative mx-auto w-full max-w-[600px] overflow-hidden rounded-[32px] bg-gradient-to-br from-green-50 via-white to-purple-100 p-5 sm:p-8">
            <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-green-200/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-16 -right-12 h-64 w-64 rounded-full bg-purple-200/40 blur-3xl" />

            <div className="relative z-10 py-3">
              {/* Classroom photograph */}
              <div className="relative h-[300px] w-[90%] overflow-hidden rounded-[26px] border-4 border-white shadow-xl transition-transform duration-500 ease-out hover:-rotate-2 hover:scale-[1.02] sm:h-[350px]">
                <Image
                  src="/images/classroom.png"
                  alt="A teacher conducting a classroom lesson at Career Achievers"
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 540px"
                  className="object-cover object-center"
                />
              </div>

              {/* Student photograph */}
              <div className="relative z-20 -mt-20 ml-auto h-[230px] w-[76%] overflow-hidden rounded-[26px] border-4 border-white shadow-2xl transition-transform duration-500 ease-out hover:rotate-2 hover:scale-[1.03] sm:h-[270px]">
                <Image
                  src="/images/image.png"
                  alt="Career Achievers students with their teacher"
                  fill
                  sizes="(max-width: 768px) 76vw, 450px"
                  className="object-cover object-center"
                />
              </div>

              {/* Brand label */}
              <div className="absolute bottom-1 left-0 z-30 rounded-xl border border-white/80 bg-white/90 px-4 py-3 shadow-lg backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <div className="grid h-9 w-9 place-items-center rounded-lg bg-purple-50 text-purple-700">
                    <GraduationCap size={21} />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-slate-900">
                      Career Achievers
                    </p>
                    <p className="text-xs text-slate-500">
                      Learn · Practice · Excel
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Introduction */}
          <div>
            <SectionHeading
              tag="Who we are"
              title="Building confidence. Inspiring achievement."
              copy="At Career Achievers, we believe every student deserves the right guidance, encouragement and opportunities to reach their potential."
            />

            <p className="mt-5 text-sm leading-7 text-slate-500">
              Our focus is on creating a supportive learning environment where
              students can strengthen their understanding, develop confidence
              and work towards their academic goals.
            </p>

            <p className="mt-4 text-sm leading-7 text-slate-500">
              Through dedicated teaching, academic guidance and a
              student-focused approach, we aim to make every learning experience
              more meaningful.
            </p>

            <div className="mt-8 border-t border-purple-100 pt-6">
              <h3 className="text-xl font-extrabold text-slate-900">
                Our Philosophy
              </h3>

              <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-7 sm:grid-cols-4">
                {philosophy.map((item) => (
                  <div key={item.title} className="text-center">
                    <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-purple-50 text-purple-700 transition duration-300 hover:-translate-y-1 hover:bg-purple-100">
                      <item.icon size={25} />
                    </div>

                    <h4 className="mt-3 text-sm font-extrabold text-slate-900">
                      {item.title}
                    </h4>

                    <p className="mt-2 text-xs leading-5 text-slate-500">
                      {item.copy}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision and Values */}
      <section className="section section-soft">
        <div className="container">
          <SectionHeading
            tag="Our direction"
            title="What guides everything we do."
            copy="A clear purpose, a shared vision and a commitment to helping students move forward."
            center
          />

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Target,
                title: "Our Mission",
                copy: "To create a supportive learning environment where students can develop strong fundamentals, improve their abilities and pursue their academic goals with confidence.",
              },
              {
                icon: Eye,
                title: "Our Vision",
                copy: "To encourage a culture of meaningful learning where every student has the guidance and opportunity to discover and develop their potential.",
              },
              {
                icon: HeartHandshake,
                title: "Our Values",
                copy: "We value dedication, consistency, integrity and individual growth. We believe that every student's learning journey deserves attention and encouragement.",
              },
            ].map((item) => (
              <div
                className="card p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                key={item.title}
              >
                <div className="icon-tile">
                  <item.icon />
                </div>

                <h3 className="mt-5 text-xl font-extrabold">{item.title}</h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {item.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty */}
      <section className="section">
        <div className="container">
          <SectionHeading
            tag="Meet the people"
            title="Guidance from experienced educators."
            copy="Meet the faculty members who bring their subject knowledge and teaching experience to the classroom."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {faculty.map((person) => (
              <div
                className="card p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                key={person.name}
              >
                <div className="grid h-20 w-20 place-items-center rounded-2xl bg-purple-50 text-purple-700">
                  <Users size={30} />
                </div>

                <h3 className="mt-5 font-extrabold">{person.name}</h3>

                <p className="mt-1 text-sm font-medium text-emerald-700">
                  {person.subjects}
                </p>

                <p className="mt-2 text-sm text-slate-500">
                  {person.experience} of teaching experience
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
