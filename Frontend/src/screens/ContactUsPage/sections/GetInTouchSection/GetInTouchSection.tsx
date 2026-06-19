"use client";
import { useState } from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { Input } from "../../../../components/ui/input";
import { Mail, MapPin, Phone, Facebook, Instagram, Linkedin, AlertCircle } from "lucide-react";

// Imports pour le sélecteur de téléphone
import 'react-phone-number-input/style.css';
import PhoneInput from 'react-phone-number-input';

export const GetInTouchSection = (): JSX.Element => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState<{ [key: string]: boolean }>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: false }));
  };

  const handlePhoneChange = (value: string | undefined) => {
    setFormData(prev => ({ ...prev, phone: value || '' }));
    if (errors.phone) setErrors(prev => ({ ...prev, phone: false }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: boolean } = {};
    (Object.keys(formData) as Array<keyof typeof formData>).forEach(key => {
      if (!formData[key]) newErrors[key] = true;
    });
    setErrors(newErrors);
  };

  return (
    <section id="contact-form" className="w-full px-4 py-8 sm:py-12 bg-white">
      <div className="mx-auto max-w-[1400px]"> 
        <Card className="overflow-hidden border-0 shadow-2xl rounded-[32px] sm:rounded-[48px]">
          <CardContent className="p-0 flex flex-col lg:flex-row">
            
            {/* --- SECTION GAUCHE : Branding Qabas --- */}
            <div className="w-full lg:w-[35%] bg-[#10878B] p-6 sm:p-10 lg:p-16 text-white flex flex-col justify-between">
              <div>
                <h2 className="mb-4 sm:mb-6 font-heading-heading-2 text-[28px] sm:text-[length:var(--heading-heading-2-font-size)] font-[number:var(--heading-heading-2-font-weight)] leading-tight sm:leading-[var(--heading-heading-2-line-height)]">
                  Get in Touch
                </h2>
                <p className="mb-8 sm:mb-12 font-heading-heading-5 text-[16px] sm:text-[length:var(--heading-heading-5-font-size)] font-[number:var(--heading-heading-5-font-weight)] text-white/80">
                  L’équipe Qabas est là pour vous accompagner.
                </p>

                <div className="space-y-6 sm:space-y-8">
                  <div className="flex items-center gap-4 sm:gap-5">
                    <div className="bg-white/10 p-3 rounded-full shrink-0">
                      <Phone className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                    </div>
                    <span className="font-label text-[14px] font-semibold break-all">+216 22 567 789</span>
                  </div>

                  <div className="flex items-center gap-4 sm:gap-5">
                    <div className="bg-white/10 p-3 rounded-full shrink-0">
                      <Mail className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                    </div>
                    <span className="font-label text-[14px] font-semibold break-all">qabascontact@gmail.com</span>
                  </div>

                  <div className="flex items-center gap-4 sm:gap-5">
                    <div className="bg-white/10 p-3 rounded-full shrink-0">
                      <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                    </div>
                    <span className="font-label text-[14px] font-semibold">Tunis, Tunisie</span>
                  </div>
                </div>
              </div>

              <div className="mt-12 lg:mt-16 flex gap-4 justify-start">
                {[Facebook, Instagram, Linkedin].map((Icon, idx) => (
                  <a key={idx} href="#" className="h-11 w-11 flex items-center justify-center rounded-full bg-white/15 hover:bg-white/30 transition-all border border-white/10">
                    <Icon className="h-5 w-5 text-white" />
                  </a>
                ))}
              </div>
            </div>

            {/* --- SECTION DROITE : Formulaire --- */}
            <div className="w-full lg:w-[65%] bg-white p-6 sm:p-10 lg:p-16">
              <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                <div className="grid grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="ml-2 label-text text-[#065567]">First Name</label>
                    <Input name="firstName" placeholder="Sara" value={formData.firstName} onChange={handleInputChange} error={errors.firstName} />
                  </div>
                  <div className="space-y-2">
                    <label className="ml-2 label-text text-[#065567]">Last Name</label>
                    <Input name="lastName" placeholder="Ahmed" value={formData.lastName} onChange={handleInputChange} error={errors.lastName} />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="ml-2 label-text text-[#065567]">Email Address</label>
                    <Input type="email" name="email" placeholder="parent@email.com" value={formData.email} onChange={handleInputChange} error={errors.email} />
                  </div>

                  <div className="space-y-2">
                    <label className="ml-2 label-text text-[#065567]">Phone Number</label>
                    <div className={`
                      phone-input-wrapper flex items-center w-full rounded-[20px] border bg-white px-4 transition-all duration-300 h-[54px]
                      ${errors.phone ? 'border-red-500 bg-red-50' : 'border-gray-200 focus-within:border-[#10878B] focus-within:ring-4 focus-within:ring-[#10878B]/10'}
                    `}>
                      <PhoneInput
                        international
                        defaultCountry="TN"
                        value={formData.phone}
                        onChange={handlePhoneChange}
                        placeholder="Enter phone number"
                        className="qabas-phone-input"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="ml-2 label-text text-[#065567]">Subject</label>
                  <Input name="subject" placeholder="How can we help?" value={formData.subject} onChange={handleInputChange} error={errors.subject} />
                </div>

                <div className="space-y-2">
                  <label className="ml-2 label-text text-[#065567]">Message</label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`w-full rounded-[24px] sm:rounded-[32px] border px-5 sm:px-6 py-4 outline-none transition-all duration-300 resize-none font-label text-[14px]
                      ${errors.message ? 'border-red-500 bg-red-50' : 'border-gray-200 focus:border-[#10878B] focus:ring-4 focus:ring-[#10878B]/10'}`}
                  />
                </div>

                <div className="flex flex-col items-center sm:items-end gap-3 pt-4">
                  {Object.keys(errors).length > 0 && (
                    <p className="text-red-500 text-sm font-bold flex items-center gap-1 text-center sm:text-right">
                      <AlertCircle className="h-4 w-4 shrink-0" /> Please fill in all required fields
                    </p>
                  )}
                  <button 
                    type="submit" 
                    style={{ width: '184px', height: '44px' }}
                    className="btn-typography flex items-center justify-center rounded-full bg-[#10878B] text-white transition-all hover:bg-[#0d6e71] shadow-md active:scale-95 shrink-0"
                  >
                    Send a Message
                  </button>
                </div>
              </form>
            </div>
          </CardContent>
        </Card>
      </div>

      <style>{`
        /* Typography System */
        .label-text {
            font-family: 'Noto Sans Arabic', sans-serif;
            font-weight: 600;
            font-size: 14px;
        }

        .btn-typography {
            font-family: 'Nunito', sans-serif;
            font-weight: 800;
            font-size: 15px;
        }

        /* Phone Input Styling */
        .qabas-phone-input {
          display: flex !important;
          align-items: center !important;
          width: 100% !important;
          height: 100%;
        }

        .PhoneInputInput {
          flex: 1;
          border: none !important;
          outline: none !important;
          font-size: 14px;
          background: transparent !important;
          color: #065567;
          font-family: 'Noto Sans Arabic', sans-serif;
          font-weight: 600;
          width: 100%;
        }

        .PhoneInputCountry {
          display: flex;
          align-items: center;
          margin-right: 12px;
        }

        .PhoneInputCountryIcon {
          width: 28px !important;
          height: 20px !important;
          border-radius: 3px;
        }

        .PhoneInputCountrySelectContainer {
            position: relative;
            z-index: 50;
        }
      `}</style>
    </section>
  );
};

export default GetInTouchSection;