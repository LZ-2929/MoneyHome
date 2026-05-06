import { motion } from 'motion/react';
import { useState } from 'react';
import { ArrowDownUp, TrendingDown } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

export function ExchangeCalculator() {
  const [amount, setAmount] = useState('1000');
  const [fromCurrency, setFromCurrency] = useState('SGD');
  const [toCurrency, setToCurrency] = useState('USD');

  const currencies = ['AUD', 'BDT', 'CAD', 'CHF', 'CNY', 'EUR', 'GBP', 'HKD', 'IDR', 'INR', 'JPY', 'KRW', 'LKR', 'MYR', 'NPR', 'NZD', 'PHP', 'PKR', 'SGD', 'THB', 'TWD', 'USD', 'VND'];
  const rate = 0.92;
  const convertedAmount = (parseFloat(amount) || 0) * rate;

  const handleSwapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 to-blue-950/30" />
      
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl text-white mb-4">
            Live Exchange Calculator
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Check real-time rates and see exactly how much your recipient will get
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto"
        >
          {/* Glassmorphic Calculator Card */}
          <div className="relative group">
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl opacity-20 group-hover:opacity-30 blur-xl transition-opacity duration-500" />
            
            {/* Card */}
            <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/20 rounded-3xl p-8 sm:p-10 shadow-2xl">
              <div className="space-y-6">
                {/* You Send */}
                <div className="space-y-3">
                  <label className="text-sm text-gray-300">You send</label>
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <Input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="bg-white/5 border-white/10 text-white text-2xl h-14 focus:border-blue-400/50 focus:ring-blue-400/20"
                        placeholder="0.00"
                      />
                    </div>
                    <select
                      value={fromCurrency}
                      onChange={(e) => setFromCurrency(e.target.value)}
                      className="bg-white/5 border border-white/10 rounded-lg px-4 text-white focus:outline-none focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/20"
                    >
                      {currencies.map(curr => (
                        <option key={curr} value={curr} className="bg-slate-900">{curr}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Swap Button */}
                <div className="flex justify-center">
                  <button
                    onClick={handleSwapCurrencies}
                    className="w-12 h-12 bg-blue-500/20 hover:bg-blue-500/30 rounded-full flex items-center justify-center backdrop-blur-sm border border-blue-400/30 hover:border-blue-400/50 transition-all duration-300 group/swap"
                  >
                    <ArrowDownUp className="w-5 h-5 text-blue-400 group-hover/swap:rotate-180 transition-transform duration-300" />
                  </button>
                </div>

                {/* They Receive */}
                <div className="space-y-3">
                  <label className="text-sm text-gray-300">They receive</label>
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <div className="bg-white/5 border border-white/10 rounded-lg px-4 h-14 flex items-center">
                        <span className="text-white text-2xl">
                          {convertedAmount.toFixed(2)}
                        </span>
                      </div>
                    </div>
                    <select
                      value={toCurrency}
                      onChange={(e) => setToCurrency(e.target.value)}
                      className="bg-white/5 border border-white/10 rounded-lg px-4 text-white focus:outline-none focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/20"
                    >
                      {currencies.map(curr => (
                        <option key={curr} value={curr} className="bg-slate-900">{curr}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-white/10 my-6" />

                {/* Rate Info */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Exchange rate</span>
                    <div className="flex items-center gap-2">
                      <TrendingDown className="w-4 h-4 text-green-400" />
                      <span className="text-white">1 {fromCurrency} = {rate} {toCurrency}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Transfer fee</span>
                    <span className="text-green-400">$0.00 (Free)</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Delivery time</span>
                    <span className="text-white">Instant</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Total to pay</span>
                    <span className="text-white text-lg">{amount} {fromCurrency}</span>
                  </div>
                </div>

                {/* CTA Button */}
                <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg shadow-blue-500/50 hover:shadow-blue-500/70 transition-all duration-300 py-6 mt-6">
                  Continue with Transfer
                </Button>

                <p className="text-xs text-center text-gray-400 mt-4">
                  Rate updates every 60 seconds • Secured by 256-bit encryption
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}