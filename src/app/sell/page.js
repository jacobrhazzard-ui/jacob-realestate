"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { CheckCircle, ArrowRight } from 'lucide-react';
import PageVideoHero from '../home/pageVideoHero';
import Reveal from '../reveal';
import Footer from '../footer';
import { SOCIAL, followersLabel } from '../lp/sell-my-home-san-clemente/socialReels';
import ZillowShowcase from '../lp/sell-my-home-san-clemente/zillowShowcase';
import SellPastSlide from '../sellpastslideshow';
import ReviewQuote from '../reviewQuote';

export default function SellHomePage() {
    const [formData, setFormData] = useState({
        address: '',
        city: '',
        zipCode: '',
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        timeframe: '',
        propertyType: '',
        additionalInfo: ''
    });

    const navItems = [
        { label: 'Sell', href: '/sell' },
        { label: 'Buy', href: '/buy' },
        { label: 'About', href: '/about' },
        // { label: 'Testimonials', href: '/testimonials' },
    ];

    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch('/api/lead', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ ...formData, kind: 'seller' }),
            });

            if (response.ok) {
                console.log('Form submitted successfully:', formData);
                setIsSubmitted(true);

                setTimeout(() => {
                    setIsSubmitted(false);
                    setFormData({
                        address: '',
                        city: '',
                        zipCode: '',
                        firstName: '',
                        lastName: '',
                        email: '',
                        phone: '',
                        timeframe: '',
                        propertyType: '',
                        additionalInfo: ''
                    });
                }, 3000);
            } else {
                console.error('Form submission failed');
                // Handle error - you might want to show an error message to the user
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            // Handle network errors - you might want to show an error message to the user
        }
    };

    useEffect(() => {
        const hash = sessionStorage.getItem('scrollTarget');
        if (hash) {
            const element = document.getElementById(hash);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
            sessionStorage.removeItem('scrollTarget'); // prevent repeat scrolling
        }
    }, []);

    return (
        <main className="min-h-screen bg-[#faf8f4] text-gray-900">
            <PageVideoHero
                eyebrow="Selling in San Clemente & Orange County"
                title={<>Prepared to sell<br />for more.</>}
                subtitle="A data-backed price, practical advice on which updates are worth making, and marketing that reaches more than a million views a month."
                video={{ desktop: '/video/hero-miramar-outdoor.mp4', mobile: '/video/hero-miramar-outdoor-mobile.mp4', poster: '/video/hero-miramar-outdoor-poster.jpg' }}
            >
                <a href="#property-valuation" className="f2 text-sm uppercase tracking-[0.2em] bg-white text-black px-8 py-4 text-center hover:bg-white/85 transition">What&apos;s my home worth?</a>
                <Link href="/how-i-market" className="f2 text-sm uppercase tracking-[0.2em] border border-white/80 px-8 py-4 text-center hover:bg-white hover:text-black transition">How I market homes</Link>
                <a href="tel:+19492919395" className="f2 text-sm uppercase tracking-[0.2em] border border-white/80 px-8 py-4 text-center hover:bg-white hover:text-black transition">Call (949) 291-9395</a>
            </PageVideoHero>

            {/* Valuation */}
            <section id="property-valuation" className="scroll-mt-8 grid lg:grid-cols-2 bg-white">
                <div className="relative h-[50vh] lg:h-auto lg:min-h-[820px]">
                    <Image src="/cordoba8.jpeg" alt="433 E Avenida Cordoba, San Clemente, sold by Jacob Hazzard" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-0 p-8 md:p-12 text-white max-w-lg">
                        <p className="f2 text-xs uppercase tracking-[0.35em] text-white/70 mb-4">Free &amp; confidential</p>
                        <h2 className="f1 font-extralight uppercase tracking-[0.08em] text-3xl md:text-5xl leading-tight">A real valuation, in 24 hours</h2>
                        <p className="f2 text-white/80 mt-4">Not an automated guess. I personally review your home against the sales that truly compare.</p>
                    </div>
                </div>
                <div className="flex items-center px-6 py-16 md:px-16 lg:px-20">
                    <div className="w-full max-w-xl" id="home-valuation">
                        <p className="f2 text-xs uppercase tracking-[0.35em] text-gray-500 mb-4">Property valuation</p>
                        <h2 className="f1 font-extralight uppercase tracking-[0.08em] text-3xl md:text-4xl text-black">What&apos;s my home worth?</h2>
                        <a href="https://hmbt.co/kchWWZ" target="_blank" rel="noopener noreferrer" className="mt-8 flex items-center justify-between gap-4 border border-black px-5 py-4 hover:bg-black hover:text-white transition group">
                            <span>
                                <span className="block f2 text-sm uppercase tracking-[0.15em]">Just curious? Get an instant estimate</span>
                                <span className="block f2 text-xs text-gray-500 group-hover:text-gray-300 mt-1">Free automated home value report, updated monthly</span>
                            </span>
                            <span aria-hidden="true" className="text-xl">&rarr;</span>
                        </a>
                        <p className="mt-6 mb-8 f2 text-xs text-gray-500 uppercase tracking-[0.15em]">Or get a precise valuation from Jacob</p>
                        {!isSubmitted ? (
                                    <div className="space-y-6">
                                        {/* Property Address */}
                                        <div className="space-y-1" >
                                            <label className="block f2 text-[11px] text-gray-600 uppercase tracking-[0.2em]">
                                                Property Address
                                            </label>
                                            <input
                                                type="text"
                                                name="address"
                                                value={formData.address}
                                                onChange={handleInputChange}
                                                required
                                                placeholder="Enter your property address"
                                                className="w-full py-3 border-b border-gray-300 focus:border-black transition-all f2 text-base bg-transparent focus:outline-none"
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-6">
                                            <div className="space-y-1">
                                                <label className="block f2 text-[11px] text-gray-600 uppercase tracking-[0.2em]">
                                                    City
                                                </label>
                                                <input
                                                    type="text"
                                                    name="city"
                                                    value={formData.city}
                                                    onChange={handleInputChange}
                                                    required
                                                    placeholder="City"
                                                    className="w-full py-3 border-b border-gray-300 focus:border-black transition-all f2 text-base bg-transparent focus:outline-none"
                                                />
                                            </div>
                                            <div className="space-y-1">
                                                <label className="block f2 text-[11px] text-gray-600 uppercase tracking-[0.2em]">
                                                    ZIP Code
                                                </label>
                                                <input
                                                    type="text"
                                                    name="zipCode"
                                                    value={formData.zipCode}
                                                    onChange={handleInputChange}
                                                    required
                                                    placeholder="ZIP"
                                                    className="w-full py-3 border-b border-gray-300 focus:border-black transition-all f2 text-base bg-transparent focus:outline-none"
                                                />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-6">
                                            <div className="space-y-1">
                                                <label className="block f2 text-[11px] text-gray-600 uppercase tracking-[0.2em]">
                                                    First Name
                                                </label>
                                                <input
                                                    type="text"
                                                    name="firstName"
                                                    value={formData.firstName}
                                                    onChange={handleInputChange}
                                                    required
                                                    placeholder="First name"
                                                    className="w-full py-3 border-b border-gray-300 focus:border-black transition-all f2 text-base bg-transparent focus:outline-none"
                                                />
                                            </div>
                                            <div className="space-y-1">
                                                <label className="block f2 text-[11px] text-gray-600 uppercase tracking-[0.2em]">
                                                    Last Name
                                                </label>
                                                <input
                                                    type="text"
                                                    name="lastName"
                                                    value={formData.lastName}
                                                    onChange={handleInputChange}
                                                    required
                                                    placeholder="Last name"
                                                    className="w-full py-3 border-b border-gray-300 focus:border-black transition-all f2 text-base bg-transparent focus:outline-none"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-1">
                                            <label className="block f2 text-[11px] text-gray-600 uppercase tracking-[0.2em]">
                                                Email Address
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                required
                                                placeholder="your.email@example.com"
                                                className="w-full py-3 border-b border-gray-300 focus:border-black transition-all f2 text-base bg-transparent focus:outline-none"
                                            />
                                        </div>

                                        <div className="space-y-1">
                                            <label className="block f2 text-[11px] text-gray-600 uppercase tracking-[0.2em]">
                                                Phone Number
                                            </label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleInputChange}
                                                required
                                                placeholder="(949) 123-4567"
                                                className="w-full py-3 border-b border-gray-300 focus:border-black transition-all f2 text-base bg-transparent focus:outline-none"
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-6">
                                            <div className="space-y-1">
                                                <label className="block f2 text-[11px] text-gray-600 uppercase tracking-[0.2em]">
                                                    Timeline
                                                </label>
                                                <select
                                                    name="timeframe"
                                                    value={formData.timeframe}
                                                    onChange={handleInputChange}
                                                    className="w-full py-3 border-b border-gray-300 focus:border-black transition-all f2 text-base bg-transparent focus:outline-none"
                                                >
                                                    <option value="">Select timeframe</option>
                                                    <option value="immediately">Ready to sell</option>
                                                    <option value="1-3 months">1-3 months</option>
                                                    <option value="3-6 months">3-6 months</option>
                                                    <option value="6+ months">6+ months</option>
                                                    <option value="just exploring">Exploring options</option>
                                                </select>
                                            </div>
                                            <div className="space-y-1">
                                                <label className="block f2 text-[11px] text-gray-600 uppercase tracking-[0.2em]">
                                                    Property Type
                                                </label>
                                                <select
                                                    name="propertyType"
                                                    value={formData.propertyType}
                                                    onChange={handleInputChange}
                                                    className="w-full py-3 border-b border-gray-300 focus:border-black transition-all f2 text-base bg-transparent focus:outline-none"
                                                >
                                                    <option value="">Select property type</option>
                                                    <option value="single-family">Single-Family Home</option>
                                                    <option value="condo">Condominium</option>
                                                    <option value="townhouse">Townhouse</option>
                                                    <option value="multi-family">Multi-Family Property</option>
                                                    <option value="vacant-land">Vacant Land / Lot</option>
                                                    <option value="farm-ranch">Farm / Ranch</option>
                                                    <option value="luxury">Luxury Estate</option>
                                                    <option value="historic">Historic / Character Home</option>
                                                    <option value="new-construction">New Construction</option>
                                                    <option value="investment">Investment Property</option>
                                                    <option value="other">Other</option>
                                                </select>
                                            </div>
                                        </div>

                                        <button
                                            onClick={handleSubmit}
                                            className="w-full bg-black text-white py-5 px-8 f2 text-sm uppercase tracking-[0.2em] hover:bg-gray-800 transition flex items-center justify-center gap-4 group mt-6"
                                        >
                                            <span>Get my home value</span>
                                            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                        </button>

                                        <p className="text-xs text-gray-500 text-center font-light leading-relaxed pt-4 border-t border-gray-100">
                                            Confidential consultation. Jacob personally reviews every property to deliver precise market insights within 24 hours.
                                        </p>
                                    </div>
                                ) : (
                                    <div className="text-center py-20">
                                        <div className="w-16 h-16 bg-black flex items-center justify-center mx-auto mb-8">
                                            <CheckCircle className="h-10 w-10 text-white" />
                                        </div>
                                        <h3 className="f1 font-extralight uppercase tracking-[0.08em] text-2xl text-gray-900 mb-6">
                                            Analysis Request Received
                                        </h3>
                                        <div className="w-16 h-px bg-[#d8c39e] mx-auto mb-4"></div>
                                        <p className="text-gray-600 font-light leading-relaxed">
                                            Your property analysis is in motion. Expect comprehensive market insights and strategic recommendations within 24 hours.
                                        </p>
                                    </div>
                                )}
                    </div>
                </div>
            </section>

            {/* Proof strip */}
            <section className="bg-black text-white py-16 px-6">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
                    {[
                        ['Priced right', 'Built on the sales that truly compare, street by street'],
                        ['Prepared to sell', 'Which updates add value, and which don’t'],
                        ['Seen everywhere', 'Zillow Showcase, pro video and 19K+ social followers'],
                    ].map(([v, l], i) => (
                        <Reveal key={v} delay={i * 120}>
                            <p className="f1 font-extralight text-2xl md:text-3xl tracking-wide uppercase">{v}</p>
                            <p className="f2 text-[11px] uppercase tracking-[0.25em] text-white/60 mt-3">{l}</p>
                        </Reveal>
                    ))}
                </div>
            </section>

            <ReviewQuote index={1} />
            {/* Marketing preview; the full plan lives on /how-i-market */}
            <div id="how-i-market" className="lp-sans bg-[#f5f1e7] text-[#1e2a2e]">
                <section className="bg-[#12303d] text-[#f5f1e7]">
                    <div className="max-w-6xl mx-auto px-6 py-16 md:py-20">
                        <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-[#c9a96e]">How I market your home</p>
                        <h2 className="mt-3 lp-serif text-4xl sm:text-5xl font-light leading-[1.08] max-w-3xl">Your home, in front of a <em className="text-[#c9a96e] not-italic">million eyes</em> a month.</h2>
                        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-8">
                            {[
                                [SOCIAL.monthlyViews, 'Views a month across my socials'],
                                [followersLabel, 'Followers on Instagram, Facebook & TikTok'],
                                [SOCIAL.topVideoViews, 'Views on my most-viewed video'],
                                ['Showcase', 'Premium Zillow listing for your home'],
                            ].map(([v, l]) => (
                                <div key={l}>
                                    <p className="lp-serif text-4xl font-light">{v}</p>
                                    <p className="mt-1 text-[13px] text-[#d3dee2]">{l}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
                <ZillowShowcase />
                <div className="text-center py-14 bg-[#ede7d9]">
                    <p className="lp-serif text-2xl sm:text-3xl font-light">Photography, video, drone, 3D tours, social, email and more.</p>
                    <Link href="/how-i-market" className="mt-6 inline-flex items-center rounded-md bg-[#12303d] text-[#f5f1e7] px-6 py-4 font-semibold hover:bg-[#1d4a5c] transition">See the full marketing plan</Link>
                </div>
            </div>
            <SellPastSlide />

            {/* CTA */}
            <section className="relative py-32 overflow-hidden text-white">
                <Image src="/cordoba2.jpeg" alt="" fill sizes="100vw" className="object-cover" />
                <div className="absolute inset-0 bg-black/65" />
                <Reveal className="relative z-10 max-w-4xl mx-auto px-6 text-center">
                    <p className="f2 text-xs uppercase tracking-[0.35em] text-white/70 mb-4">Let&apos;s talk</p>
                    <h2 className="f1 font-extralight uppercase tracking-[0.08em] text-4xl md:text-6xl leading-tight">Your home deserves more</h2>
                    <p className="f2 text-lg text-white/80 mt-6 max-w-2xl mx-auto">Whether you&apos;re selling a first home or a coastal estate, you&apos;ll get honest advice, careful pricing and a clear plan.</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
                        <a href="#property-valuation" className="f2 text-sm uppercase tracking-[0.2em] bg-white text-black px-10 py-4 hover:bg-[#d8c39e] transition">Get my home value</a>
                        <Link href="/contact" className="f2 text-sm uppercase tracking-[0.2em] border border-white/80 px-10 py-4 hover:bg-white hover:text-black transition">Schedule a consultation</Link>
                    </div>
                </Reveal>
            </section>

            <Footer />
        </main>
    );
}
