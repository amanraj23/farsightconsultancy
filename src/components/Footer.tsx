import { Mail, Phone, MapPin, Linkedin, Twitter } from 'lucide-react';
import logo from '../assets/logo/image.png';

export default function Footer() {
  return (
    <footer className="bg-[#343a40] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <img src={logo} alt="Farsight Consultancy" className="h-16 w-auto mb-4 brightness-0 invert" />
            <p className="text-gray-300 mb-4">
              Delivering innovative digital solutions and application development services to transform your business.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#ca5703]">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-300 hover:text-[#ca5703] transition-colors">Home</a></li>
              <li><a href="/services" className="text-gray-300 hover:text-[#ca5703] transition-colors">Services</a></li>
              <li><a href="/about" className="text-gray-300 hover:text-[#ca5703] transition-colors">About</a></li>
              <li><a href="/contact" className="text-gray-300 hover:text-[#ca5703] transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#ca5703]">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Mail size={18} className="text-[#ca5703] mt-1 flex-shrink-0" />
                <span className="text-gray-300 text-sm">info@farsightconsultancy.com</span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone size={18} className="text-[#ca5703] mt-1 flex-shrink-0" />
                <span className="text-gray-300 text-sm">+91 96500 28146</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-[#ca5703] mt-1 flex-shrink-0" />
                <span className="text-gray-300 text-sm">VDS TOWER -04 C-23, OFFICE NO- 301
Anjuman House, Sector 63, Noida, Uttar Pradesh, 201309</span>
              </li>
            </ul>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-gray-300 hover:text-[#ca5703] transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-[#ca5703] transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Farsight Consultancy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
