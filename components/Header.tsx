"use client";

import { useState } from "react";
import Link from "next/link";
import "./Header.css";

const NAV_LINKS = [
    { label: "HOME", href: "/" },
    { label: "ABOUT US", href: "/about" },
    { label: "PRODUCT", href: "/product" },
    { label: "SERVICES", href: "/services" },
    { label: "CONTACT", href: "/contact" },
];

export default function Header() {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <header className="site-header">
            {/* ── Blue accent line at top ── */}
            <div className="header-accent-line" />

            <div className="header-inner">
                {/* ── Logo ── */}
                <Link href="/" className="header-logo">
                    <span className="logo-title">AXION</span>
                    <span className="logo-subtitle">CRITICAL POWER SOLUTIONS</span>
                </Link>

                {/* ── Desktop Nav ── */}
                <nav className="header-nav">
                    {NAV_LINKS.map((link) => (
                        <Link key={link.href} href={link.href} className="nav-link">
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* ── CTA Button ── */}
                <Link href="/contact" className="header-cta">
                    Get In Touch
                    <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </Link>

                {/* ── Mobile Hamburger ── */}
                <button
                    className="mobile-toggle"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle menu"
                >
                    <span className={`hamburger ${mobileOpen ? "open" : ""}`}>
                        <span />
                        <span />
                        <span />
                    </span>
                </button>
            </div>

            {/* ── Mobile Menu ── */}
            <div className={`mobile-menu ${mobileOpen ? "active" : ""}`}>
                {NAV_LINKS.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        className="mobile-link"
                        onClick={() => setMobileOpen(false)}
                    >
                        {link.label}
                    </Link>
                ))}
                <Link
                    href="/contact"
                    className="header-cta mobile-cta"
                    onClick={() => setMobileOpen(false)}
                >
                    Get In Touch
                    <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </Link>
            </div>

            {/* ── Bottom border line ── */}
            <div className="header-bottom-line" />
        </header>
    );
}
