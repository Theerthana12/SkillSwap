import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { categories } from '@/lib/data';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 md:col-span-4">
            <Link href="/" className="flex items-center gap-2 font-bold text-2xl mb-4">
              <Sparkles className="h-8 w-8 text-primary" />
              <span className="font-headline">SkillSwap</span>
            </Link>
            <p className="text-muted-foreground max-w-sm">
              The world's marketplace for creative and professional freelance services.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <ul className="space-y-2">
              {categories.slice(0, 5).map((category) => (
                <li key={category.id}>
                  <Link href={`/categories/${category.id}`} className="text-muted-foreground hover:text-primary">
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">About</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Careers</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Press & News</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Privacy Policy</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Terms of Service</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Help & Support</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Trust & Safety</Link></li>
              <li><Link href="/services/create" className="text-muted-foreground hover:text-primary">Selling on SkillSwap</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t pt-8 flex flex-col sm:flex-row justify-between items-center text-muted-foreground">
          <p>&copy; {currentYear} SkillSwap Inc. All rights reserved.</p>
          {/* Social media icons can be added here */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
