"use client";

import { CheckCircle2, ChevronRight, Share2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";

export default function ThankYou() {
    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);

        const formData = new FormData(e.currentTarget);
        const pricingWillingness = formData.get('pricing') as string;
        const biggestAnnoyance = formData.get('annoyance') as string;

        let waitlistId = null;
        if (typeof window !== 'undefined') {
            waitlistId = new URLSearchParams(window.location.search).get('id');
        }

        try {
            const res = await fetch("/api/survey", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ pricingWillingness, biggestAnnoyance, waitlistId }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Failed to submit survey");
            }

            // The user requested tracking events like willingness_pay_yes|maybe|no
            let eventSuffix = 'no';
            if (pricingWillingness.includes('Yes')) eventSuffix = 'yes';
            if (pricingWillingness.includes('Maybe')) eventSuffix = 'maybe';

            trackEvent(`willingness_pay_${eventSuffix}`);

            setSubmitted(true);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
            <div className="max-w-2xl w-full">

                {/* Success Message Header */}
                <div className="text-center mb-10">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 className="w-10 h-10 text-green-500" />
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3 tracking-tight">You're on the early access list!</h1>
                    <p className="text-lg text-slate-600">We'll notify you as soon as QuoteSnap is ready for you to try.</p>
                </div>

                {/* Validation Survey Card */}
                <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/40 border border-slate-100 overflow-hidden relative">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-indigo-400"></div>

                    <div className="p-8 md:p-10">
                        {!submitted ? (
                            <form onSubmit={handleSubmit}>
                                <div className="mb-8">
                                    <h2 className="text-xl font-bold text-slate-900 mb-2">Help us build what you actually need</h2>
                                    <p className="text-slate-500 text-sm">Takes literally 15 seconds to answer these two questions.</p>
                                </div>

                                <div className="space-y-8">
                                    <div>
                                        <label className="block text-base font-medium text-slate-800 mb-4">
                                            1. If QuoteSnap saved you 3-5 hours a week in admin work, would you pay $19/month for it?
                                        </label>
                                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                            {['Yes, absolutely', 'Maybe, need to see it', 'No, not worth it'].map((option, i) => (
                                                <label key={i} className="cursor-pointer">
                                                    <input type="radio" name="pricing" value={option} className="peer sr-only" required />
                                                    <div className="px-4 py-3 border border-slate-200 rounded-xl text-center text-sm font-medium text-slate-600 peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:text-primary hover:border-slate-300 transition-all">
                                                        {option}
                                                    </div>
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-base font-medium text-slate-800 mb-4">
                                            2. What is the #1 most annoying thing about creating quotes today?
                                        </label>
                                        <textarea
                                            required
                                            name="annoyance"
                                            rows={3}
                                            placeholder="e.g. Trying to calculate material costs, formatting the PDF, remembering what I charged last time..."
                                            className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm bg-slate-50 focus:bg-white focus:ring-2 focus:ring-primary/50 focus:border-primary focus:outline-none transition-all resize-none"
                                        ></textarea>
                                    </div>

                                    {error && (
                                        <div className="p-3 bg-red-50 border border-red-100 rounded-lg text-sm text-red-600 text-center">
                                            {error}
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-medium transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-70"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                                Submitting...
                                            </>
                                        ) : (
                                            <>Submit Feedback <ChevronRight className="w-4 h-4" /></>
                                        )}
                                    </button>
                                </div>
                            </form>
                        ) : (
                            <div className="text-center py-8">
                                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl">🎉</span>
                                </div>
                                <h2 className="text-2xl font-bold text-slate-900 mb-2">Thanks for the feedback!</h2>
                                <p className="text-slate-500 mb-8">This helps us build exactly what you need.</p>

                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <Link href="/" className="px-6 py-3 border border-slate-200 text-slate-600 rounded-xl font-medium hover:bg-slate-50 transition-colors">
                                        Back to Home
                                    </Link>
                                    <Link href="/product-preview" className="px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary-hover transition-colors shadow-sm">
                                        View Live Preview
                                    </Link>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
