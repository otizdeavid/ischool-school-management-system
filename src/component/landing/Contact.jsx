

import { useState } from "react";
import { Link } from "react-router-dom";

const contactDetails = [
  {
    title: "Phone",
    value: "Official phone number to be added",
    description: "Speak directly with our team.",
    icon: "phone",
  },
  {
    title: "Email",
    value: "Official email address to be added",
    description: "Send us your questions and enquiries.",
    icon: "mail",
  },
  {
    title: "Office Address",
    value: "Verified business address to be added",
    description: "Our official business location.",
    icon: "location",
  },
];

function ContactIcon({ name, className = "h-5 w-5" }) {
  const paths = {
    phone: (
      <path
        d="M21 16.4v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 1.1 3.7 2 2 0 0 1 3.1 1.5h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L7 9.5a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z"
      />
    ),
    mail: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 6L2 7" />
      </>
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function ContactInfoCard({ title, value, description, icon }) {
  return (
    <div className="flex min-w-0 items-start gap-4 rounded-xl border border-[#E2E8F0] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF8500]/50 hover:shadow-md sm:p-5">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#FFF3E8] text-[#FF8500]">
        <ContactIcon name={icon} className="h-5 w-5" />
      </div>

      <div className="min-w-0">
        <h3 className="font-semibold text-[#08266F]">{title}</h3>
        <p className="mt-1 break-words text-sm font-medium text-[#334155]">
          {value}
        </p>
        <p className="mt-1 text-sm leading-5 text-[#64748B]">
          {description}
        </p>
      </div>
    </div>
  );
}

function Contact({ onSubmit }) {
  const [formStatus, setFormStatus] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormStatus("");

    const form = event.currentTarget;
    const formData = Object.fromEntries(new FormData(form).entries());

    if (!onSubmit) {
      setFormStatus(
        "The contact form is ready. Email delivery will be connected before launch."
      );
      return;
    }

    try {
      await onSubmit(formData);
      form.reset();
      setFormStatus("Your message has been submitted successfully.");
    } catch {
      setFormStatus(
        "We could not submit your message. Please try again later."
      );
    }
  };

  return (
    <section
      id="contact"
      className="w-full min-w-0 scroll-mt-24 bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Section heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#FF8500]">
            Get in Touch
          </span>

          <h2 className="mt-3 text-3xl font-bold leading-tight text-[#08266F] sm:text-4xl lg:text-5xl">
            Let's Talk About Your School's Future
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-[#64748B] sm:text-lg">
            Have questions about iSchool.ng, need assistance or want to learn
            more about our platform? Our team is ready to hear from you.
          </p>
        </div>

        {/* Main contact layout */}
        <div className="grid min-w-0 grid-cols-1 items-stretch gap-8 lg:grid-cols-2 lg:gap-14">
          {/* Contact information */}
          <div className="flex min-w-0 flex-col">
            <div>
              <h3 className="text-2xl font-bold text-[#08266F]">
                We'd Love to Hear From You
              </h3>

              <p className="mt-3 max-w-lg leading-7 text-[#64748B]">
                Whether you represent a school, have a product enquiry or
                would like to explore a partnership, we're happy to hear from
                you.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {contactDetails.map((detail) => (
                <ContactInfoCard key={detail.title} {...detail} />
              ))}
            </div>

            {/* Social links */}
            <div className="mt-auto border-t border-[#E2E8F0] pt-4">
              <h3 className="font-semibold text-[#08266F]">
                Connect With Us
              </h3>

              <p className="mt-1.5 text-sm leading-5 text-[#64748B]">
                Follow iSchool.ng for product updates, announcements and
                useful information for schools.
              </p>

              <p className="mt-1.5 text-xs text-[#94A3B8]">
                Official social media links will be added once confirmed.
              </p>
            </div>
          </div>

          {/* Contact form */}
          <div
            id="contact-form"
            className="min-w-0 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-7 lg:p-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-[#08266F]">
                Send Us a Message
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#64748B]">
                Complete the form below and tell us how we can help.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-semibold text-[#334155]"
                >
                  Full Name <span className="text-[#FF8500]">*</span>
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  required
                  className="w-full min-w-0 rounded-lg border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#1E293B] outline-none transition focus:border-[#FF8500] focus:ring-2 focus:ring-[#FF8500]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-semibold text-[#334155]"
                >
                  Email Address <span className="text-[#FF8500]">*</span>
                </label>

                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email address"
                  required
                  className="w-full min-w-0 rounded-lg border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#1E293B] outline-none transition focus:border-[#FF8500] focus:ring-2 focus:ring-[#FF8500]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="mb-2 block text-sm font-semibold text-[#334155]"
                >
                  Phone Number{" "}
                  <span className="font-normal text-[#94A3B8]">
                    (Optional)
                  </span>
                </label>

                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Enter your phone number"
                  className="w-full min-w-0 rounded-lg border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#1E293B] outline-none transition focus:border-[#FF8500] focus:ring-2 focus:ring-[#FF8500]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-school"
                  className="mb-2 block text-sm font-semibold text-[#334155]"
                >
                  School Name{" "}
                  <span className="font-normal text-[#94A3B8]">
                    (Optional)
                  </span>
                </label>

                <input
                  id="contact-school"
                  name="school"
                  type="text"
                  placeholder="Enter your school name"
                  className="w-full min-w-0 rounded-lg border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#1E293B] outline-none transition focus:border-[#FF8500] focus:ring-2 focus:ring-[#FF8500]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-enquiry"
                  className="mb-2 block text-sm font-semibold text-[#334155]"
                >
                  Enquiry Type <span className="text-[#FF8500]">*</span>
                </label>

                <select
                  id="contact-enquiry"
                  name="enquiryType"
                  required
                  defaultValue=""
                  className="w-full min-w-0 rounded-lg border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#64748B] outline-none transition focus:border-[#FF8500] focus:ring-2 focus:ring-[#FF8500]/10"
                >
                  <option value="" disabled>
                    Select an enquiry type
                  </option>
                  <option value="General Enquiry">General Enquiry</option>
                  <option value="Product Information">
                    Product Information
                  </option>
                  <option value="Technical Support">
                    Technical Support
                  </option>
                  <option value="Partnership Opportunity">
                    Partnership Opportunity
                  </option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-semibold text-[#334155]"
                >
                  Your Message <span className="text-[#FF8500]">*</span>
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  required
                  minLength="10"
                  placeholder="Tell us how we can help..."
                  className="w-full min-w-0 resize-y rounded-lg border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#1E293B] outline-none transition placeholder:text-[#94A3B8] focus:border-[#FF8500] focus:ring-2 focus:ring-[#FF8500]/10"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#FF8500] px-6 py-3.5 font-semibold text-white transition duration-300 hover:bg-[#08266F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8500]"
              >
                Send Message
                <span aria-hidden="true">→</span>
              </button>

              {formStatus && (
                <p
                  role="status"
                  aria-live="polite"
                  className="text-sm leading-6 text-[#64748B]"
                >
                  {formStatus}
                </p>
              )}

              <p className="text-xs leading-5 text-[#94A3B8]">
                Your information will only be used to respond to your enquiry.
                We respect your privacy.
              </p>
            </form>
          </div>
        </div>

        {/* Demo and registration actions */}
        <div className="mt-16 grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="flex min-w-0 flex-col justify-between gap-6 rounded-2xl bg-[#F5F7FB] p-6 sm:p-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#FF8500]">
                Explore Before You Commit
              </span>

              <h3 className="mt-3 text-xl font-bold text-[#08266F] sm:text-2xl">
                Experience iSchool in Action
              </h3>

              <p className="mt-3 max-w-lg text-sm leading-6 text-[#64748B]">
                Request a 14-day interactive demo and explore how school
                administrators, teachers, students and parents use iSchool.ng.
              </p>
            </div>

            <Link
              to="/request-demo"
              className="inline-flex w-fit items-center justify-center gap-2 rounded-lg border border-[#08266F] bg-white px-5 py-3 text-sm font-semibold text-[#08266F] transition duration-300 hover:bg-[#08266F] hover:text-white"
            >
              Request a Demo Account
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="flex min-w-0 flex-col justify-between gap-6 rounded-2xl bg-[#08266F] p-6 sm:p-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#FFB36B]">
                Ready to Get Started?
              </span>

              <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">
                Bring Your School on Board
              </h3>

              <p className="mt-3 max-w-lg text-sm leading-6 text-white/75">
                Apply to become an iSchool.ng school and begin your formal
                onboarding journey with our team.
              </p>
            </div>

            <Link
              to="/get-started"
              className="inline-flex w-fit items-center justify-center gap-2 rounded-lg bg-[#FF8500] px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-white hover:text-[#08266F]"
            >
              Register Your School
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;