"use client";

import { ArrowLeft, Edit2, FileDown, FileText, Send, UploadCloud } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";

export default function ProductPreview() {
    const [isGenerating, setIsGenerating] = useState(false);
    const [showPreview, setShowPreview] = useState(false);

    const handleGenerate = (e: React.FormEvent) => {
        e.preventDefault();
        setIsGenerating(true);
        setTimeout(() => {
            setIsGenerating(false);
            setShowPreview(true);
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Mini Nav */}
            <nav className="border-b border-slate-200 bg-white px-6 py-4 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors">
                    <ArrowLeft className="w-4 h-4" /> Back to Home
                </Link>
                <Link
                    href="/#waitlist"
                    onClick={() => trackEvent('cta_join_click', { location: 'preview_nav' })}
                    className="px-4 py-2 bg-primary/10 text-primary hover:bg-primary/20 rounded-lg text-sm font-medium transition-colors"
                >
                    Join Early Access
                </Link>
            </nav>

            <div className="max-w-6xl mx-auto px-6 py-8">
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-slate-900">Interactive Preview</h1>
                    <p className="text-slate-500">This is a mockup of the QuoteSnap dashboard. Try generating a quote below.</p>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Left panel: Form */}
                    <div className="w-full lg:w-1/3 space-y-6">
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                            <h2 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-4">Create New AI Quote</h2>

                            <form onSubmit={handleGenerate} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Customer Name</label>
                                    <input type="text" defaultValue="Sarah Johnson" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50" />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Service Type</label>
                                    <select className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50">
                                        <option>Deep Cleaning</option>
                                        <option>Pressure Washing</option>
                                        <option>Lawn Maintenance</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Project Scope</label>
                                    <textarea
                                        rows={4}
                                        defaultValue="Full deep cleaning of 4-bedroom house. Includes inside windows, oven, and refrigerator deep clean. Property is approx 2,500 sq ft."
                                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 resize-none/Users/detatsatrio/Documents/quotesnap"
                                    ></textarea>
                                </div>

                                <div>
                                    <label className="flex items-center justify-between text-sm font-medium text-slate-700 mb-1">
                                        AI Guidance Level
                                        <div className="w-8 h-4 bg-primary rounded-full relative">
                                            <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full"></div>
                                        </div>
                                    </label>
                                    <p className="text-xs text-slate-500">AI will automatically structure and format your raw notes into a professional quote.</p>
                                </div>

                                <div className="pt-4 mt-4 border-t border-slate-100">
                                    <button
                                        type="submit"
                                        disabled={isGenerating}
                                        className="w-full py-3 bg-primary hover:bg-primary-hover text-white rounded-xl font-medium shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                                    >
                                        {isGenerating ? (
                                            <>
                                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                                Generating with AI...
                                            </>
                                        ) : (
                                            'Generate Quote'
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Right panel: Preview */}
                    <div className="w-full lg:w-2/3">
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden h-full flex flex-col">
                            <div className="bg-primary px-6 py-4 flex items-center justify-between">
                                <h2 className="text-white font-medium">Professional Quote Preview</h2>
                                <div className="flex gap-2">
                                    <button className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5">
                                        <Edit2 className="w-3.5 h-3.5" /> Edit
                                    </button>
                                </div>
                            </div>

                            <div className="flex-1 bg-slate-100 p-6 flex items-center justify-center">
                                {!showPreview ? (
                                    <div className="text-center text-slate-400">
                                        <FileText className="w-12 h-12 mx-auto mb-3 opacity-20" />
                                        <p>Click "Generate Quote" to see the AI preview</p>
                                    </div>
                                ) : (
                                    <div className="w-full max-w-2xl bg-white shadow-lg p-10 rounded-sm mt-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                        {/* Mock PDF Document */}
                                        <div className="flex justify-between items-start mb-12 border-b border-slate-200 pb-8">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary font-bold">QS</div>
                                                <div>
                                                    <h3 className="font-bold text-slate-900">Your Company Name</h3>
                                                    <p className="text-sm text-slate-500">Premium Home Services</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <h2 className="text-2xl font-light text-slate-400 uppercase tracking-widest mb-1">Estimate</h2>
                                                <p className="text-sm text-slate-500 text-right">Date: {new Date().toLocaleDateString()}</p>
                                                <p className="text-sm text-slate-500 text-right">Quote #: EST-1025</p>
                                            </div>
                                        </div>

                                        <div className="mb-10 text-slate-700">
                                            <h4 className="font-bold text-slate-900 mb-1 text-lg">Prepared for Sarah Johnson</h4>
                                            <p className="text-sm">Client contact details</p>
                                        </div>

                                        <div className="mb-8">
                                            <h4 className="font-bold text-slate-900 mb-2">Project: Residential Deep Clean</h4>
                                            <p className="text-sm leading-relaxed text-slate-600">
                                                Complete top-to-bottom deep cleaning service for 2,500 sq ft residential property. Includes specialized cleaning of interior windows, oven detailing, and refrigerator sanitation.
                                            </p>
                                        </div>

                                        <table className="w-full mb-8">
                                            <thead>
                                                <tr className="border-b-2 border-slate-900 text-left">
                                                    <th className="py-2 text-sm font-bold text-slate-900 uppercase">Service Description</th>
                                                    <th className="py-2 text-sm font-bold text-slate-900 uppercase text-right">Amount</th>
                                                </tr>
                                            </thead>
                                            <tbody className="text-sm division-y divide-slate-100">
                                                <tr className="border-b border-slate-100">
                                                    <td className="py-3 text-slate-700">Base Deep Cleaning (4 Bdrm)</td>
                                                    <td className="py-3 text-right font-medium">$450.00</td>
                                                </tr>
                                                <tr className="border-b border-slate-100">
                                                    <td className="py-3 text-slate-700">Interior Window Detailing</td>
                                                    <td className="py-3 text-right font-medium">$120.00</td>
                                                </tr>
                                                <tr className="border-b border-slate-100">
                                                    <td className="py-3 text-slate-700">Appliance Deep Clean (Oven & Fridge)</td>
                                                    <td className="py-3 text-right font-medium">$95.00</td>
                                                </tr>
                                            </tbody>
                                            <tfoot>
                                                <tr>
                                                    <td className="py-4 text-right font-bold text-slate-900 text-lg">Total Estimate:</td>
                                                    <td className="py-4 text-right font-bold text-primary text-xl">$665.00</td>
                                                </tr>
                                            </tfoot>
                                        </table>

                                        <div className="text-xs text-slate-500 border-t border-slate-200 pt-6 mt-12 text-center">
                                            <p>Terms: This estimate is valid for 30 days. Final price may vary slightly based on on-site inspection.</p>
                                            <p className="mt-1">Powered by QuoteSnap</p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="bg-white px-6 py-4 border-t border-slate-200 flex justify-between items-center rounded-b-2xl">
                                <button className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-lg text-sm font-medium transition-colors">
                                    Save Draft
                                </button>
                                <div className="flex gap-2">
                                    <button className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
                                        <FileDown className="w-4 h-4" /> Download PDF
                                    </button>
                                    <button className="px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2 shadow-sm">
                                        <Send className="w-4 h-4" /> Email Client
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
