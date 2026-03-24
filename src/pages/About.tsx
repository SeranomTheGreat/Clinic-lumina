import { motion } from 'motion/react';
import { Award, Users, Heart, Activity } from 'lucide-react';

const stats = [
  { label: 'Years of Excellence', value: '25+', icon: Award },
  { label: 'Medical Specialists', value: '150+', icon: Users },
  { label: 'Happy Patients', value: '50k+', icon: Heart },
  { label: 'Advanced Procedures', value: '10k+', icon: Activity },
];

const doctors = [
  {
    name: 'Dr. Alexander Sterling',
    role: 'Chief of Cardiology',
    image: 'https://picsum.photos/seed/doctor1/400/500',
    bio: 'Pioneer in minimally invasive cardiac procedures with over 20 years of experience.',
  },
  {
    name: 'Dr. Elena Rostova',
    role: 'Head of Neurology',
    image: 'https://picsum.photos/seed/doctor2/400/500',
    bio: 'Internationally recognized expert in neurodegenerative diseases and advanced therapeutics.',
  },
  {
    name: 'Dr. Marcus Chen',
    role: 'Lead Orthopedic Surgeon',
    image: 'https://picsum.photos/seed/doctor3/400/500',
    bio: 'Specializing in sports medicine and complex joint reconstruction for elite athletes.',
  },
];

export function About() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-slate-900 text-white">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="https://picsum.photos/seed/clinicabout/1920/1080"
            alt="Clinic Interior"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent" />
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="max-w-3xl space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl md:text-6xl font-serif font-medium"
            >
              Redefining the <span className="text-gradient-gold italic">Standard</span> of Care
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-slate-300 leading-relaxed"
            >
              Founded on the principles of excellence, compassion, and innovation, Lumina Clinic represents the pinnacle of modern healthcare. We believe that true healing occurs in an environment of absolute trust and unparalleled comfort.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-surface-muted border-b border-slate-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center space-y-3"
              >
                <div className="w-16 h-16 rounded-full bg-primary-50 flex items-center justify-center text-primary-600 mb-2">
                  <stat.icon className="w-8 h-8" />
                </div>
                <h4 className="text-4xl font-serif font-bold text-slate-900">{stat.value}</h4>
                <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://picsum.photos/seed/mission/800/1000"
                  alt="Doctor with patient"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 glass p-8 rounded-3xl max-w-xs hidden md:block">
                <p className="font-serif text-2xl text-slate-900 italic mb-4">
                  "Healing is an art, supported by science and delivered with grace."
                </p>
                <p className="text-sm font-bold text-primary-700 uppercase tracking-widest">— The Lumina Promise</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <h2 className="text-sm font-bold tracking-widest text-primary-600 uppercase">Our Philosophy</h2>
                <h3 className="text-4xl md:text-5xl font-serif text-slate-900 leading-tight">
                  A Sanctuary for Health and Longevity
                </h3>
              </div>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p>
                  At Lumina Clinic, we transcend traditional medical models. We view each patient not merely as a set of symptoms, but as a whole person deserving of bespoke, comprehensive care.
                </p>
                <p>
                  Our facility is designed to evoke tranquility rather than clinical sterility. From our private suites to our advanced diagnostic centers, every detail is meticulously curated to ensure your peace of mind.
                </p>
                <p>
                  We integrate the world's most advanced medical technologies with a deeply humanistic approach, ensuring that your journey to optimal health is both effective and profoundly comforting.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-surface-muted">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-sm font-bold tracking-widest text-primary-600 uppercase">Medical Leadership</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-slate-900">Meet Our Specialists</h3>
            <p className="text-slate-600 text-lg">World-renowned experts dedicated to advancing medical science and patient care.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {doctors.map((doctor, index) => (
              <motion.div
                key={doctor.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-100"
              >
                <div className="relative h-96 overflow-hidden">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-80" />
                  <div className="absolute bottom-0 left-0 w-full p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <h4 className="text-2xl font-serif text-white mb-1">{doctor.name}</h4>
                    <p className="text-primary-300 font-medium text-sm uppercase tracking-wider mb-4">{doctor.role}</p>
                    <p className="text-slate-300 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      {doctor.bio}
                    </p>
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
