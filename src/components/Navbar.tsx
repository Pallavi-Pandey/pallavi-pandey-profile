"use client";

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';

const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Talks', href: '#activities' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState('');

    // Highlight the link for the section currently in the middle of the screen
    useEffect(() => {
        const sections = navLinks
            .map((l) => document.querySelector(l.href))
            .filter((el): el is Element => el !== null);
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    const id = `#${e.target.id}`;
                    if (e.isIntersecting) setActive(id);
                    // Clear when the active section leaves, e.g. scrolling back up to the hero
                    else setActive((cur) => (cur === id ? '' : cur));
                });
            },
            { rootMargin: '-45% 0px -50% 0px' }
        );
        sections.forEach((s) => observer.observe(s));
        return () => observer.disconnect();
    }, []);

    // Close the mobile menu with Escape
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [open]);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4 md:p-6">
            <div
                className="glass w-full md:w-auto max-w-5xl px-5 md:px-8 py-3 rounded-3xl md:rounded-full border border-white/10 shadow-2xl"
                style={open ? { background: 'rgba(17, 17, 17, 0.97)' } : undefined}
            >
                <div className="flex items-center justify-between gap-8">
                    {/* Logo — links to home */}
                    <a href="#home" className="flex items-center gap-2 group" aria-label="Back to top">
                        <Image
                            src="/icon.svg"
                            alt=""
                            width={32}
                            height={32}
                            className="rounded-lg scale-90 group-hover:scale-100 transition-transform duration-300"
                        />
                    </a>

                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                aria-current={active === link.href ? 'true' : undefined}
                                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                                    active === link.href ? 'text-white bg-white/10' : 'text-text-muted hover:text-white'
                                }`}
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>

                    <div className="flex items-center gap-2">
                        <a
                            href="/Pallavi_Pandey_Resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="shine bg-white text-black px-4 py-1.5 rounded-full text-xs font-bold hover:bg-neutral-300 transition-colors"
                        >
                            Résumé
                        </a>
                        <button
                            type="button"
                            onClick={() => setOpen((v) => !v)}
                            className="md:hidden p-2 rounded-full text-text-muted hover:text-white hover:bg-white/5 transition-colors"
                            aria-label={open ? 'Close menu' : 'Open menu'}
                            aria-expanded={open}
                            aria-controls="mobile-menu"
                        >
                            {open ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>

                {open && (
                    <div id="mobile-menu" className="md:hidden flex flex-col pt-4 pb-2 mt-3 border-t border-white/10">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setOpen(false)}
                                className="py-2.5 text-sm font-medium text-text-muted hover:text-white transition-colors"
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
