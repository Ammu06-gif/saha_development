import React from 'react';
import { Phone, Mail, MapPin, Linkedin, Facebook, Twitter } from 'lucide-react';

export const ModernFooter: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-dark">
      {/* Main Footer Content */}
      <div className="container mx-auto max-w-7xl px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          {/* Left Column - Contact Info */}
          <div>
            <h3 className="text-heading-lg text-white mb-6">
              Saha <span className="text-safety-orange">Enterprises</span>
            </h3>
            <p className="text-white-smoke/80 text-body mb-8 max-w-md">
              Your trusted partner for end-to-end manpower solutions. 
              Powering India's manufacturing excellence since 2020.
            </p>

            {/* Contact Details */}
            <div className="space-y-4">
              <a 
                href="tel:+916382254029" 
                className="flex items-center gap-3 text-white-smoke hover:text-safety-orange transition-colors group"
              >
                <div className="w-10 h-10 bg-safety-orange/20 rounded-sm flex items-center justify-center group-hover:bg-safety-orange transition-colors">
                  <Phone className="w-5 h-5 text-safety-orange group-hover:text-white" />
                </div>
                <div>
                  <div className="text-body-sm text-white-smoke/60">Call Us</div>
                  <div className="font-bold text-body-lg">+91 63822 54029</div>
                </div>
              </a>

              <a 
                href="mailto:contact@sahaenterprises.com" 
                className="flex items-center gap-3 text-white-smoke hover:text-safety-orange transition-colors group"
              >
                <div className="w-10 h-10 bg-safety-orange/20 rounded-sm flex items-center justify-center group-hover:bg-safety-orange transition-colors">
                  <Mail className="w-5 h-5 text-safety-orange group-hover:text-white" />
                </div>
                <div>
                  <div className="text-body-sm text-white-smoke/60">Email</div>
                  <div className="font-semibold">contact@sahaenterprises.com</div>
                </div>
              </a>

              <div className="flex items-center gap-3 text-white-smoke">
                <div className="w-10 h-10 bg-safety-orange/20 rounded-sm flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-safety-orange" />
                </div>
                <div>
                  <div className="text-body-sm text-white-smoke/60">Location</div>
                  <div className="font-semibold">Tamil Nadu, India</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - CTA & Quick Links */}
          <div className="flex flex-col justify-between">
            {/* CTA Box */}
            <div className="bg-navy-blue p-8 rounded-sm mb-8">
              <h4 className="text-heading-md text-white mb-3">
                Ready to Scale Your Workforce?
              </h4>
              <p className="text-white-smoke/80 text-body mb-6">
                Get in touch with our team for customized manpower solutions
              </p>
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-cta w-full md:w-auto"
              >
                Contact Us Now
              </button>
            </div>

            {/* Quick Links */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h5 className="text-white font-semibold mb-4">Services</h5>
                <ul className="space-y-2 text-white-smoke/70 text-body-sm">
                  <li><a href="#" className="hover:text-safety-orange transition-colors">Workforce Deployment</a></li>
                  <li><a href="#" className="hover:text-safety-orange transition-colors">Training Programs</a></li>
                  <li><a href="#" className="hover:text-safety-orange transition-colors">Facility Management</a></li>
                </ul>
              </div>
              <div>
                <h5 className="text-white font-semibold mb-4">Industries</h5>
                <ul className="space-y-2 text-white-smoke/70 text-body-sm">
                  <li><a href="#" className="hover:text-safety-orange transition-colors">Automobile</a></li>
                  <li><a href="#" className="hover:text-safety-orange transition-colors">Electronics</a></li>
                  <li><a href="#" className="hover:text-safety-orange transition-colors">Manufacturing</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-footer */}
      <div className="border-t border-white/10">
        <div className="container mx-auto max-w-7xl px-6 lg:px-12 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="text-white-smoke/60 text-body-sm text-center md:text-left">
              © {currentYear} Saha Enterprises. Founded by <span className="text-safety-orange font-semibold">S. Muthusamy</span>. All rights reserved.
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a href="#" className="w-9 h-9 bg-white/10 rounded-sm flex items-center justify-center text-white-smoke hover:bg-safety-orange hover:text-white transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 rounded-sm flex items-center justify-center text-white-smoke hover:bg-safety-orange hover:text-white transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 rounded-sm flex items-center justify-center text-white-smoke hover:bg-safety-orange hover:text-white transition-all">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default ModernFooter;
