import React from 'react';
const Logo = "https://loremflickr.com/400/200/sushi,logo";
import { Facebook, Instagram, Youtube } from 'lucide-react';

// Configuration constants for easier future edits
const SOCIAL_LINKS = [
  { name: 'Facebook', icon: Facebook, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'YouTube', icon: Youtube, href: '#' },
];

const QUICK_LINKS = [
  { name: 'Início', href: '#home' },
  { name: 'Sobre Nós', href: '#about' },
  { name: 'Cardápio', href: '#menu' },
  { name: 'Sushimen', href: '#chefs' },
];

const CONTACT_INFO = {
  address: ['Rua da Tradição, 123', 'São Paulo, SP 01000-000'],
  phone: '(11) 91234-5678',
  email: 'reservas@restoone.com.br',
};

const HOURS = [
  { days: 'Seg-Qui', time: '18:00 - 23:00' },
  { days: 'Sex-Sáb', time: '18:00 - 00:00' },
  { days: 'Domingo', time: '18:00 - 22:30' },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Smooth scrolling for internal anchor links
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-muted/50 border-t mt-12 md:mt-20">
      <div className="container-width py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Description */}
          <div className="space-y-4">
          <div className="flex-shrink-0">
            <img src={Logo} width={200} height={200} className="p-2"/>
          </div>
            <p className="text-muted-foreground leading-relaxed">
              Experimente a excelência culinária onde cada prato conta uma história de paixão, criatividade e tradição japonesa.
            </p>
            <div className="flex space-x-4">
              {SOCIAL_LINKS.map(({ name, icon: Icon, href }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Links Rápidos</h4>
            <ul className="space-y-2">
              {QUICK_LINKS.map(({ name, href }) => (
                <li key={name}>
                  <button
                    onClick={() => scrollToSection(href)}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 text-left"
                  >
                    {name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Contato</h4>
            <div className="space-y-2 text-muted-foreground">
              {CONTACT_INFO.address.map((line, idx) => (
                <p key={idx}>{line}</p>
              ))}
              <p>{CONTACT_INFO.phone}</p>
              <p>{CONTACT_INFO.email}</p>
            </div>
          </div>

          {/* Operating Hours */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Horários</h4>
            <div className="space-y-2 text-muted-foreground">
              {HOURS.map(({ days, time }) => (
                <div key={days} className="flex justify-between">
                  <span>{days}:</span>
                  <span>{time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground">
            © {currentYear} RestoOne Restaurant. Todos os direitos reservados. | Feito com paixão pela culinária japonesa.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
