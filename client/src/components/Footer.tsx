import { Link } from "wouter";
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 pt-16 pb-8">
      <div className="container-width">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold font-heading text-white">110CHEMICALS</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Premium cosmetic-grade chemicals for professionals. We source only the highest quality ingredients for your formulations.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/products" className="text-slate-400 hover:text-primary transition-colors">Products</Link></li>
              <li><Link href="/categories" className="text-slate-400 hover:text-primary transition-colors">Categories</Link></li>
              <li><Link href="/about" className="text-slate-400 hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-slate-400 hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-slate-400">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span>Shop #12, Chemical Market,<br />Lahore, Pakistan</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span>+92 300 1234567</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span>sales@110chemicals.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
            <div className="mt-8">
              <h5 className="text-xs font-bold uppercase text-slate-500 mb-2">Payment Methods</h5>
              <div className="flex gap-2 text-xs text-slate-400 font-mono">
                <span className="border border-white/20 px-2 py-1 rounded">JazzCash</span>
                <span className="border border-white/20 px-2 py-1 rounded">EasyPaisa</span>
                <span className="border border-white/20 px-2 py-1 rounded">Bank</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 text-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} 110Chemicals. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
