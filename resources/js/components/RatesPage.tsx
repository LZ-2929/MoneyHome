import { motion } from "motion/react";
import {
  TrendingUp,
  DollarSign,
  Eye,
  ArrowRight,
} from "lucide-react";
import { Button } from "./ui/button";

const rates = [
  {
    currency: "SGD",
    flag: "SG",
    name: "Singapore Dollar",
    rate: "1.26",
    change: "+0.2%",
  },
  //{ currency: 'EUR', flag: 'EU', name: 'Euro', rate: '0.68', change: '+0.1%' },
  //{ currency: 'GBP', flag: 'GB', name: 'British Pound', rate: '0.58', change: '-0.1%' },
  {
    currency: "MYR",
    flag: "MY",
    name: "Malaysian Ringgit",
    rate: "3.32",
    change: "+0.3%",
  },
  //{ currency: 'INR', flag: 'IN', name: 'Indian Rupee', rate: '61.45', change: '+0.5%' },
  {
    currency: "CNY",
    flag: "CN",
    name: "Chinese Yuan",
    rate: "5.32",
    change: "+0.2%",
  },
  //{ currency: 'JPY', flag: 'JP', name: 'Japanese Yen', rate: '111.23', change: '-0.2%' },
  {
    currency: "AUD",
    flag: "AU",
    name: "Australian Dollar",
    rate: "1.13",
    change: "+0.1%",
  },
  //{ currency: 'THB', flag: 'TH', name: 'Thai Baht', rate: '25.67', change: '+0.4%' },
  {
    currency: "IDR",
    flag: "ID",
    name: "Indonesian Rupiah",
    rate: "11,542",
    change: "+0.3%",
  },
  //{ currency: 'CAD', flag: 'CA', name: 'Canadian Dollar', rate: '1.02', change: '+0.2%' },
  //{ currency: 'HKD', flag: 'HK', name: 'Hong Kong Dollar', rate: '5.78', change: '+0.1%' },
  //{ currency: 'KRW', flag: 'KR', name: 'South Korean Won', rate: '975.32', change: '+0.3%' },
  //{ currency: 'NZD', flag: 'NZ', name: 'New Zealand Dollar', rate: '1.21', change: '+0.2%' },
  //{ currency: 'PHP', flag: 'PH', name: 'Philippine Peso', rate: '41.23', change: '+0.4%' },
  //{ currency: 'CHF', flag: 'CH', name: 'Swiss Franc', rate: '0.65', change: '-0.1%' },
  //{ currency: 'TWD', flag: 'TW', name: 'Taiwan Dollar', rate: '23.45', change: '+0.2%' },
  //{ currency: 'BDT', flag: 'BD', name: 'Bangladeshi Taka', rate: '89.45', change: '+0.5%' },
  //{ currency: 'LKR', flag: 'LK', name: 'Sri Lankan Rupee', rate: '237.85', change: '+0.3%' },
  //{ currency: 'NPR', flag: 'NP', name: 'Nepalese Rupee', rate: '98.32', change: '+0.4%' },
  //{ currency: 'PKR', flag: 'PK', name: 'Pakistani Rupee', rate: '206.45', change: '+0.5%' },
  //{ currency: 'VND', flag: 'VN', name: 'Vietnamese Dong', rate: '18,234', change: '+0.3%' },
];

export function RatesPage() {
  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl lg:text-6xl text-black mb-6">
            Live Exchange{" "}
            <span className="text-[#DA291C]">Rates</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real-time currency exchange rates updated every
            minute
          </p>
          <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#DA291C]/10 border border-[#DA291C]/30">
            <TrendingUp className="w-4 h-4 text-[#DA291C]" />
            <span className="text-sm text-[#DA291C] font-medium">
              Updated in real-time
            </span>
          </div>
        </motion.div>

        {/* Rates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {rates.map((rate, index) => (
            <motion.div
              key={rate.currency}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.05,
              }}
              className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-[#DA291C]/30 transition-all shadow-md"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-2xl">
                    {rate.flag === "SGD"
                      ? "SG"
                      : rate.flag === "MY"
                        ? "🇲🇾"
                        : rate.flag === "CN"
                          ? "🇨🇳"
                          : rate.flag === "AU"
                            ? "🇦🇺"
                            : rate.flag === "ID"
                              ? "🇮🇩"
                              : "SG"}
                  </div>
                  <div>
                    <div className="text-xl text-black">
                      {rate.currency}
                    </div>
                    <div className="text-sm text-gray-600">
                      {rate.name}
                    </div>
                  </div>
                </div>
                <div
                  className={
                    rate.change.startsWith("+")
                      ? "bg-[#DA291C]/10 text-[#DA291C]"
                      : "bg-red-50 text-red-600"
                  }
                  style={{
                    padding: "4px 8px",
                    borderRadius: "6px",
                    fontSize: "12px",
                    fontWeight: "500",
                  }}
                >
                  {rate.change}
                </div>
              </div>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-sm text-gray-500">
                  1 USD =
                </span>
                <span className="text-3xl text-black">
                  {rate.rate}
                </span>
                <span className="text-sm text-gray-500">
                  {rate.currency}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Why Choose Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl lg:text-5xl text-black mb-4">
            Why Choose Our Rates
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We offer transparent, competitive exchange rates
            with no surprises
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white border border-gray-200 rounded-3xl p-8 text-center hover:border-[#DA291C]/30 transition-all shadow-md"
          >
            <div className="w-16 h-16 bg-[#DA291C]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-[#DA291C]/20">
              <TrendingUp className="w-8 h-8 text-[#DA291C]" />
            </div>
            <h3 className="text-2xl text-black mb-4">
              Competitive Rates
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Get some of the best exchange rates in Singapore
              with live market-based pricing
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white border border-gray-200 rounded-3xl p-8 text-center hover:border-[#DA291C]/30 transition-all shadow-md"
          >
            <div className="w-16 h-16 bg-[#DA291C]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-[#DA291C]/20">
              <DollarSign className="w-8 h-8 text-[#DA291C]" />
            </div>
            <h3 className="text-2xl text-black mb-4">
              No Hidden Fees
            </h3>
            <p className="text-gray-600 leading-relaxed">
              What you see is what you get. All fees and rates
              are displayed upfront
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white border border-gray-200 rounded-3xl p-8 text-center hover:border-[#DA291C]/30 transition-all shadow-md"
          >
            <div className="w-16 h-16 bg-[#DA291C]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-[#DA291C]/20">
              <Eye className="w-8 h-8 text-[#DA291C]" />
            </div>
            <h3 className="text-2xl text-black mb-4">
              Full Transparency
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Track your transaction in real-time and see
              exactly how much your recipient gets
            </p>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Button
            size="lg"
            className="bg-[#DA291C] hover:bg-[#8F0202] text-white shadow-lg shadow-[#DA291C]/20 px-12 py-7 text-lg rounded-xl"
          >
            Send Money Now
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <p className="text-sm text-gray-500 mt-4">
            Start sending money with our best rates today
          </p>
        </motion.div>
      </div>
    </div>
  );
}