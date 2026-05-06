import { motion } from 'motion/react';
import { Smartphone, Apple, PlayCircle, QrCode } from 'lucide-react';
import { Button } from './ui/button';

export function AppDownload() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-purple-950 to-slate-950" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
          animate={{
            scale: [1.3, 1, 1.3],
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Glassmorphic Container */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl opacity-20 blur-2xl" />
            
            {/* Card */}
            <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/20 rounded-3xl p-12 lg:p-16">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <div className="space-y-8">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-400/20 backdrop-blur-sm mb-6">
                      <Smartphone className="w-4 h-4 text-blue-400" />
                      <span className="text-sm text-blue-200">Available on Mobile</span>
                    </div>

                    <h2 className="text-4xl sm:text-5xl text-white mb-6">
                      Send Money On The Go
                    </h2>
                    <p className="text-xl text-gray-300 leading-relaxed">
                      Download our mobile app and send money anywhere, anytime. Available for iOS and Android.
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-3 text-gray-300">
                      <div className="w-2 h-2 bg-blue-400 rounded-full" />
                      <span>Biometric authentication for extra security</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-300">
                      <div className="w-2 h-2 bg-blue-400 rounded-full" />
                      <span>Push notifications for all transactions</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-300">
                      <div className="w-2 h-2 bg-blue-400 rounded-full" />
                      <span>Manage multiple recipients easily</span>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="flex flex-col sm:flex-row gap-4 pt-4"
                  >
                    <Button size="lg" className="bg-black hover:bg-gray-900 text-white shadow-lg hover:shadow-xl transition-all duration-300 px-6 group">
                      <Apple className="mr-2 w-6 h-6" />
                      <div className="text-left">
                        <div className="text-xs opacity-80">Download on the</div>
                        <div className="text-sm">App Store</div>
                      </div>
                    </Button>
                    <Button size="lg" className="bg-black hover:bg-gray-900 text-white shadow-lg hover:shadow-xl transition-all duration-300 px-6 group">
                      <PlayCircle className="mr-2 w-6 h-6" />
                      <div className="text-left">
                        <div className="text-xs opacity-80">Get it on</div>
                        <div className="text-sm">Google Play</div>
                      </div>
                    </Button>
                  </motion.div>
                </div>

                {/* Right Content - QR Code & Phone Mockup */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="relative"
                >
                  <div className="relative max-w-sm mx-auto">
                    {/* QR Code Card */}
                    <motion.div
                      animate={{
                        y: [0, -10, 0],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="bg-white/90 backdrop-blur-xl rounded-2xl p-8 shadow-2xl"
                    >
                      <div className="text-center space-y-4">
                        <div className="w-48 h-48 mx-auto bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center">
                          <QrCode className="w-32 h-32 text-slate-800" />
                        </div>
                        <p className="text-sm text-slate-700">
                          Scan to download the app
                        </p>
                      </div>
                    </motion.div>

                    {/* Floating rating badge */}
                    <motion.div
                      animate={{
                        y: [0, -8, 0],
                        rotate: [0, 3, 0]
                      }}
                      transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1
                      }}
                      className="absolute -top-4 -right-4 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-2xl p-4 shadow-xl"
                    >
                      <div className="text-center">
                        <div className="text-2xl text-white">4.9</div>
                        <div className="text-xs text-white/80">★★★★★</div>
                        <div className="text-xs text-white/80 mt-1">App Rating</div>
                      </div>
                    </motion.div>

                    {/* Floating downloads badge */}
                    <motion.div
                      animate={{
                        y: [0, -12, 0],
                        rotate: [0, -3, 0]
                      }}
                      transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.5
                      }}
                      className="absolute -bottom-4 -left-4 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl p-4 shadow-xl"
                    >
                      <div className="text-center text-white">
                        <div className="text-2xl">5M+</div>
                        <div className="text-xs opacity-80">Downloads</div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
