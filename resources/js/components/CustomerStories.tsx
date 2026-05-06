import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    quote: "Money Home makes cross-border transfers stress-free and reliable.",
    author: "Sarah M.",
    role: "Business Owner",
    rating: 5,
  },
  {
    quote: "Fair rates and fast service — exactly what I need every month.",
    author: "James L.",
    role: "Expat Professional",
    rating: 5,
  },
  {
    quote: "20 years of consistent quality. They've earned my trust completely.",
    author: "Priya K.",
    role: "Regular Customer",
    rating: 5,
  },
  {
    quote: "The transparency in pricing sets them apart from competitors.",
    author: "Michael T.",
    role: "Entrepreneur",
    rating: 5,
  },
];

export function CustomerStories() {
  return (
    <section className="relative py-32 overflow-hidden bg-gray-50">
      {/* Soft Accents */}
      <div className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-[#DA291C]/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/4 right-0 w-[600px] h-[600px] bg-[#DA291C]/3 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl lg:text-6xl text-black mb-6">
            Stories of <span className="text-[#DA291C]">Trust</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Trusted by thousands for fast, secure money transfers
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              {/* Glow Effect on Hover */}
              <div className="absolute -inset-[1px] bg-gradient-to-br from-[#DA291C]/20 to-transparent rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Card */}
              <div className="relative bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-all duration-500">
                {/* Icon */}
                <div className="mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#DA291C]/10 flex items-center justify-center">
                    <Quote className="w-6 h-6 text-[#DA291C]" />
                  </div>
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#DA291C] text-[#DA291C]" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-700 mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>

                {/* Author */}
                <div className="border-t border-gray-200 pt-4">
                  <p className="text-black font-semibold">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-gray-600">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
