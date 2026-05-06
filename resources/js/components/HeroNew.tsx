import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Shield, TrendingUp, Zap, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

const currencyData = [
  { code: 'AUD', name: 'Australian Dollar', flag: 'AU', rate: 1.13 },
  { code: 'BDT', name: 'Bangladeshi Taka', flag: 'BD', rate: 89.45 },
  { code: 'CAD', name: 'Canadian Dollar', flag: 'CA', rate: 1.02 },
  { code: 'CHF', name: 'Swiss Franc', flag: 'CH', rate: 0.65 },
  { code: 'CNY', name: 'Chinese Yuan', flag: 'CN', rate: 5.32 },
  { code: 'EUR', name: 'Euro', flag: 'EU', rate: 0.68 },
  { code: 'GBP', name: 'British Pound', flag: 'GB', rate: 0.58 },
  { code: 'HKD', name: 'Hong Kong Dollar', flag: 'HK', rate: 5.78 },
  { code: 'IDR', name: 'Indonesian Rupiah', flag: 'ID', rate: 11542 },
  { code: 'INR', name: 'Indian Rupee', flag: 'IN', rate: 61.45 },
  { code: 'JPY', name: 'Japanese Yen', flag: 'JP', rate: 111.23 },
  { code: 'KRW', name: 'South Korean Won', flag: 'KR', rate: 975.32 },
  { code: 'LKR', name: 'Sri Lankan Rupee', flag: 'LK', rate: 237.85 },
  { code: 'MYR', name: 'Malaysian Ringgit', flag: 'MY', rate: 3.32 },
  { code: 'NPR', name: 'Nepalese Rupee', flag: 'NP', rate: 98.32 },
  { code: 'NZD', name: 'New Zealand Dollar', flag: 'NZ', rate: 1.21 },
  { code: 'PHP', name: 'Philippine Peso', flag: 'PH', rate: 41.23 },
  { code: 'PKR', name: 'Pakistani Rupee', flag: 'PK', rate: 206.45 },
  { code: 'SGD', name: 'Singapore Dollar', flag: 'SG', rate: 1.0 },
  { code: 'THB', name: 'Thai Baht', flag: 'TH', rate: 25.67 },
  { code: 'TWD', name: 'Taiwan Dollar', flag: 'TW', rate: 23.45 },
  { code: 'USD', name: 'US Dollar', flag: 'US', rate: 0.74 },
  { code: 'VND', name: 'Vietnamese Dong', flag: 'VN', rate: 18234 },
];

const exchangeRates: Record<string, number> = currencyData.reduce((acc, curr) => {
  acc[curr.code] = curr.rate;
  return acc;
}, {} as Record<string, number>);

interface HeroNewProps {
  onNavigate?: (page: string) => void;
}

export function HeroNew({ onNavigate }: HeroNewProps) {
  const [amount, setAmount] = useState('1000');
  const [sourceCurrency, setSourceCurrency] = useState('SGD');
  const [currency, setCurrency] = useState('USD');

  const convertedAmount = (parseFloat(amount) || 0) * (exchangeRates[currency] / exchangeRates[sourceCurrency]);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* White Background with Subtle Pattern */}
      <div className="absolute inset-0 bg-white" />
      
      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,123,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,123,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_90%)]" />
      
      {/* Soft Accent Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 -left-48 w-[600px] h-[600px] bg-[#DA291C]/5 rounded-full blur-[150px]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-[#DA291C]/3 rounded-full blur-[140px]"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-10"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#DA291C]/10 border border-[#DA291C]/30 backdrop-blur-sm shadow-sm"
            >
              <Zap className="w-4 h-4 text-[#DA291C]" />
              <span className="text-sm text-[#DA291C] font-medium">Instant & Secure Transfers</span>
            </motion.div>

            {/* Headlines */}
            <div className="space-y-6">
              <h1 className="text-6xl sm:text-7xl lg:text-8xl tracking-tight leading-[1.05]">
                <span className="block text-black">Send Money</span>
                <span className="block text-[#DA291C]">
                  Anywhere, Instantly.
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 max-w-xl leading-relaxed">
                Fast, transparent currency exchange. No hidden fees. Real-time rates. Safe, convenient, and reliable.
              </p>
            </div>

            {/* Feature Pills */}
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-50 border border-gray-200">
                <Shield className="w-4 h-4 text-[#DA291C]" />
                <span className="text-sm text-gray-700">No Hidden Fees</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-50 border border-gray-200">
                <TrendingUp className="w-4 h-4 text-[#DA291C]" />
                <span className="text-sm text-gray-700">Real-Time Exchange Rates</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-50 border border-gray-200">
                <Zap className="w-4 h-4 text-[#DA291C]" />
                <span className="text-sm text-gray-700">Bank-Level Security</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                size="lg"
                onClick={() => {
                  if (onNavigate) {
                    onNavigate('contact');
                    setTimeout(() => {
                      const element = document.getElementById('send-message');
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }, 100);
                  }
                }}
                className="bg-[#DA291C] hover:bg-[#8F0202] text-white shadow-lg shadow-[#DA291C]/20 px-12 py-7 text-lg rounded-xl group"
              >
                Send Money Now
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button 
                size="lg" 
                variant="outline"
                onClick={() => {
                  document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="border-2 border-gray-300 hover:border-gray-400 text-black hover:bg-gray-50 bg-transparent px-12 py-7 text-lg rounded-xl transition-all duration-300"
              >
                How it Works
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Content - Calculator Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            {/* Card with Soft Shadow */}
            <div className="relative bg-white border border-gray-200 rounded-3xl p-10 pb-16 shadow-2xl">
              
              <div className="relative z-10 space-y-8">
                {/* Card Header */}
                <div>
                  <h3 className="text-2xl text-black mb-2">Live Exchange Calculator</h3>
                  <p className="text-sm text-gray-600">Check rates instantly</p>
                </div>

                {/* You Send */}
                <div className="space-y-3">
                  <label className="text-sm text-gray-600 font-medium">You Send</label>
                  <div className="relative bg-gray-50 border border-gray-200 rounded-xl h-16 flex items-center px-4 gap-3">
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="flex-1 bg-transparent border-0 text-black text-2xl outline-none focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      placeholder="1000"
                    />
                    <Select value={sourceCurrency} onValueChange={setSourceCurrency}>
                      <SelectTrigger className="w-auto border-0 bg-transparent h-auto p-0 focus:ring-0 focus:ring-offset-0">
                        <div className="flex items-center gap-2 text-black text-base">
                          <img 
                            src={`https://flagcdn.com/24x18/${currencyData.find(c => c.code === sourceCurrency)?.flag.toLowerCase()}.png`}
                            alt={sourceCurrency}
                            className="w-6 h-auto rounded-sm"
                          />
                          <span>{sourceCurrency}</span>
                        </div>
                      </SelectTrigger>
                      <SelectContent>
                        {currencyData.map((curr) => (
                          <SelectItem key={curr.code} value={curr.code}>
                            <div className="flex items-center gap-2 text-gray-600">
                              <img 
                                src={`https://flagcdn.com/24x18/${curr.flag.toLowerCase()}.png`}
                                alt={curr.code}
                                className="w-6 h-auto rounded-sm"
                              />
                              <span>{curr.code}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Divider with Arrow */}
                <div className="flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-[#DA291C] flex items-center justify-center shadow-lg shadow-[#DA291C]/30">
                    <ArrowRight className="w-5 h-5 text-white rotate-90" />
                  </div>
                </div>

                {/* They Receive */}
                <div className="space-y-3">
                  <label className="text-sm text-gray-600 font-medium">They Receive</label>
                  <div className="relative bg-gray-50 border border-gray-200 rounded-xl h-16 flex items-center px-4 gap-3">
                    <div className="flex-1 text-black text-2xl">
                      {convertedAmount.toFixed(2)}
                    </div>
                    <Select value={currency} onValueChange={setCurrency}>
                      <SelectTrigger className="w-auto border-0 bg-transparent h-auto p-0 focus:ring-0 focus:ring-offset-0">
                        <div className="flex items-center gap-2 text-black text-base">
                          <img 
                            src={`https://flagcdn.com/24x18/${currencyData.find(c => c.code === currency)?.flag.toLowerCase()}.png`}
                            alt={currency}
                            className="w-6 h-auto rounded-sm"
                          />
                          <span>{currency}</span>
                        </div>
                      </SelectTrigger>
                      <SelectContent>
                        {currencyData.map((curr) => (
                          <SelectItem key={curr.code} value={curr.code}>
                            <div className="flex items-center gap-2 text-gray-600">
                              <img 
                                src={`https://flagcdn.com/24x18/${curr.flag.toLowerCase()}.png`}
                                alt={curr.code}
                                className="w-6 h-auto rounded-sm"
                              />
                              <span>{curr.code}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Exchange Details */}
                <div className="pt-4 border-t border-gray-200 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Live Exchange Rate</span>
                    <span className="text-black font-medium">1 {sourceCurrency} = {(exchangeRates[currency] / exchangeRates[sourceCurrency]).toFixed(4)} {currency}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Fee</span>
                    <span className="text-[#DA291C] font-medium">$0.00</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Delivery Time</span>
                    <span className="text-[#DA291C] font-medium">6 Hours</span>
                  </div>
                </div>

                {/* CTA Button */}
                <Button className="w-full bg-[#DA291C] hover:bg-[#8F0202] text-white h-14 rounded-xl shadow-lg shadow-[#DA291C]/30 hover:shadow-[#DA291C]/50 transition-all duration-300">
                  Start Transfer
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
