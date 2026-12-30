import Header from "../common/Header";
import Footer from "../common/Footer";

const contactDetails = [
  { label: "Email", value: "hello@flowbite.com", href: "mailto:hello@flowbite.com" },
  { label: "Phone", value: "+91 95362485677", href: "tel:+91 953624856777" },
  { label: "Visit us", value: "Shop no 7, Viman Nagar, Pune" },
];

export default function Contact() {
  return (
    <>
      <Header />
      <main className="bg-stone-50 text-stone-900">
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">
              We’re here to help
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
              Get in touch
            </h1>
            <p className="mt-4 text-base leading-7 text-stone-600">
              Have a question or just want to say hello? Send us a message and
              our team will get back to you soon.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-5xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <aside className="rounded-2xl bg-stone-900 p-7 text-white sm:p-9">
              <h2 className="text-2xl font-semibold">Contact information</h2>
              <p className="mt-3 leading-7 text-stone-300">
                Reach out through any of these channels. We’re happy to help.
              </p>
              <div className="mt-8 space-y-6">
                {contactDetails.map((detail) => (
                  <div key={detail.label}>
                    <h3 className="text-sm font-semibold text-amber-300">
                      {detail.label}
                    </h3>
                    {detail.href ? (
                      <a className="mt-1 inline-block text-stone-100 hover:text-amber-300" href={detail.href}>
                        {detail.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-stone-100">{detail.value}</p>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-10 border-t border-stone-700 pt-6">
                <p className="text-sm text-stone-300">Business hours</p>
                <p className="mt-1 font-medium">Monday – Friday, 9am – 5pm</p>
              </div>
            </aside>

            <form className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-stone-200 sm:p-9">
              <h2 className="text-2xl font-semibold">Send us a message</h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-stone-700">Your name</label>
                  <input id="name" name="name" type="text" placeholder="Abc" className="w-full rounded-lg border border-stone-300 px-4 py-3 text-sm outline-none transition placeholder:text-stone-400 focus:border-amber-600 focus:ring-2 focus:ring-amber-100" />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-stone-700">Email address</label>
                  <input id="email" name="email" type="email" placeholder="shop@example.com" className="w-full rounded-lg border border-stone-300 px-4 py-3 text-sm outline-none transition placeholder:text-stone-400 focus:border-amber-600 focus:ring-2 focus:ring-amber-100" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="subject" className="mb-2 block text-sm font-medium text-stone-700">Subject</label>
                  <input id="subject" name="subject" type="text" placeholder="How can we help?" className="w-full rounded-lg border border-stone-300 px-4 py-3 text-sm outline-none transition placeholder:text-stone-400 focus:border-amber-600 focus:ring-2 focus:ring-amber-100" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-stone-700">Message</label>
                  <textarea id="message" name="message" rows={5} placeholder="Write your message here..." className="w-full resize-y rounded-lg border border-stone-300 px-4 py-3 text-sm outline-none transition placeholder:text-stone-400 focus:border-amber-600 focus:ring-2 focus:ring-amber-100" />
                </div>
                <div className="sm:col-span-2">
                  <button type="button" className="w-full rounded-lg bg-stone-900 px-5 py-3 font-semibold text-white transition hover:bg-amber-700 sm:w-auto">
                    Send message
                  </button>
                </div>
              </div>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
