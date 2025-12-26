import { Link } from "wouter";
import { Facebook, Instagram, Mail, Phone, MapPin } from "lucide-react";
import ustkd_logo from "../assets/ustkd_logo.jpg"

export function Footer() {
  return (
    <footer className="bg-foreground text-background pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              {/*<div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-xl">
                道
              </div>*/}
              <img 
              src="ustkd_logo.jpg"
              alt="US Taekwondo Dojang Logo"
              className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-xl"
              />
              <span className="font-display text-2xl font-bold tracking-widest text-background">
                US Taekwondo Utah
              </span>
            </div>
            <p className="text-gray-400 max-w-xs">
              Cultivating mind, body, and spirit through the art of Taekwondo. Join our community of discipline and respect.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-display text-xl text-primary">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-5 h-5 mt-1 shrink-0" />
                <span>123 Martial Arts Way<br/>Seoul District, CA 90210</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Phone className="w-5 h-5 shrink-0" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Mail className="w-5 h-5 shrink-0" />
                <span>master@dojang.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links & Social */}
          <div className="space-y-4">
            <h3 className="font-display text-xl text-primary">Follow Us</h3>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-primary transition-colors text-white">
                <Facebook size={20} />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-primary transition-colors text-white">
                <Instagram size={20} />
              </a>
            </div>
            <div className="mt-8">
              <Link href="/book">
                <button className="px-6 py-2 border border-primary text-primary hover:bg-primary hover:text-white transition-all rounded-full font-bold">
                  Book Free Trial
                </button>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Dojang Taekwondo. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
