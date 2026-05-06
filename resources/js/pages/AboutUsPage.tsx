import { motion } from "motion/react";
import {
  Target,
  Heart,
  Shield,
  Users,
  Award,
  Globe,
  TrendingUp,
  CheckCircle,
  Clock,
  DollarSign,
  Headphones,
  Network,
  Store,
  BadgeCheck,
  Rocket,
} from "lucide-react";

// Import partner logos
import maybankLogo from "figma:asset/0db6af1ec29cb72cb8cf10a2598aee233fff85f7.png";
import bsiLogo from "figma:asset/02b2048558f3a8e2d24dec987b2e5e7cfe75b292.png";
import singXLogo from "figma:asset/51dceaadda06a4ace74ea4607a1f70b5b90989c7.png";
import eGlobexLogo from "figma:asset/89531ae56a20e0e8617b8a93f98e5559f54f1c05.png";

export function AboutUsPage() {
  const whyChooseUs = [
    {
      icon: Clock,
      title: "20+ Years of Experience",
      description:
        "A long-standing remittance and money-changing company strengthening its foundation with today's technology.",
    },
    {
      icon: DollarSign,
      title: "Transparent & Clear Rates",
      description:
        "No complicated pricing. No hidden fees. Just straightforward exchange and remittance values.",
    },
    {
      icon: Headphones,
      title: "High-Tech, Yet Human",
      description:
        "Smart digital tools supported by real people who care about your transactions.",
    },
    {
      icon: Network,
      title: "One Ecosystem for Everyone",
      description:
        "Personal → Corporate → Agents. All connected in one powerful platform.",
    },
    {
      icon: Store,
      title: "Walk-In + Online Convenience",
      description:
        "Visit us in store or use our digital platform — your choice.",
    },
    {
      icon: BadgeCheck,
      title: "Secure & Compliant",
      description:
        "Regulated in Singapore and committed to responsible financial operations.",
    },
  ];

  const values = [
    {
      icon: DollarSign,
      title: "Transparency",
      description: "Clear communication and honest rates.",
    },
    {
      icon: TrendingUp,
      title: "Efficiency",
      description:
        "Save time, reduce steps, remove unnecessary friction.",
    },
    {
      icon: Shield,
      title: "Security",
      description:
        "Licensed, regulated, compliant, responsible.",
    },
    {
      icon: Users,
      title: "Partnership",
      description:
        "Growth alongside customers, companies & agents.",
    },
    {
      icon: Globe,
      title: "Innovation",
      description:
        "Continuously improving our digital ecosystem.",
    },
  ];

  const compliance = [
    {
      title: "Licensed & Regulated by Central Authority",
      description:
        "Our operations are governed by the Banco Central de Timor-Leste (BCTL).",
      icon: Shield,
      details: [
        "Licensed Money Transfer Operator (MTO) under BCTL",
        "Authorized to provide remittance services to the public",
        "Subject to regulatory oversight and periodic compliance reviews",
        "Operates within a controlled licensing environment (limited issuance of new MTO licenses)",
      ],
    },
    {
      title: "Regulatory Compliance",
      description:
        "We adhere to Timor-Leste's financial regulations, ensuring all transactions meet legal and compliance standards.",
      icon: CheckCircle,
      details: [
        "Anti-Money Laundering (AML)",
        "Counter Financing of Terrorism (CFT)",
        "Customer identification and due diligence (KYC)",
        "Monitoring of transaction purpose and source of funds",
      ],
    },
    {
      title: "Data Protection & Security",
      description:
        "We maintain strong data protection practices aligned with financial sector expectations.",
      icon: Shield,
      details: [
        "Secure handling of customer information",
        "Confidentiality of transaction data",
        "Regular internal controls and system monitoring",
        "Protection against fraud and unauthorized access",
      ],
    },
    {
      title: "Internal Audit and Compliance Checks",
      description:
        "Ongoing monitoring and cooperation with regulatory authorities to ensure compliance.",
      icon: Award,
      details: [
        "Staff training on regulatory requirements",
        "Ongoing monitoring of financial activities",
        "Cooperation with regulatory authorities",
      ],
    },
  ];

  const leadership = [
    {
      name: "David Tan",
      role: "CEO & Co-Founder",
      bio: "15+ years in fintech and banking. Previously VP at DBS Bank, MBA from INSEAD.",
      image: "👨‍💼",
    },
    {
      name: "Sarah Lim",
      role: "CTO & Co-Founder",
      bio: "Former engineering lead at Grab. Computer Science PhD from NUS.",
      image: "👩‍💻",
    },
    {
      name: "Michael Chen",
      role: "CFO",
      bio: "20+ years in finance. Ex-CFO at Sea Limited. CPA and CFA charterholder.",
      image: "👨‍💼",
    },
    {
      name: "Priya Sharma",
      role: "Chief Compliance Officer",
      bio: "Former MAS regulator. Expert in payment regulations and AML compliance.",
      image: "👩‍💼",
    },
    {
      name: "James Wong",
      role: "VP of Business Development",
      bio: "12+ years in partnerships. Built global networks across APAC and Middle East.",
      image: "👨‍💼",
    },
    {
      name: "Emily Ng",
      role: "Head of Customer Experience",
      bio: "Customer service excellence leader. Previously at Singtel and Starhub.",
      image: "👩‍💼",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#DA291C]/10 border border-[#DA291C]/20 backdrop-blur-sm mb-8">
              <Heart className="w-4 h-4 text-[#DA291C]" />
              <span className="text-sm text-[#DA291C] font-medium">
                About Money Home
              </span>
            </div>

            <h1 className="text-6xl lg:text-7xl text-black mb-6">
              Connecting People
              <span className="block text-[#DA291C]">
                Across Borders
              </span>
            </h1>

            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We've been on a mission to make international
              money transfers simple, fast, and affordable for
              everyone.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}

      <section className="py-20 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Our Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <h2 className="text-5xl font-bold text-black mb-4 flex items-center gap-3">
              <span className="text-[#DA291C]">🌍</span> Our
              Story
            </h2>

            <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
              <p className="text-2xl font-semibold text-[#DA291C]">
                Connecting People, Building Trust
              </p>
              <p>
                For more than 20 years, our partners have
                supported communities with reliable money
                transfer services. Money Home builds on that
                legacy, launching a new platform with bold
                ambitions: to expand reach, enhance speed, and
                simplify the way people connect financially
                across borders.
              </p>
              <div className="bg-[#DA291C]/10 border-l-4 border-[#DA291C] p-4 rounded-xl">
                <p className="italic font-medium">
                  Our Mission: To simplify and secure
                  international money transfers by combining
                  decades of trusted partnership with innovative
                  technology, ensuring affordability, speed, and
                  accessibility for every customer.
                </p>
              </div>
              <div className="bg-[#DA291C]/10 border-l-4 border-[#DA291C] p-4 rounded-xl">
                <p className="italic font-medium">
                  Our Vision: To be recognized as the
                  next‑generation remittance platform, setting
                  ambitious new targets for speed,
                  accessibility, and global impact.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Services We Provide */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h3 className="text-3xl font-bold text-center mb-8">
              Services We Provide
            </h3>

            {/* Card 1: RaaS */}
            <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center">
              <div className="text-2xl font-semibold text-[#DA291C] mb-4">
                RaaS Business Model
              </div>
              <p className="text-gray-600 text-base leading-relaxed">
                Remittance as a Service (RaaS) delivers
                flexibility and scalability, empowering
                financial partners to adapt quickly and serve
                diverse customer needs with confidence.
              </p>
              <button className="mt-6 px-6 py-2 rounded-xl bg-[#DA291C] text-white font-medium hover:bg-[#8F0202] transition-colors">
                Learn More →
              </button>
            </div>

            {/* Card 2: Cross-Border Payments */}
            <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center">
              <div className="text-2xl font-semibold text-[#DA291C] mb-4">
                Cross-Border Payments
              </div>
              <p className="text-gray-600 text-base leading-relaxed">
                Seamless Global Transfers — we specialize in
                cross-border payments, providing secure, fast,
                and transparent solutions that meet the growing
                demand for international connectivity.
              </p>
              <button className="mt-6 px-6 py-2 rounded-xl bg-[#DA291C] text-white font-medium hover:bg-[#8F0202] transition-colors">
                Learn More →
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 px-6 lg:px-8 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          {/* Core Values */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h3 className="text-4xl lg:text-5xl text-black mb-4">
              Our Values
            </h3>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white border border-gray-200 rounded-2xl p-6 text-center shadow-md"
              >
                <div className="w-14 h-14 bg-[#DA291C]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-[#DA291C]/20">
                  <value.icon className="w-7 h-7 text-[#DA291C]" />
                </div>
                <h4 className="text-lg text-black mb-3">
                  {value.title}
                </h4>
                <p className="text-sm text-gray-600">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Partners Section */}
      <section className="py-20 px-6 lg:px-8 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl text-black mb-4">
              Our Partners
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Trusted partnerships that enable us to serve you
              better across the globe
            </p>
          </motion.div>

          {/* Partner Logos Grid - Premium Design */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {/* Maybank */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0 }}
              className="bg-white backdrop-blur-xl border border-white/[0.2] rounded-2xl p-8 hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-300 flex items-center justify-center group hover:scale-105 min-h-[160px]"
            >
              <img
                src={maybankLogo}
                alt="Maybank"
                className="w-full h-auto max-h-20 object-contain"
              />
            </motion.div>

            {/* BSI Bank Indonesia */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white backdrop-blur-xl border border-white/[0.2] rounded-2xl p-8 hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-300 flex items-center justify-center group hover:scale-105 min-h-[160px]"
            >
              <img
                src={bsiLogo}
                alt="BSI Bank Indonesia"
                className="w-full h-auto max-h-20 object-contain"
              />
            </motion.div>

            {/* BCA */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white backdrop-blur-xl border border-white/[0.2] rounded-2xl p-8 hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-300 flex items-center justify-center group hover:scale-105 min-h-[160px]"
            >
              <img
                src="/imports/BCA.png"
                alt="BCA"
                className="w-full h-auto max-h-20 object-contain"
              />
            </motion.div>

            {/* Terrapay */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-white backdrop-blur-xl border border-white/[0.2] rounded-2xl p-8 hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-300 flex items-center justify-center group hover:scale-105 min-h-[160px]"
            >
              <img
                src="/app/components/imports/BCA.png"
                alt="Terrapay"
                className="w-full h-auto max-h-20 object-contain"
              />
            </motion.div>

            {/* Lian Lian Global */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-white backdrop-blur-xl border border-white/[0.2] rounded-2xl p-8 hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-300 flex items-center justify-center group hover:scale-105 min-h-[160px]"
            >
              <img
                src="/imports/image-5.png"
                alt="Lian Lian Global"
                className="w-full h-auto max-h-20 object-contain"
              />
            </motion.div>

            {/* SingX */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="bg-white backdrop-blur-xl border border-white/[0.2] rounded-2xl p-8 hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-300 flex items-center justify-center group hover:scale-105 min-h-[160px]"
            >
              <img
                src={singXLogo}
                alt="SingX"
                className="w-full h-auto max-h-20 object-contain"
              />
            </motion.div>

            {/* E-Globex */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="bg-white backdrop-blur-xl border border-white/[0.2] rounded-2xl p-8 hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-300 flex items-center justify-center group hover:scale-105 min-h-[160px]"
            >
              <img
                src={eGlobexLogo}
                alt="E-Globex"
                className="w-full h-auto max-h-20 object-contain"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Compliance Section */}
      <section className="py-20 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl text-black mb-4">
              Compliance & Security
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We operate in full compliance with the regulatory
              framework of Timor-Leste to ensure secure,
              transparent, and reliable financial services.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {compliance.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white border border-gray-200 rounded-2xl p-8 shadow-md"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-[#DA291C]/10 rounded-xl flex items-center justify-center flex-shrink-0 border border-[#DA291C]/20">
                    <item.icon className="w-6 h-6 text-[#DA291C]" />
                  </div>
                  <div>
                    <h3 className="text-2xl text-black mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600">
                      {item.description}
                    </p>
                  </div>
                </div>
                <ul className="space-y-2">
                  {item.details.map((detail, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-gray-700"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-[#DA291C]" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Future Section */}
      <section
        id="our-future"
        className="py-20 px-6 lg:px-8 bg-white"
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white border border-gray-200 rounded-3xl p-12 shadow-xl"
          >
            <Rocket className="w-16 h-16 text-[#DA291C] mx-auto mb-6" />
            <h2 className="text-4xl lg:text-5xl text-black mb-6">
              Our Future
            </h2>
            <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
              <p>
                We're expanding our partner network, upgrading
                our backend systems, and introducing new digital
                platforms that will make managing and sending
                money even easier.
              </p>
              <p className="text-xl text-black">
                Money Home is ready for the next stage — and
                we're bringing our customers with us.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}