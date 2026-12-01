import {
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  Instagram,
  Facebook,
  Youtube,
} from "lucide-react";
import Logo from "./Logo";
export default function Footer() {
  return (
    <footer className="bg-[#0f172a] text-white">
      <div className="container grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-7 text-slate-300">
            Learn with purpose. Practice with confidence. Excel in every step of
            your journey.
          </p>
          <div className="mt-5 flex gap-3 text-slate-300">
            <a aria-label="Instagram" href="#">
              <Instagram size={18} />
            </a>
            <a aria-label="Facebook" href="#">
              <Facebook size={18} />
            </a>
            <a aria-label="YouTube" href="#">
              <Youtube size={18} />
            </a>
          </div>
        </div>
        <div>
          <h3 className="font-bold">Explore</h3>
          <div className="mt-5 grid gap-3 text-sm text-slate-300">
            <a href="/about">About us</a>
            <a href="/courses">Our courses</a>
            <a href="/careers">Careers</a>
            <a href="/reviews">Student reviews</a>
          </div>
        </div>
        <div>
          <h3 className="font-bold">Quick links</h3>
          <div className="mt-5 grid gap-3 text-sm text-slate-300">
            <a href="/enquiry">Enquiry</a>
            <a href="/contact">Contact</a>
            <a href="/courses">Admissions</a>
            <a href="mailto:hello@example.com">Email us</a>
          </div>
        </div>
        <div>
          <h3 className="font-bold">Get in touch</h3>
          <div className="mt-5 grid gap-4 text-sm text-slate-300">
            <p className="flex gap-3">
              <MapPin size={17} /> Career Achievers, opp. Kanke General Hospital, Kanke, Ranchi 834006
            </p>
            <p className="flex gap-3">
              <Phone size={17} /> +91 8252363981
            </p>
            <p className="flex gap-3">
              <Mail size={17} /> [Email Address]
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col justify-between gap-3 py-5 text-xs text-slate-400 sm:flex-row">
          <span>
            © {new Date().getFullYear()} Career Achievers. All rights reserved.
          </span>
          <span>Learn · Practice · Excel</span>
        </div>
      </div>
    </footer>
  );
}
