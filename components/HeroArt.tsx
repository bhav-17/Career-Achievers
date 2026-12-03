import { Sparkles, Check } from "lucide-react";
export default function HeroArt() {
  return (
    <div className="relative mx-auto aspect-[1.04/1] w-full max-w-[510px] float-slow">
      <div className="absolute inset-[8%] rounded-[42%] bg-gradient-to-br from-[#e7f8ee] via-[#f2eaff] to-[#e8ddff] pulse-soft" />
      <div className="absolute right-[2%] top-[7%] h-24 w-24 rounded-full bg-[#16a34a]/20 blur-xl" />
      <div className="absolute bottom-[8%] left-[2%] h-28 w-28 rounded-full bg-[#8b2cbf]/20 blur-xl" />
      <svg
        viewBox="0 0 520 500"
        className="absolute inset-0 h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Illustration of books, graduation cap and learning"
      >
        <ellipse
          cx="265"
          cy="422"
          rx="190"
          ry="25"
          fill="#b5a7e9"
          opacity=".28"
        />
        <path
          d="M113 338h291c14 0 25 11 25 25v19H88v-19c0-14 11-25 25-25Z"
          fill="#8B2CBF"
        />
        <path
          d="M102 382h314v26c0 12-10 22-22 22H124c-12 0-22-10-22-22v-26Z"
          fill="#6D28D9"
        />
        <path
          d="M121 278h278c15 0 27 12 27 27v19H94v-19c0-15 12-27 27-27Z"
          fill="#16A34A"
        />
        <path
          d="M94 324h332v22c0 12-10 22-22 22H116c-12 0-22-10-22-22v-22Z"
          fill="#12843D"
        />
        <path
          d="M144 221h236c15 0 27 12 27 27v18H117v-18c0-15 12-27 27-27Z"
          fill="#fff"
        />
        <path d="M117 266h290v18H117z" fill="#e5e7eb" />
        <path
          d="M153 205c35-26 77-27 111-3 34-24 77-23 111 3v76c-35-23-77-24-111 0-34-24-76-23-111 0v-76Z"
          fill="#fff"
          stroke="#cbd5e1"
          strokeWidth="5"
        />
        <path d="M264 203v78" stroke="#cbd5e1" strokeWidth="4" />
        <path d="m260 92 148 52-148 53-148-53 148-52Z" fill="#0F172A" />
        <path
          d="M171 151v69c54 35 124 35 178 0v-69l-89 32-89-32Z"
          fill="#1e293b"
        />
        <path
          d="M406 145v81"
          stroke="#8B2CBF"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <circle cx="406" cy="233" r="12" fill="#8B2CBF" />
        <path d="M260 92v105" stroke="#334155" strokeWidth="3" />
        <circle cx="260" cy="92" r="8" fill="#16A34A" />
        <circle cx="85" cy="160" r="13" fill="#16A34A" opacity=".7" />
        <circle cx="432" cy="290" r="10" fill="#8B2CBF" opacity=".6" />
        <path
          d="m78 257 15-15 15 15-15 15-15-15Z"
          fill="#16A34A"
          opacity=".5"
        />
        <path
          d="m420 90 10-10 10 10-10 10-10-10Z"
          fill="#8B2CBF"
          opacity=".5"
        />
      </svg>
      <div className="card absolute left-0 top-[22%] flex items-center gap-3 px-4 py-3 float-delay">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-green-50 text-green-600">
          <Sparkles size={19} />
        </span>
        <span>
          <b className="block text-sm">Learn with purpose</b>
          <small className="text-slate-500">Build strong foundations</small>
        </span>
      </div>
      <div className="card absolute bottom-[17%] right-0 flex items-center gap-3 px-4 py-3 float-slow">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-purple-50 text-purple-600">
          <Check size={19} />
        </span>
        <span>
          <b className="block text-sm">Achieve your goals</b>
          <small className="text-slate-500">One step at a time</small>
        </span>
      </div>
    </div>
  );
}
