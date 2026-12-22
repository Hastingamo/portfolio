import Image from "next/image";
import ContactForm from "../component/Contact";

// Replace with your full email address
const EMAIL = "hezekiahhastings14@gmail.com";

const details = [
  { label: "Company", value: "Dams Moses" },
  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
];

const socials = [
  {
    name: "LinkedIn",
    icon: "/Images/linkedin.png",
    href: "https://www.linkedin.com/in/moses-dams-2b0a4b1b9/",
  },
  {
    name: "X",
    icon: "/Images/twitter.png",
    href: "https://x.com/hastingsmoses?s=11",
  },
];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10151C]";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-[#10151C]">
      <header className="bg-slate-900/60">
        <div className="mx-auto max-w-6xl px-6 py-10 md:py-16">
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl">
            Contact us
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-white">
            Get in touch for a quality website, delivered on time. We are
            committed to meeting your needs and serving you to the best of our
            ability.
          </p>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-2 md:py-16">
        <ContactForm />

        <div className="self-start rounded-2xl border border-t-4 border-[#D9DEE2] border-t-[#FFC400] bg-white p-6">
          <h2 className="text-lg font-semibold">Company details</h2>

          <dl className="mt-4 divide-y divide-[#D9DEE2] text-sm">
            {details.map(({ label, value, href }) => (
              <div key={label} className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-3">
                <dt className="text-[#4A5560]">{label}</dt>
                <dd className="break-all text-right font-medium">
                  {href ? (
                    <a href={href} className={`hover:underline ${focusRing}`}>
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <div className="grid grid-cols-2 gap-3 border-t border-[#D9DEE2] pt-4">
            {socials.map(({ name, icon, href }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center gap-2 rounded-md border border-[#D9DEE2] py-2 text-sm font-semibold hover:bg-[#F2F4F5] ${focusRing}`}
              >
                <Image src={icon} alt="" width={20} height={20} />
                {name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}