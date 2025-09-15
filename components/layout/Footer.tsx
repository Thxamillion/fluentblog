import Link from 'next/link'
import { Globe, Mail, Phone } from 'lucide-react'
import { siteConfig } from '@/config/site.config'

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white px-6 py-12">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
        <div className="flex flex-col items-center gap-4 md:items-start">
          <div className="flex items-center gap-3 text-[#6366f1]">
            <div className="w-8 h-8 bg-[#6366f1] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">F</span>
            </div>
            <h2 className="text-xl font-bold text-gray-900">{siteConfig.name}</h2>
          </div>
          <p className="text-base text-gray-600">© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        </div>
        <div className="flex flex-col items-center gap-6 md:items-end">
          <nav className="flex flex-wrap justify-center gap-6 md:justify-end">
            {siteConfig.navigation.footer.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="text-base font-medium text-gray-600 hover:text-gray-900 transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>
          <div className="flex gap-4">
            <Link href="#" className="text-gray-600 hover:text-[#6366f1] transition-colors">
              <Globe size={24} />
            </Link>
            <Link href={`mailto:${siteConfig.contact.email}`} className="text-gray-600 hover:text-[#6366f1] transition-colors">
              <Mail size={24} />
            </Link>
            <Link href="#" className="text-gray-600 hover:text-[#6366f1] transition-colors">
              <Phone size={24} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}