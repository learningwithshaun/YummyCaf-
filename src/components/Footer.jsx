import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-muted text-muted-foreground border-t mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <span className="font-bold text-lg text-foreground">Cyngatha Fresh</span>
            <p className="mt-2 text-sm">
              Fresh, healthy meals delivered to your campus kiosk.
            </p>
          </div>

          <div>
            <span className="font-semibold text-foreground block mb-3">Quick Links</span>
            <div className="flex flex-col space-y-2 text-sm">
              <Link to="/menu" className="hover:text-primary transition-colors">
                Menu
              </Link>
              <Link to="/allergens" className="hover:text-primary transition-colors">
                Allergen Info
              </Link>
              <Link to="/help" className="hover:text-primary transition-colors">
                Help Center
              </Link>
            </div>
          </div>

          <div>
            <span className="font-semibold text-foreground block mb-3">Legal</span>
            <div className="flex flex-col space-y-2 text-sm">
              <Link to="/privacy" className="hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-primary transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-sm">
          <p>&copy; 2026 Cyngatha Fresh. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;