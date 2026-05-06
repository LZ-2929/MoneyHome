import { motion } from 'motion/react';
import { ArrowRight, Download, Sparkles } from 'lucide-react';
import { Button } from './ui/button';

export function CallToAction() {
  return (
    <section className="relative py-32 overflow-hidden bg-white">
      {/* Subtle Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,123,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,123,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
      
      {/* Soft Accent Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-[#DA291C]/5 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Soft Shadow */}
            <div className="absolute -inset-[2px] bg-[#DA291C]/10 rounded-[40px] blur-2xl opacity-50" />
            
            {/* Main Card */}
            <div className="relative bg-white border border-gray-200 rounded-[40px] p-16 text-center shadow-2xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-5xl lg:text-6xl text-black mb-6">
                  Experience <span className="text-[#DA291C]">Smarter, Faster</span><br />
                  Global Payments
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12">
                  Join thousands of customers who trust Money Home for fast, affordable, and secure money transfers.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    size="lg"
                    className="bg-[#DA291C] hover:bg-[#8F0202] text-white shadow-lg shadow-[#DA291C]/20 px-12 py-7 text-lg rounded-xl group"
                  >
                    Get Started Now
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>

                {/* Trust Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="mt-12 flex items-center justify-center gap-2 text-sm text-gray-600"
                >
                  <Sparkles className="w-4 h-4 text-[#DA291C]" />
                  <span>Trusted by 100,000+ customers worldwide</span>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
