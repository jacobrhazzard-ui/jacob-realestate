// About.jsx
'use client';

import { usePathname } from 'next/navigation';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useAnimation } from 'framer-motion';
import { useEffect, useState } from 'react';
import Footer from '../footer';
import Navigation from '../navbar';


export default function About() {
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState(false);
    const navItems = [
        { label: 'Sell', href: '/sell' },
        { label: 'Buy', href: '/buy' },
        { label: 'About', href: '/about' },
        // { label: 'Testimonials', href: '/testimonials' },
    ];

    return (
        <>
            <Head>
                <title>About Jacob Hazzard | San Clemente Real Estate</title>
                <meta
                    name="description"
                    content="Learn more about Jacob Hazzard, a real estate expert based in San Clemente, CA. Helping buyers and sellers across San Clemente and Orange County."
                />
            </Head>
            <main className="text-gray-900 bg-[#faf8f4] font-sans">
                {/* Navigation */}

                {/* Hero Section */}
                <section
                    className="relative min-h-screen h-[130h] md:h-[100vh] bg-cover bg-center flex flex-col justify-start px-0 "
                    style={{ backgroundImage: "url('/photos/san-clemente/pier-bowl-aerial-golden-hour.jpg')" }}
                    key={`about-hero-${pathname}`}
                >
                    {/* Dark overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/75 to-black/20 z-10" />

                    <Navigation />

                    {/* Animated Title and Subtitle */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="relative z-20 text-white text-center max-w-4xl mx-auto"
                    >
                        <h1 className="text-5xl md:text-6xl font-bold f1 mb-4 mt-50 2xl:mt-75 font-extralight leading-[0.85] mb-8 tracking-tight">
                            Meet <span className="text-6xl md:text-7xl font-medium f1 tracking-tight">
                                Jacob Hazzard
                            </span>
                        </h1>

                        <p className="text-lg md:text-2xl font-light f2 text-white/90">
                            A San Clemente native helping buyers and sellers across Orange County, with honest advice and a clear plan.
                        </p>
                    </motion.div>

                    {/* Headshot and Bio */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="relative z-20 mt-0 md:mt-auto mb-20 pb-12 flex flex-col md:flex-row items-center md:items-end gap-10 max-w-[1600px] w-full mx-auto px-0 "
                    >
                        {/* Headshot flush left and wide */}
                        <div className="relative w-full h-[350px] mt-15 md:mt-0 md:w-1/2 aspect-[3/4] md:h-[500px]">
                            <Image
                                src="/headshot3.png"
                                alt="Jacob Hazzard"
                                fill
                                className="object-contain object-center"
                                priority
                            />
                        </div>

                        {/* Bio content */}
                        <div className="text-white max-w-xl px-6 md:px-0 md:pr-12 self-center">
                            <p className="uppercase text-xl tracking-widest mb-2 f2 text-white/70">
                                Behind the Sale
                            </p>
                            <h2 className="text-4xl font-semibold f1 mb-4">
                                Experience. Vision. Results.
                            </h2>
                            <p className="text-xl f2 font-light mb-3 text-white/90">
                                Clients choose Jacob for more than just his local knowledge—they value his ability to listen, tailor strategies to their goals, and deliver results that feel both seamless and personal. Whether navigating a high-stakes coastal sale, helping a buyer land the perfect home, or guiding an investor toward the right opportunity, Jacob brings sharp market insight, consistent communication, and hands-on support from start to finish.
                            </p>

                        </div>
                    </motion.div>

                </section>

                {/* Quote/Testimonial Section */}
                <section className="relative py-24 px-6 bg-[#e2ded4] text-center">
                    <div className="max-w-3xl mx-auto">
                        <motion.blockquote
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="text-2xl italic font-light f2 text-gray-700 mb-6"
                        >
                            “Jacob Hazzard is as good as it gets! He found the exact type of niche property we were looking for”
                        </motion.blockquote>
                        <p className="text-sm uppercase tracking-widest f2 text-gray-500">— Colin Powers, Client</p>
                    </div>
                </section>
                <section className="relative bg-[#2e2b28] px-6 py-24 text-white">
                    <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
                        {/* Text Content */}
                        <div className="w-full md:w-1/2 text-left">
                            <p className="uppercase text-sm tracking-widest text-gray-400 mb-3 f2">
                                A Personal Note
                            </p>
                            <h2 className="text-4xl md:text-5xl font-semibold text-white mb-6 f1">
                                Born Here. Built Here. Sold Here.
                            </h2>
                            <div className="space-y-5 text-base md:text-lg text-gray-300 font-light f2 leading-relaxed">
                                <p>
                                    I&apos;m Jacob Hazzard, a REALTOR® with Luxre Realty and a San Clemente native. I grew up in Forster Ranch, live in the Pier Bowl, and know these neighborhoods the way only a local can: how each street lives, what sets each pocket of town apart, and what a home is truly worth beyond the numbers.
                                </p>
                                <p>
                                    I earned my bachelor&apos;s degree in business and economics from Westmont College and the rank of Eagle Scout. Both shaped how I work: prepared, disciplined and accountable to the people I represent. I&apos;m backed by Luxre Realty, a brokerage serving Orange County since 2011 with more than $2 billion in sales.
                                </p>
                                <p>
                                    Whether you&apos;re buying your first home, growing an investment portfolio, downsizing or relocating to the coast, you&apos;ll have an agent who is honest, thoughtful and fully in your corner from the first conversation through closing day. My clients&apos; 5-star Google reviews speak to that.
                                </p>
                                <p>
                                    For sellers, I&apos;m a Zillow Showcase agent, which puts your home in a select group: fewer than 1% of homes on Zillow get Showcase treatment. According to Zillow&apos;s data, Showcase listings draw about 75% more views, saves and shares and sell for 2% more on average than similar homes without it. I pair that with a launch plan built around your goals, pricing grounded in real data and local insight, and my own audience: my social media following of 19,000+ draws more than 1 million views a month, so thousands of buyers see my clients&apos; homes through video tours.
                                </p>
                                <p>
                                    For buyers, I give straight answers and the local knowledge to make a confident decision, plus access to off-market and coming-soon homes through my local network, often before they&apos;re ever listed publicly.
                                </p>
                                <p>
                                    Let&apos;s talk about your next move. Call or text me anytime at <a href="tel:+19492919395" className="underline underline-offset-4 hover:text-white">(949) 291-9395</a>.
                                </p>
                            </div>

                        </div>
                        {/* Image on the Right */}
                        <div className="w-full md:w-1/2 relative h-[400px] md:h-[600px] overflow-hidden">
                            <Image
                                src="/casual-1.jpeg" // Replace with your actual image path
                                alt="Jacob Hazzard candid"
                                fill
                                className="object-contain object-center"
                                priority
                            />
                        </div>
                    </div>
                </section>
                {/* Values / Philosophy Section */}
                {/* Values / Philosophy Section - Option 3: Background Patterns/Textures */}
                <section className="relative bg-[#242220] text-white py-24 px-6">
                    <div className="max-w-6xl mx-auto text-center mb-16">
                        <p className="uppercase text-sm tracking-widest text-gray-400 mb-3 f2">
                            My Philosophy
                        </p>
                        <h2 className="text-4xl md:text-5xl font-semibold mb-6 f1">
                            What Drives My Work
                        </h2>
                        <p className="text-lg md:text-xl text-gray-300 font-light f2 max-w-3xl mx-auto">
                            Every decision, every detail, and every client relationship is guided by a clear set of values that ensure excellence and trust.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
                        {/* Card 1 - Design Pattern */}
                        <div className="relative bg-[#2e2b28] p-8 text-left hover:scale-105 transition-transform duration-300 overflow-hidden">
                            {/* Blueprint-style background pattern */}
                            <div className="absolute inset-0 opacity-5">
                                <svg width="100%" height="100%" viewBox="0 0 200 200" className="absolute inset-0">
                                    <defs>
                                        <pattern id="blueprint" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                                            <rect width="40" height="40" fill="none" stroke="#ffffff" strokeWidth="0.5" />
                                            <rect x="10" y="10" width="20" height="20" fill="none" stroke="#ffffff" strokeWidth="0.5" />
                                            <circle cx="20" cy="20" r="3" fill="none" stroke="#ffffff" strokeWidth="0.5" />
                                        </pattern>
                                    </defs>
                                    <rect width="100%" height="100%" fill="url(#blueprint)" />
                                </svg>
                            </div>
                            <div className="relative z-10">
                                <div className="w-16 h-1 bg-amber-500 mb-6"></div>
                                <h3 className="text-2xl font-semibold mb-4 f1">Design-Driven Approach</h3>
                                <p className="text-gray-300 font-light f2">
                                    I believe great design transforms properties and maximizes value. From layout to lighting, no detail is overlooked.
                                </p>
                            </div>
                        </div>

                        {/* Card 2 - Trust/Connection Pattern */}
                        <div className="relative bg-[#2e2b28] p-8 text-left hover:scale-105 transition-transform duration-300 overflow-hidden">
                            {/* Connection nodes pattern */}
                            <div className="absolute inset-0 opacity-5">
                                <svg width="100%" height="100%" viewBox="0 0 200 200" className="absolute inset-0">
                                    <defs>
                                        <pattern id="network" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
                                            <circle cx="25" cy="25" r="2" fill="#ffffff" />
                                            <circle cx="0" cy="0" r="1" fill="#ffffff" />
                                            <circle cx="50" cy="0" r="1" fill="#ffffff" />
                                            <circle cx="0" cy="50" r="1" fill="#ffffff" />
                                            <circle cx="50" cy="50" r="1" fill="#ffffff" />
                                            <line x1="25" y1="25" x2="0" y2="0" stroke="#ffffff" strokeWidth="0.5" />
                                            <line x1="25" y1="25" x2="50" y2="0" stroke="#ffffff" strokeWidth="0.5" />
                                            <line x1="25" y1="25" x2="0" y2="50" stroke="#ffffff" strokeWidth="0.5" />
                                            <line x1="25" y1="25" x2="50" y2="50" stroke="#ffffff" strokeWidth="0.5" />
                                        </pattern>
                                    </defs>
                                    <rect width="100%" height="100%" fill="url(#network)" />
                                </svg>
                            </div>
                            <div className="relative z-10">
                                <div className="w-16 h-1 bg-[#d8c39e] mb-6"></div>
                                <h3 className="text-2xl font-semibold mb-4 f1">Client-First Mindset</h3>
                                <p className="text-gray-300 font-light f2">
                                    Your goals guide my every move. I listen, adapt, and act with your best interests at the forefront.
                                </p>
                            </div>
                        </div>

                        {/* Card 3 - Success/Growth Pattern */}
                        <div className="relative bg-[#2e2b28] p-8 text-left hover:scale-105 transition-transform duration-300 overflow-hidden">
                            {/* Upward trending pattern */}
                            <div className="absolute inset-0 opacity-5">
                                <svg width="100%" height="100%" viewBox="0 0 200 200" className="absolute inset-0">
                                    <defs>
                                        <pattern id="growth" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                                            <polyline points="10,50 20,40 30,30 40,20 50,10" stroke="#ffffff" strokeWidth="1" fill="none" />
                                            <circle cx="15" cy="45" r="1.5" fill="#ffffff" />
                                            <circle cx="25" cy="35" r="1.5" fill="#ffffff" />
                                            <circle cx="35" cy="25" r="1.5" fill="#ffffff" />
                                            <circle cx="45" cy="15" r="1.5" fill="#ffffff" />
                                            <polygon points="45,10 50,10 50,15" fill="#ffffff" />
                                        </pattern>
                                    </defs>
                                    <rect width="100%" height="100%" fill="url(#growth)" />
                                </svg>
                            </div>
                            <div className="relative z-10">
                                <div className="w-16 h-1 bg-green-500 mb-6"></div>
                                <h3 className="text-2xl font-semibold mb-4 f1">Results That Last</h3>
                                <p className="text-gray-300 font-light f2">
                                    I measure success by both the financial gains I deliver and the lasting partnerships I build—clients who return for their next transaction and refer their closest friends.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <p className="text-lg md:text-md text-gray-300 font-light text-center f2 leading-relaxed p-10">
                            Having spent his entire life in the area, Jacob understands the nuances of each neighborhood—from blufftop estates to off-market opportunities—and uses that insight to benefit every client he serves. Backed by a top-tier luxury brokerage, he offers a refined, relationship-driven experience grounded in integrity and performance.
                        </p>
                    </div>
                </section>
                {/* Call to Action */}
                <section className="relative bg-black py-24 px-6 text-center text-white overflow-hidden">
                    <div className="absolute inset-0 bg-[url('/cordoba4.jpeg')] opacity-40 bg-cover bg-center z-0" />
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative z-10 max-w-3xl mx-auto"
                    >
                        <h2 className="text-4xl md:text-5xl font-heading f1 mb-6">Ready to Make a Move?</h2>
                        <p className="text-lg md:text-xl f2 font-light mb-10">
                            Whether you&apos;re buying or selling, Jacob brings local knowledge, honest advice and a clear plan.
                        </p>
                        <button
                            className="inline-flex items-center gap-3 text-white border border-white px-10 py-4 text-lg tracking-wide shadow-md font-light hover:shadow-xl hover:scale-105 hover:bg-white hover:text-black transition-all duration-300 ease-in-out"
                        >
                            <Link href="/contact" >
                                Schedule a Consultation →
                            </Link>
                        </button>
                    </motion.div>
                </section>
                {/* Footer */}
                <Footer />
            </main>
        </>
    );
}
