import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Shield, Clock, HeartPulse } from 'lucide-react';
import { cn } from '../components/layout/utils';

const services = [
  {
    title: 'Advanced Cardiology',
    description: 'State-of-the-art heart care with precision diagnostics and personalized treatment plans.',
    icon: HeartPulse,
    image: 'https://picsum.photos/seed/cardiology/600/400',
  },
  {
    title: 'Neurological Excellence',
    description: 'Comprehensive care for complex neurological conditions using the latest technology.',
    icon: Shield,
    image: 'https://picsum.photos/seed/neurology/600/400',
  },
  {
    title: '24/7 Concierge Care',
    description: 'Round-the-clock access to your dedicated medical team, whenever you need them.',
    icon: Clock,
    image: 'https://picsum.photos/seed/concierge/600/400',
  },
];

const testimonials = [
  {
    name: 'Eleanor Vance',
    role: 'Patient',
    content: 'The level of care and attention to detail at Lumina is unparalleled. It truly feels like a five-star experience from the moment you walk in.',
    rating: 5,
  },
  {
    name: 'James Sterling',
    role: 'Patient',
    content: 'State-of-the-art facilities combined with incredibly compassionate doctors. They saved my life and made the recovery process seamless.',
    rating: 5,
  },
  {
    name: 'Sophia Laurent',
    role: 'Patient',
    content: 'I have never felt so heard by medical professionals. The personalized approach here is exactly what healthcare should be.',
    rating: 5,
  },
];

export function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/luxuryclinic/1920/1080"
            alt="Luxury Clinic Interior"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent" />
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="max-w-3xl space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-100 text-primary-700 text-sm font-medium tracking-wide"
            >
              <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
              Welcome to the Future of Healthcare
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
              className="text-5xl md:text-7xl font-serif font-medium leading-tight text-slate-900"
            >
              Where <span className="text-gradient-gold italic">Luxury</span> Meets <br />
              <span className="text-gradient">Medical Excellence</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
              className="text-lg md:text-xl text-slate-600 max-w-2xl leading-relaxed"
            >
              Experience world-class medical care in an environment designed for your absolute comfort and privacy. Your health is our masterpiece.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
              className="flex flex-col sm:flex-row items-center gap-4 pt-4"
            >
              <Link
                to="/booking"
                className="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white rounded-full font-medium hover:bg-primary-700 transition-all duration-300 shadow-xl hover:shadow-primary-700/30 flex items-center justify-center gap-2 group"
              >
                Book a Consultation
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/about"
                className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 rounded-full font-medium border border-slate-200 hover:border-primary-200 hover:bg-primary-50 transition-all duration-300 flex items-center justify-center"
              >
                Discover Our Clinic
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-10 top-1/4 hidden lg:block"
        >
          <div className="glass p-6 rounded-2xl shadow-2xl max-w-xs">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
                <Star className="w-6 h-6 fill-current" />
              </div>
              <div>
                <p className="font-semibold text-slate-900">Top Rated</p>
                <p className="text-sm text-slate-500">5.0/5 from 2k+ patients</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-sm font-bold tracking-widest text-primary-600 uppercase">Our Expertise</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-slate-900">Elevated Medical Services</h3>
            <p className="text-slate-600 text-lg">Comprehensive care tailored to your unique needs, delivered by world-renowned specialists.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group rounded-3xl overflow-hidden bg-surface-muted border border-slate-100 hover:shadow-2xl hover:shadow-primary-900/5 transition-all duration-500"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-60" />
                  <div className="absolute bottom-6 left-6">
                    <motion.div 
                      whileHover={{ scale: 1.15, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                      className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30"
                    >
                      <service.icon className="w-6 h-6" />
                    </motion.div>
                  </div>
                </div>
                <div className="p-8 space-y-4">
                  <h4 className="text-2xl font-serif font-medium text-slate-900 group-hover:text-primary-600 transition-colors">
                    {service.title}
                  </h4>
                  <p className="text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 text-primary-600 font-medium group-hover:text-primary-700 transition-colors"
                  >
                    Learn more <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-primary-900/30 blur-[120px]" />
          <div className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-gold-900/20 blur-[120px]" />
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-sm font-bold tracking-widest text-gold-400 uppercase">Patient Stories</h2>
            <h3 className="text-4xl md:text-5xl font-serif">A Legacy of Trust</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="glass-dark p-8 rounded-3xl relative"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-gold-400 fill-current" />
                  ))}
                </div>
                <p className="text-lg text-slate-300 italic mb-8 leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-primary-400 font-serif text-xl">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-medium text-white">{testimonial.name}</h4>
                    <p className="text-sm text-slate-400">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
