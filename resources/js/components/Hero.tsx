import { motion } from 'motion/react';
import { ArrowRight, Zap, Shield, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Premium Dark Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A0E27] via-[#0D1433] to-[#0A0E27]" />
      
      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_80%)]" />
      
      {/* Animated Glow Elements - Minimal */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px]"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.4, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white space-y-10"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-sm"
            >
              <Zap className="w-4 h-4 text-emerald-400" />
              <span className="text-sm text-emerald-300">Instant & Secure Transfers</span>
            </motion.div>

            {/* Headlines */}
            <div className="space-y-6">
              <h1 className="text-6xl sm:text-7xl lg:text-8xl tracking-tight leading-[1.1]">
                <span className="block text-white">Send Money</span>
                <span className="block bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-400 bg-clip-text text-transparent">
                  Anywhere, Instantly
                </span>
              </h1>
              
              <p className="text-xl text-gray-400 max-w-xl leading-relaxed">
                No Hidden Fees. Real-Time Rates. Bank-Level Security.
              </p>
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
                className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg shadow-emerald-500/20 px-12 py-7 text-lg rounded-xl group" 
                asChild
              >
                <a href="#calculator">
                  Send Money Now
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button 
                size="lg" 
                className="bg-white/[0.03] hover:bg-white/[0.08] backdrop-blur-sm border-2 border-white/[0.1] hover:border-white/[0.2] text-white transition-all duration-300 px-10 py-7 text-lg rounded-xl" 
                asChild
              >
                <a href="#how-it-works">See How It Works</a>
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-3 gap-8 pt-8 border-t border-white/[0.08]"
            >
              <div>
                <div className="text-4xl text-emerald-400 mb-1">$2.5B+</div>
                <div className="text-sm text-gray-500">Transferred</div>
              </div>
              <div>
                <div className="text-4xl text-emerald-400 mb-1">150+</div>
                <div className="text-sm text-gray-500">Countries</div>
              </div>
              <div>
                <div className="text-4xl text-emerald-400 mb-1">5M+</div>
                <div className="text-sm text-gray-500">Users</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Exchange Rate Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative"
          >
            {/* Main Card */}
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative z-10 max-w-lg mx-auto"
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-3xl blur-3xl" />
              
              {/* Glass Card */}
              <div className="relative bg-gradient-to-br from-white/[0.08] to-white/[0.03] backdrop-blur-2xl border border-white/[0.1] rounded-3xl p-10 shadow-2xl">
                <div className="space-y-8">
                  {/* You Send */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-400 uppercase tracking-wider">You Send</div>
                      <div className="px-4 py-2 bg-white/[0.05] rounded-xl text-sm text-white border border-white/[0.1]">SGD</div>
                    </div>
                    <input 
                      type="text" 
                      value="1,000.00" 
                      className="w-full text-5xl text-white bg-transparent border-none outline-none"
                      readOnly
                    />
                  </div>
                  
                  {/* Exchange Icon */}
                  <div className="flex items-center justify-center py-2">
                    <div className="w-14 h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-emerald-500/20">
                      <TrendingUp className="w-7 h-7 text-emerald-400" />
                    </div>
                  </div>

                  {/* They Receive */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-400 uppercase tracking-wider">They Receive</div>
                      <div className="px-4 py-2 bg-white/[0.05] rounded-xl text-sm text-white border border-white/[0.1]">USD</div>
                    </div>
                    <div className="text-5xl text-white">750.00</div>
                  </div>

                  {/* Details */}
                  <div className="pt-6 space-y-4 border-t border-white/[0.08]">
                    <div className="flex justify-between text-[15px]">
                      <span className="text-gray-400">Exchange Rate</span>
                      <span className="text-white">1.00 SGD = 0.75 USD</span>
                    </div>
                    <div className="flex justify-between text-[15px]">
                      <span className="text-gray-400">Fee</span>
                      <span className="text-emerald-400">$0.00</span>
                    </div>
                    <div className="flex justify-between text-[15px]">
                      <span className="text-gray-400">Delivery Time</span>
                      <span className="text-white">Instant</span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Button className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg shadow-emerald-500/25 transition-all duration-300 py-7 text-lg rounded-xl">
                    Send Money Now
                  </Button>
                </div>
              </div>
            </motion.div>

            {/* Floating Trust Badges */}
            <motion.div
              animate={{
                y: [0, -12, 0],
                rotate: [0, 3, 0]
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
              className="absolute top-16 -left-8 bg-gradient-to-br from-white/[0.08] to-white/[0.03] backdrop-blur-2xl border border-white/[0.1] rounded-2xl p-5 shadow-2xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center border border-emerald-500/20">
                  <Shield className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 uppercase tracking-wider">Secured</div>
                  <div className="text-sm text-white">Bank-Level</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{
                y: [0, -8, 0],
                rotate: [0, -3, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5
              }}
              className="absolute bottom-24 -right-6 bg-gradient-to-br from-white/[0.08] to-white/[0.03] backdrop-blur-2xl border border-white/[0.1] rounded-2xl p-5 shadow-2xl"
            >
              <div className="text-xs text-gray-400 uppercase tracking-wider mb-2">Live Rate</div>
              <div className="text-3xl text-white">0.75</div>
              <div className="text-xs text-emerald-400 mt-1">Updated now</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}