import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Calendar, Clock, FileText, Settings, LogOut, ChevronRight } from 'lucide-react';
import { cn } from '../components/layout/utils';

const upcomingAppointments = [
  {
    id: 1,
    service: 'Cardiology Assessment',
    doctor: 'Dr. Alexander Sterling',
    date: '2026-04-15',
    time: '10:00 AM',
    status: 'Confirmed',
  },
];

const pastAppointments = [
  {
    id: 2,
    service: 'General Consultation',
    doctor: 'Dr. Sarah Jenkins',
    date: '2025-11-02',
    time: '02:30 PM',
    status: 'Completed',
    notes: 'Routine checkup. All vitals normal.',
  },
  {
    id: 3,
    service: 'Preventative Screening',
    doctor: 'Dr. Sarah Jenkins',
    date: '2024-10-15',
    time: '09:00 AM',
    status: 'Completed',
    notes: 'Annual physical and blood work.',
  },
];

const patientInfo = {
  name: 'Eleanor Vance',
  email: 'eleanor.vance@example.com',
  phone: '+1 (555) 123-4567',
  dob: '1985-06-12',
  address: '456 Luxury Lane, Beverly Hills, CA 90210',
};

export function Portal() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past' | 'profile'>('upcoming');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    // Simulate authentication delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoggingIn(false);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return (
      <div className="flex flex-col min-h-screen bg-surface-muted pt-32 pb-24 md:pt-40 md:pb-32 flex-grow items-center justify-center">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-100"
          >
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-full bg-primary-50 flex items-center justify-center text-primary-600 mx-auto mb-4">
                <User className="w-8 h-8" />
              </div>
              <h1 className="text-3xl font-serif font-medium text-slate-900">Patient Portal</h1>
              <p className="text-slate-500 mt-2">Sign in to access your records</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Email Address</label>
                <input
                  type="email"
                  required
                  defaultValue="eleanor.vance@example.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Password</label>
                <input
                  type="password"
                  required
                  defaultValue="password123"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors"
                />
              </div>
              <button
                type="submit"
                disabled={isLoggingIn}
                className="w-full py-4 bg-slate-900 text-white rounded-xl font-medium hover:bg-primary-700 transition-all duration-300 shadow-lg hover:shadow-primary-700/30 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoggingIn ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  'Sign In'
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-surface-muted pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          {/* Portal Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <motion.h1 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-4xl font-serif font-medium text-slate-900"
              >
                Welcome back, {patientInfo.name.split(' ')[0]}
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="text-slate-600 mt-2"
              >
                Manage your appointments and personal information.
              </motion.p>
            </div>
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={handleLogout}
              className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-700 rounded-full hover:bg-slate-50 transition-colors text-sm font-medium self-start md:self-auto"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </motion.button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Navigation */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-1 space-y-2"
            >
              <button
                onClick={() => setActiveTab('upcoming')}
                className={cn(
                  "w-full flex items-center justify-between px-6 py-4 rounded-2xl text-left transition-all duration-300",
                  activeTab === 'upcoming' ? "bg-slate-900 text-white shadow-lg" : "bg-white text-slate-600 hover:bg-slate-50"
                )}
              >
                <span className="flex items-center gap-3 font-medium">
                  <Calendar className="w-5 h-5" />
                  Upcoming
                </span>
                {activeTab === 'upcoming' && <ChevronRight className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setActiveTab('past')}
                className={cn(
                  "w-full flex items-center justify-between px-6 py-4 rounded-2xl text-left transition-all duration-300",
                  activeTab === 'past' ? "bg-slate-900 text-white shadow-lg" : "bg-white text-slate-600 hover:bg-slate-50"
                )}
              >
                <span className="flex items-center gap-3 font-medium">
                  <Clock className="w-5 h-5" />
                  Past Visits
                </span>
                {activeTab === 'past' && <ChevronRight className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setActiveTab('profile')}
                className={cn(
                  "w-full flex items-center justify-between px-6 py-4 rounded-2xl text-left transition-all duration-300",
                  activeTab === 'profile' ? "bg-slate-900 text-white shadow-lg" : "bg-white text-slate-600 hover:bg-slate-50"
                )}
              >
                <span className="flex items-center gap-3 font-medium">
                  <Settings className="w-5 h-5" />
                  Profile
                </span>
                {activeTab === 'profile' && <ChevronRight className="w-4 h-4" />}
              </button>
            </motion.div>

            {/* Main Content Area */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-3 bg-white rounded-3xl p-8 shadow-sm border border-slate-100 min-h-[500px]"
            >
              <AnimatePresence mode="wait">
                {activeTab === 'upcoming' && (
                  <motion.div
                    key="upcoming"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <h2 className="text-2xl font-serif font-medium text-slate-900 border-b border-slate-100 pb-4">Upcoming Appointments</h2>
                    {upcomingAppointments.length === 0 ? (
                      <p className="text-slate-500 py-8 text-center">No upcoming appointments scheduled.</p>
                    ) : (
                      <div className="space-y-4">
                        {upcomingAppointments.map((apt) => (
                          <div key={apt.id} className="p-6 rounded-2xl border border-slate-100 bg-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-6">
                            <div className="space-y-2">
                              <h3 className="font-medium text-slate-900 text-lg">{apt.service}</h3>
                              <p className="text-slate-600 flex items-center gap-2">
                                <User className="w-4 h-4" /> {apt.doctor}
                              </p>
                              <div className="flex items-center gap-4 text-sm text-slate-500">
                                <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {apt.date}</span>
                                <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {apt.time}</span>
                              </div>
                            </div>
                            <div className="flex flex-col items-end gap-3">
                              <span className="px-4 py-1.5 bg-green-100 text-green-700 rounded-full text-xs font-medium uppercase tracking-wider">
                                {apt.status}
                              </span>
                              <button className="text-sm text-primary-600 font-medium hover:text-primary-700 transition-colors">
                                Reschedule
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}

                {activeTab === 'past' && (
                  <motion.div
                    key="past"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <h2 className="text-2xl font-serif font-medium text-slate-900 border-b border-slate-100 pb-4">Past Visits</h2>
                    <div className="space-y-4">
                      {pastAppointments.map((apt) => (
                        <div key={apt.id} className="p-6 rounded-2xl border border-slate-100 flex flex-col md:flex-row md:items-start justify-between gap-6 hover:bg-slate-50 transition-colors">
                          <div className="space-y-2">
                            <h3 className="font-medium text-slate-900 text-lg">{apt.service}</h3>
                            <p className="text-slate-600 flex items-center gap-2">
                              <User className="w-4 h-4" /> {apt.doctor}
                            </p>
                            <div className="flex items-center gap-4 text-sm text-slate-500">
                              <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {apt.date}</span>
                              <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {apt.time}</span>
                            </div>
                            {apt.notes && (
                              <div className="mt-4 p-4 bg-white rounded-xl border border-slate-100 text-sm text-slate-600 flex items-start gap-3">
                                <FileText className="w-4 h-4 text-primary-500 shrink-0 mt-0.5" />
                                <p>{apt.notes}</p>
                              </div>
                            )}
                          </div>
                          <span className="px-4 py-1.5 bg-slate-100 text-slate-600 rounded-full text-xs font-medium uppercase tracking-wider self-start">
                            {apt.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'profile' && (
                  <motion.div
                    key="profile"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                      <h2 className="text-2xl font-serif font-medium text-slate-900">Personal Information</h2>
                      <button className="text-sm text-primary-600 font-medium hover:text-primary-700 transition-colors">
                        Edit Profile
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-1">
                        <p className="text-sm text-slate-500 font-medium">Full Name</p>
                        <p className="text-slate-900 font-medium">{patientInfo.name}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm text-slate-500 font-medium">Date of Birth</p>
                        <p className="text-slate-900 font-medium">{patientInfo.dob}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm text-slate-500 font-medium">Email Address</p>
                        <p className="text-slate-900 font-medium">{patientInfo.email}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm text-slate-500 font-medium">Phone Number</p>
                        <p className="text-slate-900 font-medium">{patientInfo.phone}</p>
                      </div>
                      <div className="space-y-1 md:col-span-2">
                        <p className="text-sm text-slate-500 font-medium">Home Address</p>
                        <p className="text-slate-900 font-medium">{patientInfo.address}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
