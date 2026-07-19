import SkeletonLoading from "@/components/shared/SkeletonLoading";
import { Brain, Factory, Rocket } from "lucide-react";
import Image from "next/image";

// Design tokens applied directly (no CSS vars / no tailwind.config extension required)
const colors = {
  primary: "#001d59",
  onPrimary: "#ffffff",
  primaryContainer: "#003087",
  onPrimaryContainer: "#7f9df8",
  secondary: "#795900",
  secondaryContainer: "#fec644",
  onSecondaryContainer: "#715300",
  onSecondaryFixed: "#261a00",
  tertiary: "#440f00",
  onTertiaryFixedVariant: "#7e2b0d",
  surface: "#faf8ff",
  surfaceContainerLowest: "#ffffff",
  surfaceContainer: "#eeedf5",
  surfaceContainerHigh: "#e8e7ef",
  onSurface: "#1a1b21",
  onSurfaceVariant: "#444652",
  outline: "#747683",
  outlineVariant: "#c4c6d4",
};

export const metadata = {
  title: "Schemes & Services | Offerings",
  description:
    "Explore flagship Department of Defence Production schemes including iDEX, DTIS, and ADITI.",
};

export default function SchemesAndServicesPage() {
  return (
    <SkeletonLoading>
      <main className="bg-[#faf8ff]">
        {/* Stats Strip */}
        <section className="bg-[#e8e7ef] relative z-20 py-[2rem]">
          <div className="max-w-[1280px] mx-auto px-[1.5rem]">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-[2rem] border-y border-[#c4c6d4] py-[1rem]">
              <div className="text-center md:text-left md:border-r border-[#c4c6d4]/30 pr-[1rem]">
                <div className="text-[#001d59] text-2xl md:text-3xl font-extrabold">
                  ₹498.78 Cr
                </div>
                <div className="text-[#444652] text-xs font-medium uppercase tracking-wider">
                  iDEX Budget
                </div>
              </div>
              <div className="text-center md:text-left md:border-r border-[#c4c6d4]/30 pr-[1rem]">
                <div className="text-[#001d59] text-2xl md:text-3xl font-extrabold">
                  300+
                </div>
                <div className="text-[#444652] text-xs font-medium uppercase tracking-wider">
                  Startups Supported
                </div>
              </div>
              <div className="text-center md:text-left md:border-r border-[#c4c6d4]/30 pr-[1rem]">
                <div className="text-[#001d59] text-2xl md:text-3xl font-extrabold">
                  ₹400 Cr
                </div>
                <div className="text-[#444652] text-xs font-medium uppercase tracking-wider">
                  DTIS Outlay
                </div>
              </div>
              <div className="text-center md:text-left">
                <div className="text-[#001d59] text-2xl md:text-3xl font-extrabold">
                  20+
                </div>
                <div className="text-[#444652] text-xs font-medium uppercase tracking-wider">
                  Partner Incubators
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content Area */}
        <section className="py-[4rem] bg-[#faf8ff]">
          <div className="max-w-[1280px] mx-auto px-[1.5rem]">
            <div className="flex flex-col lg:flex-row gap-[1.5rem]">
              {/* Schemes Grid */}
              <div className="lg:w-3/4 space-y-[1.5rem]">
                <div className="mb-[2rem]">
                  <h2 className="text-3xl font-bold text-[#001d59] mb-[0.25rem]">
                    Flagship Schemes
                  </h2>
                  <div className="h-1 w-24 bg-[#fec644]" />
                </div>

                <div className="grid grid-cols-1 gap-[1.5rem]">
                  {/* iDEX Scheme Card */}
                  <SchemeCard
                    icon={Rocket}
                    title="iDEX Scheme"
                    badge="Funding Available"
                    badgeClass="bg-[#fec644]/20 text-[#795900]"
                    description="Innovations for Defence Excellence (iDEX) provides budgetary support of ₹498.78 crore for 2021-22 to 2025-26. It aims to empower nearly 300 Startups/MSMEs and 20 Partner Incubators through the Defence Innovation Organisation."
                  />

                  {/* DTIS Scheme Card */}
                  <SchemeCard
                    icon={Factory}
                    title="DTIS Scheme"
                    badge="Infrastructure"
                    badgeClass="bg-[#dbe1ff] text-[#1c4197]"
                    description="Defence Testing Infrastructure Scheme (DTIS) with an outlay of ₹400 Crores facilitates the creation of state-of-the-art testing infrastructure for the private sector, significantly reducing capital investment hurdles."
                  />

                  {/* ADITI Scheme Card */}
                  <SchemeCard
                    icon={Brain}
                    title="ADITI Scheme"
                    badge="New Launch"
                    badgeClass="bg-[#ffdbd0] text-[#7e2b0d]"
                    description="Launched in 2024, the ADITI Scheme focuses on innovations in critical and strategic technologies essential for national security, specifically targeting high-risk, high-impact research."
                  />
                </div>
              </div>

              {/* Side Panel */}
              <aside className="lg:w-1/4 space-y-[1.5rem]">
                {/* Scheme Support Card */}
                <div className="bg-[#001d59] text-white p-[2rem] rounded-xl shadow-lg border-l-4 border-[#fec644]">
                  <h4 className="text-xl font-bold mb-[0.5rem]">
                    Scheme Support
                  </h4>
                  <p className="text-sm opacity-80 mb-[1rem]">
                    Need assistance with application or guidelines? Reach out to
                    our dedicated help desk.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-[#fec644]">
                        call
                      </span>
                      <span className="text-sm font-medium">
                        +91 11-2301-2345
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-[#fec644]">
                        mail
                      </span>
                      <span className="text-sm font-medium">
                        support-schemes@ddp.gov.in
                      </span>
                    </div>
                  </div>
                  <button className="w-full mt-[2rem] bg-white text-[#001d59] font-semibold py-2.5 rounded-lg hover:bg-[#fec644] hover:text-[#261a00] transition-colors">
                    Submit Ticket
                  </button>
                </div>

                {/* Latest Notices Widget */}
                <div className="bg-[#e8e7ef] p-[2rem] rounded-xl border border-[#c4c6d4]">
                  <div className="flex justify-between items-center mb-[1rem]">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-[#001d59]">
                      Latest Notices
                    </h4>
                    <a
                      href="#"
                      className="text-xs font-bold text-[#001d59] hover:underline"
                    >
                      View All
                    </a>
                  </div>
                  <div className="space-y-[1rem]">
                    <NoticeItem
                      title="New iDEX Challenges for AI in Naval Surveillance"
                      date="OCT 24, 2024"
                      withBorder
                    />
                    <NoticeItem
                      title="DTIS Testing Centre Empanelment Phase II"
                      date="OCT 18, 2024"
                      withBorder
                    />
                    <NoticeItem
                      title="ADITI Scheme: Q3 Review Meeting Minutes"
                      date="OCT 12, 2024"
                    />
                  </div>
                </div>

                {/* Resource Card */}
                <div className="relative rounded-xl overflow-hidden group cursor-pointer h-48">
                  <Image
                    src="/images/resource_card.jpg"
                    alt="A modern industrial complex under a dramatic blue sunset, representing defence testing infrastructure"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#001d59]/90 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-[1rem] text-white">
                    <h5 className="font-semibold text-sm">
                      Annual Scheme Report 2024
                    </h5>
                    <p className="text-xs opacity-80">
                      Download Full PDF (14.2 MB)
                    </p>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-[#001d59] text-white py-[4rem]">
          <div className="max-w-3xl mx-auto text-center px-[1.5rem]">
            <h2 className="text-3xl font-bold mb-[1rem]">
              Ready to Strengthen National Defence?
            </h2>
            <p className="text-lg opacity-80 mb-[2rem]">
              Join the growing ecosystem of innovators, manufacturers, and
              testing labs driving self-reliance.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-[1rem]">
              <button className="bg-[#fec644] text-[#261a00] px-[2rem] py-3 rounded-lg font-semibold shadow-xl active:scale-95 transition-all">
                Register Company
              </button>
              <button className="bg-transparent border-2 border-white text-white px-[2rem] py-3 rounded-lg font-semibold hover:bg-white/10 transition-all">
                Portal User Guide
              </button>
            </div>
          </div>
        </section>
      </main>
    </SkeletonLoading>
  );
}

function SchemeCard({
  icon,
  title,
  badge,
  badgeClass,
  description,
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon: any;
  title: string;
  badge: string;
  badgeClass: string;
  description: string;
}) {
  const IconComponent = icon;
  return (
    <div className="group bg-white p-[2rem] rounded-xl border border-[#c4c6d4] shadow-sm hover:shadow-md transition-all">
      <div className="flex flex-col md:flex-row gap-[2rem] items-start">
        <div className="bg-[#001d59]/5 p-[1rem] rounded-full text-[#001d59]">
          <IconComponent className="w-9 h-9" strokeWidth={2} />
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start mb-[0.5rem]">
            <h3 className="text-xl font-bold text-[#001d59]">{title}</h3>
            <span
              className={`${badgeClass} px-3 py-1 rounded-full text-xs font-bold uppercase whitespace-nowrap`}
            >
              {badge}
            </span>
          </div>
          <p className="text-base text-[#444652] mb-[2rem] max-w-2xl">
            {description}
          </p>
          <div className="flex flex-wrap items-center gap-[1rem]">
            <button className="bg-[#001d59] text-white font-semibold px-6 py-2 rounded-lg flex items-center gap-2 group/btn">
              Learn More
              <span className="material-symbols-outlined text-sm transition-transform group-hover/btn:translate-x-1">
                arrow_forward
              </span>
            </button>
            <a
              href="#"
              className="text-[#001d59] font-semibold border-b border-[#001d59]/30 hover:border-[#001d59] transition-all flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-sm">
                download
              </span>
              Download Guidelines
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function NoticeItem({
  title,
  date,
  withBorder = false,
}: {
  title: string;
  date: string;
  withBorder?: boolean;
}) {
  return (
    <div className={withBorder ? "pb-[0.5rem] border-b border-[#c4c6d4]" : ""}>
      <p className="text-sm text-[#001d59] leading-tight mb-1">{title}</p>
      <p className="text-[10px] font-bold text-[#444652] flex items-center gap-1">
        <span className="material-symbols-outlined text-[12px]">
          calendar_month
        </span>{" "}
        {date}
      </p>
    </div>
  );
}
