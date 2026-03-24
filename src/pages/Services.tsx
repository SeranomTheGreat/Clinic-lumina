import { motion } from 'motion/react';
import { HeartPulse, Shield, Clock, Activity, Brain, Bone, Eye, Stethoscope } from 'lucide-react';
import { Link } from 'react-router-dom';

const allServices = [
  {
    id: 'cardiology',
    title: 'Advanced Cardiology',
    description: 'State-of-the-art heart care with precision diagnostics, interventional procedures, and personalized rehabilitation plans.',
    icon: HeartPulse,
    features: ['Echocardiography', 'Cardiac MRI', 'Minimally Invasive Surgery', 'Preventative Care'],
  },
  {
    id: 'neurology',
    title: 'Neurological Excellence',
    description: 'Comprehensive care for complex neurological conditions using the latest technology and therapeutic approaches.',
    icon: Brain,
    features: ['Neuroimaging', 'Stroke Center', 'Movement Disorders', 'Cognitive Health'],
  },
  {
    id: 'orthopedics',
    title: 'Orthopedics & Sports',
    description: 'Specialized treatment for musculoskeletal issues, joint replacement, and elite sports medicine.',
    icon: Bone,
    features: ['Joint Replacement', 'Arthroscopy', 'Spine Surgery', 'Physical Therapy'],
  },
  {
    id: 'ophthalmology',
    title: 'Ophthalmology',
    description: 'Advanced eye care including laser vision correction, cataract surgery, and retinal treatments.',
    icon: Eye,
    features: ['LASIK', 'Cataract Surgery', 'Glaucoma Treatment', 'Retinal Care'],
  },
  {
    id: 'preventative',
    title: 'Preventative Medicine',
    description: 'Proactive health management, comprehensive screenings, and personalized wellness optimization.',
    icon: Shield,
    features: ['Executive Physicals', 'Genetic Testing', 'Nutrition Counseling', 'Longevity Planning'],
  },
  {
    id: 'concierge',
    title: '24/7 Concierge Care',
    description: 'Round-the-clock access to your dedicated medical team, ensuring immediate attention whenever needed.',
    icon: Clock,
    features: ['Direct Doctor Access', 'Priority Scheduling', 'Telemedicine', 'Home Visits'],
  },
];

export function Services() {
  return (
    <div className="flex flex-col min-h-screen bg-surface-muted">
      {/* Header */}
      <section className="pt-32 pb-24 md:pt-40 md:pb-32 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl md:text-6xl font-serif font-medium text-slate-900"
            >
              Comprehensive <span className="text-gradient-gold italic">Care</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-slate-600 leading-relaxed"
            >
              Explore our wide range of specialized medical services, each delivered with uncompromising quality and a patient-first philosophy.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-primary-900/5 transition-all duration-500 group relative overflow-hidden"
              >
                {/* Decorative background glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 space-y-6">
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    className="w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-500"
                  >
                    <service.icon className="w-7 h-7" />
                  </motion.div>
                  
                  <div className="space-y-3">
                    <h3 className="text-2xl font-serif font-medium text-slate-900 group-hover:text-primary-700 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-4 border-t border-slate-100">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-slate-500">
                        <div className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="pt-6">
                    <Link
                      to={`/booking?service=${service.id}`}
                      className="inline-flex items-center justify-center w-full py-3 rounded-xl bg-slate-50 text-slate-900 font-medium hover:bg-primary-600 hover:text-white transition-colors duration-300"
                    >
                      Book Consultation
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/cliniccta/1920/1080"
            alt="Clinic Interior"
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="max-w-2xl space-y-8">
            <h2 className="text-4xl md:text-5xl font-serif font-medium leading-tight">
              Ready to experience <span className="text-gradient-gold italic">exceptional</span> healthcare?
            </h2>
            <p className="text-lg text-slate-300">
              Our patient concierge team is available 24/7 to assist you with scheduling, travel arrangements, and any special requests.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/booking"
                className="px-8 py-4 bg-primary-600 text-white rounded-full font-medium hover:bg-primary-500 transition-colors text-center"
              >
                Schedule Appointment
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-full font-medium hover:bg-white/20 transition-colors text-center"
              >
                Contact Concierge
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
