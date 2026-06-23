import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface-container-low border-t border-outline-variant/30" id="footer">
      <div className="w-full py-section-gap-mobile md:py-16 px-gutter flex flex-col md:flex-row justify-between items-start gap-12 max-w-[1200px] mx-auto">
        <div className="max-w-sm">
          <div className="font-headline-md text-headline-md font-bold text-primary mb-4">demo</div>
          <p className="text-on-surface-variant text-body-md mb-6 leading-relaxed">
            Providing high-standard clinical dentistry with a focus on patient comfort and modern medical innovation.
          </p>
          <div className="flex gap-4">
            <a className="text-secondary hover:text-primary transition-colors" href="#" aria-label="Website">
              <span className="material-symbols-outlined">public</span>
            </a>
            <a className="text-secondary hover:text-primary transition-colors" href="#" aria-label="Email">
              <span className="material-symbols-outlined">alternate_email</span>
            </a>
            <a className="text-secondary hover:text-primary transition-colors" href="#" aria-label="Location">
              <span className="material-symbols-outlined">location_on</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:gap-16">
          <div>
            <h4 className="font-label-md text-deep-forest-text mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li>
                <Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md" href="#">
                  Patient Portal
                </Link>
              </li>
              <li>
                <Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md" href="/services">
                  Services
                </Link>
              </li>
              <li>
                <Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md" href="/about">
                  About Our Clinic
                </Link>
              </li>
              <li>
                <Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md" href="#">
                  Careers
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-label-md text-deep-forest-text mb-6">Legal</h4>
            <ul className="space-y-4">
              <li>
                <Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md" href="#">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md" href="#">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md" href="#">
                  Clinical Standards
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="w-full max-w-[1200px] mx-auto px-gutter py-8 border-t border-outline-variant/30 text-center md:text-left">
        <p className="text-secondary text-label-sm">© 2024 demo. Clinical Serenity in Every Smile.</p>
      </div>
    </footer>
  );
}
