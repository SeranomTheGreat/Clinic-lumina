import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, User, Mail, Phone, CheckCircle2, ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';

type BookingFormData = {
  service: string;
  doctor: string;
  date: string;
  time: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  notes: string;
};

const services = [
  { id: 'general', name: 'General Consultation' },
  { id: 'cardiology', name: 'Cardiology Assessment' },
  { id: 'neurology', name: 'Neurological Evaluation' },
  { id: 'orthopedics', name: 'Orthopedic Consultation' },
  { id: 'preventative', name: 'Preventative Screening' },
  { id: 'concierge', name: 'Concierge Medical Services' },
];

const doctors = [
  'No Preference',
  'Dr. Alexander Sterling (Cardiology)',
  'Dr. Elena Rostova (Neurology)',
  'Dr. Marcus Chen (Orthopedics)',
  'Dr. Sarah Jenkins (General Practice)',
];

const timeSlots = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM'
];

export function Booking() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get('service');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<BookingFormData>();

  useEffect(() => {
    if (serviceParam) {
      const matchedService = services.find(s => s.id === serviceParam);
      if (matchedService) {
        setValue('service', matchedService.name);
      }
    }
  }, [serviceParam, setValue]);

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    // Simulate API call to Supabase or backend
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log('Booking Data:', data);
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface-muted pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12 space-y-4">
            <h1 className="text-4xl md:text-5xl font-serif font-medium text-slate-900">
              Request an <span className="text-gradient-gold italic">Appointment</span>
            </h1>
            <p className="text-lg text-slate-600">
              Please fill out the form below to schedule your visit. Our concierge team will confirm your appointment shortly.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden relative">
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="p-12 text-center space-y-6 flex flex-col items-center justify-center min-h-[500px]"
                >
                  <div className="w-24 h-24 rounded-full bg-green-50 flex items-center justify-center text-green-500 mb-4">
                    <CheckCircle2 className="w-12 h-12" />
                  </div>
                  <h2 className="text-3xl font-serif font-medium text-slate-900">Request Received</h2>
                  <p className="text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you for choosing Lumina Clinic. Your appointment request has been successfully submitted. Our concierge team will contact you shortly to confirm the details.
                  </p>
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="mt-8 px-8 py-3 bg-slate-900 text-white rounded-full font-medium hover:bg-primary-700 transition-colors"
                  >
                    Book Another Appointment
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  onSubmit={handleSubmit(onSubmit)}
                  className="p-8 md:p-12 space-y-8"
                >
                  {/* Appointment Details */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-serif font-medium text-slate-900 border-b border-slate-100 pb-4">
                      Appointment Details
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2 relative">
                        <label className="text-sm font-medium text-slate-700">Service Required</label>
                        <div className="relative">
                          <select
                            {...register('service', { required: 'Please select a service' })}
                            className={cn(
                              "w-full appearance-none bg-slate-50 border rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors",
                              errors.service ? "border-red-300" : "border-slate-200"
                            )}
                          >
                            <option value="">Select a service...</option>
                            {services.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                          </select>
                          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                        </div>
                        {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service.message}</p>}
                      </div>

                      <div className="space-y-2 relative">
                        <label className="text-sm font-medium text-slate-700">Preferred Doctor</label>
                        <div className="relative">
                          <select
                            {...register('doctor')}
                            className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors"
                          >
                            {doctors.map(d => <option key={d} value={d}>{d}</option>)}
                          </select>
                          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Preferred Date</label>
                        <div className="relative">
                          <input
                            type="date"
                            {...register('date', { required: 'Please select a date' })}
                            min={new Date().toISOString().split('T')[0]}
                            className={cn(
                              "w-full bg-slate-50 border rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors",
                              errors.date ? "border-red-300" : "border-slate-200"
                            )}
                          />
                        </div>
                        {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date.message}</p>}
                      </div>

                      <div className="space-y-2 relative">
                        <label className="text-sm font-medium text-slate-700">Preferred Time</label>
                        <div className="relative">
                          <select
                            {...register('time', { required: 'Please select a time' })}
                            className={cn(
                              "w-full appearance-none bg-slate-50 border rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors",
                              errors.time ? "border-red-300" : "border-slate-200"
                            )}
                          >
                            <option value="">Select a time...</option>
                            {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                          </select>
                          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                        </div>
                        {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time.message}</p>}
                      </div>
                    </div>
                  </div>

                  {/* Patient Details */}
                  <div className="space-y-6 pt-6">
                    <h3 className="text-xl font-serif font-medium text-slate-900 border-b border-slate-100 pb-4">
                      Patient Details
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">First Name</label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                          <input
                            type="text"
                            placeholder="John"
                            {...register('firstName', { required: 'First name is required' })}
                            className={cn(
                              "w-full bg-slate-50 border rounded-xl pl-12 pr-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors placeholder:text-slate-400",
                              errors.firstName ? "border-red-300" : "border-slate-200"
                            )}
                          />
                        </div>
                        {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName.message}</p>}
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Last Name</label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                          <input
                            type="text"
                            placeholder="Doe"
                            {...register('lastName', { required: 'Last name is required' })}
                            className={cn(
                              "w-full bg-slate-50 border rounded-xl pl-12 pr-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors placeholder:text-slate-400",
                              errors.lastName ? "border-red-300" : "border-slate-200"
                            )}
                          />
                        </div>
                        {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName.message}</p>}
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Email Address</label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                          <input
                            type="email"
                            placeholder="john@example.com"
                            {...register('email', { 
                              required: 'Email is required',
                              pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' }
                            })}
                            className={cn(
                              "w-full bg-slate-50 border rounded-xl pl-12 pr-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors placeholder:text-slate-400",
                              errors.email ? "border-red-300" : "border-slate-200"
                            )}
                          />
                        </div>
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Phone Number</label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                          <input
                            type="tel"
                            placeholder="+1 (555) 000-0000"
                            {...register('phone', { required: 'Phone number is required' })}
                            className={cn(
                              "w-full bg-slate-50 border rounded-xl pl-12 pr-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors placeholder:text-slate-400",
                              errors.phone ? "border-red-300" : "border-slate-200"
                            )}
                          />
                        </div>
                        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700">Additional Notes (Optional)</label>
                      <textarea
                        {...register('notes')}
                        rows={4}
                        placeholder="Please share any specific concerns or symptoms..."
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors placeholder:text-slate-400 resize-none"
                      />
                    </div>
                  </div>

                  <div className="pt-6">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-slate-900 text-white rounded-xl font-medium hover:bg-primary-700 transition-all duration-300 shadow-lg hover:shadow-primary-700/30 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Processing...
                        </>
                      ) : (
                        'Confirm Appointment Request'
                      )}
                    </button>
                    <p className="text-center text-xs text-slate-500 mt-4">
                      By submitting this form, you agree to our Privacy Policy and Terms of Service.
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
