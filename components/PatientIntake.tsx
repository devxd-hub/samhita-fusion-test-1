import React, { useState } from 'react';
import { CheckCircle, Loader2, ArrowRight, Lock, Globe, QrCode, FileText } from 'lucide-react';
import { MedicalSystem, StandardizedTerm } from '../types';
import { standardizeNotes } from '../services/geminiService';

const PatientIntake: React.FC = () => {
  const [system, setSystem] = useState<MedicalSystem>(MedicalSystem.ALLOPATHY);
  const [language, setLanguage] = useState('English');
  const [notes, setNotes] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [mappedTerms, setMappedTerms] = useState<StandardizedTerm[]>([]);
  const [consent, setConsent] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleAnalyze = async () => {
    if (!notes.trim()) return;
    setIsProcessing(true);
    const terms = await standardizeNotes(notes, system);
    setMappedTerms(terms);
    setIsProcessing(false);
  };

  const handleSubmit = () => {
    setSuccess(true);
  };

  const resetForm = () => {
    setSuccess(false);
    setNotes('');
    setMappedTerms([]);
    setConsent(false);
  };

  if (success) {
    return (
      <div className="p-8 max-w-3xl mx-auto flex flex-col items-center justify-center min-h-[60vh] text-center animate-in fade-in zoom-in duration-300">
        <div className="w-20 h-20 bg-[var(--col-secondary)] text-[var(--bg-card)] rounded-full flex items-center justify-center mb-6 shadow-lg">
            <CheckCircle size={40} />
        </div>
        <h2 className="text-3xl font-bold text-[var(--text-main)] mb-2">Case Uploaded Successfully</h2>
        <p className="text-[var(--text-muted)] max-w-md mb-8">
            The record has been de-identified, mapped to WHO TM codes, and securely added to the research network.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg">
            <button className="flex items-center justify-center gap-2 p-4 rounded-xl border border-[var(--border-color)] hover:border-[var(--col-deep)] hover:bg-[var(--col-primary-dim)] transition-all bg-[var(--bg-card)] text-[var(--text-main)] shadow-sm group">
                <QrCode size={20} className="text-[var(--col-deep)] group-hover:scale-110 transition-transform" />
                <span className="font-medium">Generate Patient QR</span>
            </button>
            <button className="flex items-center justify-center gap-2 p-4 rounded-xl border border-[var(--border-color)] hover:border-[var(--col-deep)] hover:bg-[var(--col-primary-dim)] transition-all bg-[var(--bg-card)] text-[var(--text-main)] shadow-sm group">
                <FileText size={20} className="text-[var(--col-deep)] group-hover:scale-110 transition-transform" />
                <span className="font-medium">Create Case Study</span>
            </button>
        </div>
        
        <button onClick={resetForm} className="mt-8 text-[var(--col-deep)] hover:underline text-sm font-medium">
            Upload Another Case
        </button>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-8 flex justify-between items-end">
        <div>
            <h1 className="text-2xl font-bold text-[var(--text-main)] tracking-tight">Integrative Case Upload</h1>
            <p className="text-[var(--text-muted)]">Universal Health Data Uploader with AI Standardization</p>
        </div>
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-sm text-[var(--text-muted)] shadow-sm">
            <Globe size={14} />
            <span>Multilingual Support Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Input */}
        <div className="space-y-6">
          <div className="bg-[var(--bg-card)] p-6 rounded-xl border border-[var(--border-color)] shadow-sm">
            <div className="flex items-center justify-between mb-6">
                <h2 className="font-semibold text-[var(--text-main)]">Clinical Entry</h2>
                <div className="flex items-center gap-2 text-xs text-[var(--col-secondary)] bg-[var(--col-secondary)]/10 px-2 py-1 rounded-full font-medium border border-[var(--col-secondary)]/20">
                    <Lock size={12} />
                    <span>End-to-End Encrypted</span>
                </div>
            </div>

            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-[var(--text-muted)] mb-1.5">Medical System</label>
                    <select
                    value={system}
                    onChange={(e) => setSystem(e.target.value as MedicalSystem)}
                    className="w-full p-2.5 rounded-lg bg-[var(--bg-input)] border border-[var(--border-color)] text-[var(--text-main)] focus:ring-2 focus:ring-[var(--col-primary)] outline-none transition-all"
                    >
                    {Object.values(MedicalSystem).map((s) => (
                        <option key={s} value={s}>{s}</option>
                    ))}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-[var(--text-muted)] mb-1.5">Input Language</label>
                    <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full p-2.5 rounded-lg bg-[var(--bg-input)] border border-[var(--border-color)] text-[var(--text-main)] focus:ring-2 focus:ring-[var(--col-primary)] outline-none transition-all"
                    >
                    <option>English</option>
                    <option>Hindi</option>
                    <option>Mandarin</option>
                    <option>Spanish</option>
                    </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-[var(--text-muted)] mb-1.5">Patient Age</label>
                    <input type="number" className="w-full p-2.5 rounded-lg bg-[var(--bg-input)] border border-[var(--border-color)] text-[var(--text-main)] focus:ring-2 focus:ring-[var(--col-primary)] outline-none transition-all" placeholder="e.g. 45" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-[var(--text-muted)] mb-1.5">Gender</label>
                    <select className="w-full p-2.5 rounded-lg bg-[var(--bg-input)] border border-[var(--border-color)] text-[var(--text-main)] focus:ring-2 focus:ring-[var(--col-primary)] outline-none transition-all">
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                    </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--text-muted)] mb-1.5">Clinical Notes & Observations</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={8}
                  className="w-full p-3 rounded-lg bg-[var(--bg-input)] border border-[var(--border-color)] text-[var(--text-main)] focus:ring-2 focus:ring-[var(--col-primary)] outline-none resize-none text-sm placeholder-[var(--text-muted)]/50 transition-all"
                  placeholder={`Enter symptoms, diagnosis, and prescribed remedies in ${system} terminology...`}
                />
              </div>

              <div className="flex items-start gap-3 p-3 bg-[var(--bg-main)] rounded-lg border border-[var(--border-color)]">
                <input
                  type="checkbox"
                  id="consent"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 w-4 h-4 text-[var(--col-deep)] rounded border-[var(--text-muted)] focus:ring-[var(--col-deep)] cursor-pointer"
                />
                <label htmlFor="consent" className="text-xs text-[var(--text-muted)] leading-relaxed cursor-pointer">
                  <span className="font-semibold text-[var(--text-main)]">Consent & Privacy Protocol:</span> I certify that informed consent has been obtained. Data will be automatically de-identified upon submission in compliance with global privacy standards.
                </label>
              </div>

              <button
                onClick={handleAnalyze}
                disabled={!notes || isProcessing}
                className="w-full flex items-center justify-center gap-2 bg-[var(--col-deep)] text-white py-3 rounded-lg hover:bg-opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-medium shadow-md shadow-[var(--col-deep)]/20"
              >
                {isProcessing ? <Loader2 className="animate-spin" size={18} /> : <ArrowRight size={18} />}
                {isProcessing ? 'Standardizing Terminologies...' : 'Analyze & Map Codes'}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Output */}
        <div className="space-y-6">
          <div className="bg-[var(--bg-card)] p-6 rounded-xl border border-[var(--border-color)] shadow-sm h-full flex flex-col transition-colors">
            <h2 className="font-semibold text-[var(--text-main)] mb-4 flex items-center gap-2">
                Standardized Mapping Output
                <span className="text-[10px] bg-[var(--col-primary-dim)] text-[var(--col-deep)] px-2 py-0.5 rounded-full border border-[var(--col-deep)]/10">WHO TM / ICD-11</span>
            </h2>
            
            {mappedTerms.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-[var(--text-muted)] text-center p-8 border-2 border-dashed border-[var(--border-color)] rounded-lg bg-[var(--bg-main)]/50">
                <div className="w-16 h-16 bg-[var(--bg-card)] rounded-full flex items-center justify-center mb-4 shadow-sm border border-[var(--border-color)]">
                    <Loader2 size={32} className="text-[var(--col-primary)]" />
                </div>
                <p className="font-medium">Waiting for input analysis...</p>
                <p className="text-xs mt-2 opacity-70 max-w-xs">AI will map native terms (e.g., "Vata dosha") to global standards.</p>
              </div>
            ) : (
              <div className="flex-1 space-y-3 overflow-y-auto max-h-[600px] pr-2 custom-scrollbar">
                {mappedTerms.map((term, idx) => (
                  <div key={idx} className="p-4 rounded-lg border border-[var(--border-color)] bg-[var(--bg-main)] hover:border-[var(--col-primary)] transition-all group">
                    <div className="flex justify-between items-start">
                      <span className="text-sm font-semibold text-[var(--text-main)]">{term.standardizedTerm}</span>
                      <span className="text-xs font-mono bg-[var(--bg-card)] text-[var(--col-deep)] border border-[var(--border-color)] px-2 py-1 rounded shadow-sm">
                        {term.standardizedCode}
                      </span>
                    </div>
                    <div className="flex justify-between mt-3 pt-3 border-t border-[var(--border-color)] text-xs">
                      <span className="text-[var(--text-muted)]">Original: <span className="italic text-[var(--text-main)]">"{term.originalTerm}"</span></span>
                      <span className="uppercase tracking-wide text-[9px] font-bold text-[var(--text-muted)] group-hover:text-[var(--col-deep)] transition-colors">{term.category}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {mappedTerms.length > 0 && (
              <div className="mt-6 pt-4 border-t border-[var(--border-color)] animate-in fade-in slide-in-from-bottom-2">
                <button
                onClick={handleSubmit}
                disabled={!consent}
                className="w-full bg-[var(--text-main)] text-[var(--bg-card)] py-3 rounded-lg hover:opacity-90 transition-colors disabled:opacity-50 font-medium shadow-lg"
                >
                Submit to Secure Network
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientIntake;