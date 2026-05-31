import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-pink-200 text-gray-900 pt-16 pb-8 border-t border-pink-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Column 1: Contact Us */}
          <div className="space-y-4">
            <h3 className="text-xl font-medium tracking-tight mb-6">Contact Us</h3>
            <p className="text-sm font-medium hover:text-gray-700 cursor-pointer transition-colors">cs@gycora.essence.com</p>
            <p className="text-sm font-medium underline hover:text-gray-700 cursor-pointer transition-colors">+62 895-1799-9768</p>
            <div className="text-sm font-medium space-y-1">
              <p>Monday-Friday 9am-6pm ET</p>
              <p>Saturday 9am-3pm ET</p>
            </div>
          </div>

          {/* Column 2: Need Help? */}
          <div className="space-y-4">
            <h3 className="text-xl font-medium tracking-tight mb-6">Need Help?</h3>
            <ul className="space-y-3">
              <li><Link href="/help-center" className="text-sm font-medium hover:text-gray-700 transition-colors">Help Center</Link></li>
              <li><Link href="/contact" className="text-sm font-medium hover:text-gray-700 transition-colors">Contact Us</Link></li>
              <li><Link href="/returns/request" className="text-sm font-medium hover:text-gray-700 transition-colors">Request a Return</Link></li>
              <li><Link href="/policies/return" className="text-sm font-medium hover:text-gray-700 transition-colors">Return Policy</Link></li>
              <li><Link href="/policies/shipping" className="text-sm font-medium hover:text-gray-700 transition-colors">Shipping Policy</Link></li>
            </ul>
          </div>

          {/* Column 3: Legal */}
          <div className="space-y-4">
            <h3 className="text-xl font-medium tracking-tight mb-6">Legal</h3>
            <ul className="space-y-3">
              <li><Link href="/legal/terms" className="text-sm font-medium hover:text-gray-700 transition-colors">Terms and Conditions</Link></li>
              <li><Link href="/legal/terms-of-sale" className="text-sm font-medium hover:text-gray-700 transition-colors">Terms of Sale</Link></li>
              <li><Link href="/legal/privacy" className="text-sm font-medium hover:text-gray-700 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/legal/accessibility" className="text-sm font-medium hover:text-gray-700 transition-colors">Accessibility</Link></li>
              <li><Link href="/legal/marketplace" className="text-sm font-medium hover:text-gray-700 transition-colors">Marketplace Policy</Link></li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold tracking-tight">Sign Up for Our Newsletter</h3>
            <form className="flex flex-col sm:flex-row gap-3">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full px-4 py-2.5 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-gray-900 transition-all text-sm bg-white/50 focus:bg-white"
                required
              />
              <button 
                type="submit" 
                className="bg-[#D4FF32] text-gray-900 font-bold px-6 py-2.5 rounded-full hover:bg-[#bce520] transition-colors text-sm flex-shrink-0"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Social & Copyright */}
        <div className="flex flex-col items-center justify-center space-y-6 pt-8 border-t border-pink-300/50">
          {/* ... Sisa kode icon sosial media dan copyright tetap sama persis seperti milik Anda ... */}
          <div className="flex items-center gap-6">
            <Link href="#" className="text-gray-900 hover:text-gray-600 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
            </Link>
            <Link href="#" className="text-gray-900 hover:text-gray-600 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" /></svg>
            </Link>
          </div>
          <p className="text-xs text-gray-500 tracking-wide">&copy; {new Date().getFullYear()} Gycora. All rights reserved.</p>
        </div>

        {/* Floating Chat Button */}
        <div className="fixed bottom-6 right-6 z-50">
          <button className="bg-gray-900 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-xl hover:bg-gray-800 transition-transform hover:scale-105 active:scale-95">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 5.92 2 10.75c0 2.58 1.48 4.88 3.75 6.38v4.37a1 1 0 001.62.78l3.85-2.88A10.7 10.7 0 0012 19.5c5.52 0 10-3.92 10-8.75S17.52 2 12 2zm-3 9.5a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm3 0a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm3 0a1.5 1.5 0 110-3 1.5 1.5 0 010 3z"/></svg>
          </button>
        </div>

      </div>
    </footer>
  );
}