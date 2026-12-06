


const brand = {
  blue: "#08266F",
  orange: "#FF8500",
  green: "#75C83D",
  skin: "#8B5138",
  skinLight: "#A96749",
  dark: "#24334D",
  muted: "#64748B",
  paleBlue: "#EAF0FC",
  paleOrange: "#FFF1E3",
  paleGreen: "#EDF7E7",
};

// Shared illustration wrapper keeps all four SVG scenes consistent.
function IllustrationFrame({ children, label }) {
  return (
    <svg
      viewBox="0 0 280 190"
      role="img"
      aria-label={label}
      className="h-full w-full max-w-[230px] object-contain"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {children}
    </svg>
  );
}

function RegistrationIllustration() {
  return (
    <IllustrationFrame label="African school administrator registering a school on a laptop">
      <rect x="20" y="12" width="240" height="166" rx="22" fill="#EAF0FC" />
      <circle cx="224" cy="39" r="16" fill="#FFF1E3" />
      <circle cx="48" cy="139" r="12" fill="#DCE8FC" />

      {/* Laptop */}
      <rect x="137" y="91" width="91" height="58" rx="6" fill={brand.blue} />
      <rect x="143" y="97" width="79" height="45" rx="3" fill="white" />
      <rect x="153" y="106" width="35" height="5" rx="2.5" fill={brand.blue} />
      <rect x="153" y="117" width="57" height="4" rx="2" fill="#DCE3EF" />
      <rect x="153" y="126" width="43" height="4" rx="2" fill="#DCE3EF" />
      <path d="M128 150H237L230 156H135L128 150Z" fill="#64748B" />

      {/* Administrator's body */}
      <path d="M53 155C56 122 72 107 98 107C124 107 133 124 135 155H53Z" fill={brand.blue} />
      <path d="M82 113L98 134L114 113" fill="white" />
      <path d="M92 134H104L108 155H88L92 134Z" fill={brand.orange} />

      {/* Head and hair */}
      <path d="M76 72C76 49 85 37 100 37C117 37 126 51 126 73V88C126 105 114 116 100 116C85 116 76 103 76 88V72Z" fill={brand.skin} />
      <path d="M75 75C69 49 82 29 101 29C122 29 131 47 126 73L120 68L115 52C105 63 91 65 80 62L75 75Z" fill="#202A3B" />
      <path d="M88 83H92M108 83H112" stroke="#202A3B" strokeWidth="3" strokeLinecap="round" />
      <path d="M93 97C97 101 104 101 108 97" stroke="#5C3025" strokeWidth="2.5" strokeLinecap="round" />

      {/* Registration card */}
      <rect x="34" y="24" width="66" height="37" rx="8" fill="white" />
      <circle cx="48" cy="42" r="7" fill={brand.green} />
      <path d="M45 42L47 44L51 39" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="59" y="37" width="30" height="4" rx="2" fill={brand.blue} />
      <rect x="59" y="45" width="22" height="3" rx="1.5" fill="#CBD5E1" />

      <circle cx="245" cy="108" r="5" fill={brand.orange} />
      <circle cx="34" cy="91" r="4" fill={brand.green} />
    </IllustrationFrame>
  );
}

function SetupIllustration() {
  return (
    <IllustrationFrame label="African school administrator organising classes and academic information">
      <rect x="20" y="12" width="240" height="166" rx="22" fill="#FFF1E3" />
      <circle cx="231" cy="39" r="13" fill="#FFE0BC" />

      {/* Dashboard screen */}
      <rect x="104" y="27" width="132" height="100" rx="8" fill="white" />
      <rect x="104" y="27" width="132" height="17" rx="8" fill={brand.blue} />
      <circle cx="115" cy="35" r="2" fill="white" />
      <circle cx="123" cy="35" r="2" fill="#FFB66D" />
      <rect x="115" y="54" width="42" height="6" rx="3" fill={brand.blue} />
      <rect x="115" y="66" width="49" height="27" rx="4" fill="#EAF0FC" />
      <rect x="171" y="66" width="49" height="27" rx="4" fill="#EDF7E7" />
      <rect x="121" y="84" width="5" height="5" rx="1" fill={brand.orange} />
      <rect x="130" y="77" width="5" height="12" rx="1" fill={brand.blue} />
      <rect x="139" y="72" width="5" height="17" rx="1" fill={brand.green} />
      <path d="M180 84L188 77L195 80L208 69" stroke={brand.green} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="115" y="101" width="105" height="4" rx="2" fill="#DCE3EF" />
      <rect x="115" y="110" width="77" height="4" rx="2" fill="#DCE3EF" />

      {/* Administrator */}
      <path d="M36 158C39 124 52 111 76 111C99 111 108 127 111 158H36Z" fill={brand.blue} />
      <path d="M62 115L76 136L90 115" fill="white" />
      <path d="M70 136H82L87 158H65L70 136Z" fill={brand.orange} />
      <path d="M55 72C55 50 65 39 79 39C94 39 102 52 102 73V87C102 104 91 114 78 114C64 114 55 102 55 87V72Z" fill={brand.skinLight} />
      <path d="M54 73C49 51 61 31 80 31C99 31 106 47 102 70L95 65L90 52C81 62 68 65 58 61L54 73Z" fill="#202A3B" />
      <path d="M67 82H70M86 82H89" stroke="#202A3B" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M70 96C74 99 81 99 85 96" stroke="#5C3025" strokeWidth="2.5" strokeLinecap="round" />

      {/* Checklist */}
      <rect x="31" y="24" width="48" height="32" rx="7" fill="white" />
      <path d="M41 34L44 37L49 31" stroke={brand.green} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="53" y="33" width="18" height="3" rx="1.5" fill="#CBD5E1" />
      <rect x="41" y="44" width="30" height="3" rx="1.5" fill="#CBD5E1" />

      <circle cx="245" cy="145" r="7" fill={brand.green} />
    </IllustrationFrame>
  );
}

function CommunityIllustration() {
  return (
    <IllustrationFrame label="African teacher working with school children">
      <rect x="20" y="12" width="240" height="166" rx="22" fill="#EDF7E7" />
      <circle cx="225" cy="37" r="14" fill="#D6EBCB" />

      {/* Classroom board */}
      <rect x="87" y="25" width="137" height="70" rx="7" fill={brand.blue} />
      <rect x="95" y="33" width="121" height="54" rx="3" fill="#123A87" />
      <path d="M110 52H169M110 64H191" stroke="white" strokeWidth="3" strokeLinecap="round" opacity=".8" />
      <circle cx="199" cy="52" r="9" stroke={brand.green} strokeWidth="3" />
      <path d="M194 52L198 56L205 47" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Teacher */}
      <path d="M103 158C105 125 117 108 139 108C161 108 172 127 174 158H103Z" fill={brand.orange} />
      <path d="M120 72C120 51 129 40 143 40C159 40 168 53 168 73V87C168 103 157 113 143 113C130 113 120 102 120 87V72Z" fill={brand.skin} />
      <path d="M119 73C114 50 128 31 145 31C163 31 172 47 168 70L162 64L158 52C148 62 135 64 123 61L119 73Z" fill="#202A3B" />
      <path d="M132 81H135M151 81H154" stroke="#202A3B" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M135 95C139 99 146 99 150 95" stroke="#5C3025" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M137 111L143 124L149 111" fill="white" />

      {/* Student one */}
      <path d="M29 158C31 137 39 127 53 127C68 127 76 139 77 158H29Z" fill={brand.blue} />
      <path d="M39 104C39 91 45 83 54 83C64 83 70 92 70 105V114C70 126 63 132 54 132C45 132 39 125 39 114V104Z" fill="#A96749" />
      <path d="M38 104C36 89 44 77 55 77C67 77 73 88 70 104L65 99L61 91C54 97 47 98 40 96L38 104Z" fill="#202A3B" />
      <path d="M48 110H50M59 110H61" stroke="#202A3B" strokeWidth="2" strokeLinecap="round" />

      {/* Student two */}
      <path d="M185 158C187 137 195 127 209 127C224 127 232 139 233 158H185Z" fill={brand.green} />
      <path d="M195 104C195 91 201 83 210 83C220 83 226 92 226 105V114C226 126 219 132 210 132C201 132 195 125 195 114V104Z" fill="#75422F" />
      <path d="M194 103C192 88 200 77 211 77C223 77 229 88 226 103L221 99L217 91C210 97 203 98 196 96L194 103Z" fill="#202A3B" />
      <path d="M204 110H206M215 110H217" stroke="#202A3B" strokeWidth="2" strokeLinecap="round" />

      <circle cx="80" cy="43" r="5" fill={brand.orange} />
      <circle cx="244" cy="111" r="5" fill={brand.orange} />
    </IllustrationFrame>
  );
}

function ResultsIllustration() {
  return (
    <IllustrationFrame label="African parent checking a child's academic report on a phone">
      <rect x="20" y="12" width="240" height="166" rx="22" fill="#EAF0FC" />
      <circle cx="48" cy="42" r="13" fill="#DCE8FC" />

      {/* Report card */}
      <rect x="35" y="36" width="93" height="111" rx="8" fill="white" />
      <rect x="47" y="48" width="48" height="6" rx="3" fill={brand.blue} />
      <rect x="47" y="62" width="68" height="4" rx="2" fill="#CBD5E1" />
      <rect x="47" y="77" width="68" height="18" rx="4" fill="#EDF7E7" />
      <rect x="53" y="83" width="27" height="5" rx="2" fill={brand.green} />
      <rect x="47" y="103" width="68" height="4" rx="2" fill="#DCE3EF" />
      <rect x="47" y="113" width="50" height="4" rx="2" fill="#DCE3EF" />
      <circle cx="108" cy="85" r="5" fill={brand.green} />

      {/* Parent */}
      <path d="M137 158C140 124 155 108 180 108C205 108 219 126 221 158H137Z" fill={brand.blue} />
      <path d="M160 73C160 50 170 38 185 38C201 38 211 52 211 74V88C211 104 200 115 185 115C171 115 160 103 160 88V73Z" fill="#8B5138" />
      <path d="M159 74C155 50 168 30 187 30C207 30 215 47 211 71L204 65L200 51C190 62 176 64 164 61L159 74Z" fill="#202A3B" />
      <path d="M173 82H176M194 82H197" stroke="#202A3B" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M176 96C180 100 187 100 191 96" stroke="#5C3025" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M174 112L185 128L197 112" fill="white" />

      {/* Phone */}
      <rect x="211" y="105" width="27" height="43" rx="5" fill="#202A3B" transform="rotate(8 211 105)" />
      <rect x="215" y="110" width="19" height="31" rx="2" fill="white" transform="rotate(8 215 110)" />
      <path d="M220 121L224 125L230 118" stroke={brand.green} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="226" cy="144" r="1.5" fill="white" />

      <circle cx="239" cy="49" r="8" fill={brand.orange} />
      <path d="M235 49L238 52L243 46" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </IllustrationFrame>
  );
}

const steps = [
  {
    number: "01",
    title: "Register Your School",
    description:
      "Submit your school's basic information and create an account to begin your iSchool journey.",
    tags: ["School details", "Account setup"],
    Illustration: RegistrationIllustration,
  },
  {
    number: "02",
    title: "Set Up Your School",
    description:
      "Configure your school profile, academic sessions, terms, classes and subjects.",
    tags: ["Academic setup", "School profile"],
    Illustration: SetupIllustration,
  },
  {
    number: "03",
    title: "Manage Your Community",
    description:
      "Bring teachers, students and parents onto one platform with access based on their roles.",
    tags: ["Teachers", "Students", "Parents"],
    Illustration: CommunityIllustration,
  },
  {
    number: "04",
    title: "Manage Results & Progress",
    description:
      "Organise academic performance, publish results and support PIN-based result checking.",
    tags: ["Results", "Result PINs", "PDF reports"],
    Illustration: ResultsIllustration,
  },
];

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="w-full min-w-0 scroll-mt-24 bg-[#F5F7FB] px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="mx-auto w-full min-w-0 max-w-7xl">
        {/* Section introduction */}
        <div className="mx-auto mb-14 max-w-2xl text-center sm:mb-16">
          <span className="mb-3 inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#FF8500]">
            How It Works
          </span>

          <h2
            id="how-it-works-heading"
            className="text-3xl font-bold leading-tight tracking-tight text-[#08266F] sm:text-4xl lg:text-5xl"
          >
            Getting Started with iSchool Is Simple
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
            From school registration to managing academic progress, iSchool
            brings the essential tools for a better organised school into one
            connected platform.
          </p>
        </div>

        {/* Connected steps */}
        <div className="relative grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {/* Desktop connector */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[23px] hidden border-t-2 border-dashed border-[#C9D6EE] lg:block"
          />

          {steps.map(({ number, title, description, tags, Illustration }) => (
            <article
              key={number}
              className="relative z-10 flex min-w-0 flex-col rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_4px_20px_rgba(8,38,111,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF8500]/50 hover:shadow-[0_12px_30px_rgba(8,38,111,0.08)] motion-reduce:transform-none motion-reduce:transition-none sm:p-5"            >
              {/* Number and connector point */}
              <div className="mb-3 flex items-center gap-3">
                <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-4 border-[#F5F7FB] bg-[#08266F] text-sm font-bold text-white shadow-sm">
                  {number}
                </span>

                <span className="h-px flex-1 bg-[#E2E8F0] lg:hidden" />
              </div>

              {/* Illustration */}
              <div className="flex h-[125px] items-center justify-center overflow-hidden rounded-xl bg-[#F8FAFD] px-2 py-2 sm:h-[135px]">                <Illustration />
              </div>

              {/* Content */}
              <div className="mt-4 flex flex-1 flex-col">
                <h3 className="text-lg font-bold leading-snug text-[#08266F] sm:text-xl">
                  {title}
                </h3>

                <p className="mt-2 text-sm leading-5 text-slate-600">
                  {description}
                </p>

                {/* Capability tags */}
                <div className="mt-auto flex flex-wrap gap-2 pt-4">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#E2E8F0] bg-[#F8FAFD] px-3 py-1.5 text-[11px] font-medium leading-none text-[#475569]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Closing CTA */}
        <div className="mt-14 text-center sm:mt-16">
          <h3 className="text-xl font-bold text-[#08266F] sm:text-2xl">
            Ready to Get Your School Started?
          </h3>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-600">
            Take the next step towards a more connected and organised school
            experience.
          </p>

          <a
            href="/get-started"
            className="mt-6 inline-flex min-h-12 items-center justify-center rounded-lg bg-[#FF8500] px-7 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#08266F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF8500]"
          >
            Register Your School
          </a>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
