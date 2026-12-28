import { Link } from 'react-router-dom';
import { Linkedin, Mail, MessageCircle } from 'lucide-react';
import { contact, bioBrigade } from '../data/profile';

const Footer = () => (
  <footer className="mt-24 border-t border-slate-200 bg-white">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
      <div>
        <p className="font-semibold text-slate-900">Bharathraj Ayyappan</p>
        <p className="text-sm text-slate-500 mt-1">
          Founder,{' '}
          <a href={bioBrigade.url} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-700 underline-offset-2 hover:underline">
            BioBrigade
          </a>{' '}
          · Biotechnology researcher
        </p>
      </div>
      <div className="flex items-center gap-2">
        <a href={`mailto:${contact.email}`} aria-label="Email" className="p-2.5 rounded-lg text-slate-500 hover:text-emerald-700 hover:bg-slate-100 transition-colors">
          <Mail className="w-5 h-5" />
        </a>
        <a href={contact.linkedinHref} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2.5 rounded-lg text-slate-500 hover:text-emerald-700 hover:bg-slate-100 transition-colors">
          <Linkedin className="w-5 h-5" />
        </a>
        <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="p-2.5 rounded-lg text-slate-500 hover:text-emerald-700 hover:bg-slate-100 transition-colors">
          <MessageCircle className="w-5 h-5" />
        </a>
        <Link to="/contact" className="ml-2 text-sm font-medium text-slate-600 hover:text-emerald-700">
          Get in touch →
        </Link>
      </div>
    </div>
    <div className="border-t border-slate-100">
      <p className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-xs text-slate-400">
        © {new Date().getFullYear()} Bharathraj Ayyappan
      </p>
    </div>
  </footer>
);

export default Footer;
