"use client";

import React from "react";
import { Terminal, Check, X, Mail, Phone, GraduationCap, Briefcase, FolderGit } from "lucide-react";

interface ATSSnapshotProps {
  snapshot: {
    name: string;
    email: string;
    phone: string;
    educationDetected: boolean;
    experienceDetected: boolean;
    projectsDetected: boolean;
    educationDetails: string;
    experienceDetails: string;
  };
}

export default function ATSSnapshot({ snapshot }: ATSSnapshotProps) {
  return (
    <div className="p-6 glass-panel rounded-3xl border border-forest-green/10 h-full">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-serif text-lg font-bold text-deep-charcoal flex items-center gap-2">
          <Terminal className="w-5 h-5 text-forest-green" />
          ATS Indexing Snapshot
        </h4>
        <span className="text-xs font-semibold px-2 py-1 rounded bg-deep-charcoal text-warm-ivory uppercase font-mono tracking-wider">
          PARSER_V1.0
        </span>
      </div>

      <p className="text-xs text-deep-charcoal/60 mb-6">
        This is exactly what the ATS parser reads and populates in the recruiter dashboard.
      </p>

      {/* Recruiter Details Grid */}
      <div className="space-y-4">
        {/* Name, Email, Phone */}
        <div className="bg-soft-beige/45 rounded-2xl p-4 border border-forest-green/5 space-y-2">
          <div className="text-xs font-bold text-deep-charcoal/40 uppercase tracking-widest">
            Candidate Metadata
          </div>
          
          <div className="font-serif text-lg font-bold text-deep-charcoal truncate">
            {snapshot.name}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs pt-1.5 border-t border-forest-green/5">
            <div className="flex items-center gap-1.5 text-deep-charcoal/70">
              <Mail className="w-3.5 h-3.5 text-forest-green/70 shrink-0" />
              <span className="truncate">{snapshot.email}</span>
            </div>
            <div className="flex items-center gap-1.5 text-deep-charcoal/70">
              <Phone className="w-3.5 h-3.5 text-forest-green/70 shrink-0" />
              <span>{snapshot.phone}</span>
            </div>
          </div>
        </div>

        {/* Index Sections */}
        <div className="space-y-3">
          <div className="text-xs font-bold text-deep-charcoal/40 uppercase tracking-widest px-1">
            Section Extraction Check
          </div>

          <div className="space-y-2">
            {/* Education */}
            <div className="flex items-start justify-between p-3 rounded-xl bg-white/40 border border-forest-green/5">
              <div className="flex items-start gap-3">
                <div className="p-1.5 bg-forest-green/5 text-forest-green rounded-lg mt-0.5 shrink-0">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-sm font-semibold text-deep-charcoal block">Education Section</span>
                  <span className="text-xs text-deep-charcoal/60 line-clamp-1 max-w-[220px] sm:max-w-xs">
                    {snapshot.educationDetails}
                  </span>
                </div>
              </div>
              {snapshot.educationDetected ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-forest-green bg-soft-mint px-2 py-0.5 rounded-full">
                  <Check className="w-3 h-3" /> FOUND
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-700 bg-red-50 px-2 py-0.5 rounded-full">
                  <X className="w-3 h-3" /> MISSING
                </span>
              )}
            </div>

            {/* Experience */}
            <div className="flex items-start justify-between p-3 rounded-xl bg-white/40 border border-forest-green/5">
              <div className="flex items-start gap-3">
                <div className="p-1.5 bg-forest-green/5 text-forest-green rounded-lg mt-0.5 shrink-0">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-sm font-semibold text-deep-charcoal block">Experience Section</span>
                  <span className="text-xs text-deep-charcoal/60 line-clamp-1 max-w-[220px] sm:max-w-xs">
                    {snapshot.experienceDetails}
                  </span>
                </div>
              </div>
              {snapshot.experienceDetected ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-forest-green bg-soft-mint px-2 py-0.5 rounded-full">
                  <Check className="w-3 h-3" /> FOUND
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-700 bg-red-50 px-2 py-0.5 rounded-full">
                  <X className="w-3 h-3" /> MISSING
                </span>
              )}
            </div>

            {/* Projects */}
            <div className="flex items-start justify-between p-3 rounded-xl bg-white/40 border border-forest-green/5">
              <div className="flex items-start gap-3">
                <div className="p-1.5 bg-forest-green/5 text-forest-green rounded-lg mt-0.5 shrink-0">
                  <FolderGit className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-sm font-semibold text-deep-charcoal block">Projects Section</span>
                  <span className="text-xs text-deep-charcoal/50">Details regarding self-built software platforms.</span>
                </div>
              </div>
              {snapshot.projectsDetected ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-forest-green bg-soft-mint px-2 py-0.5 rounded-full">
                  <Check className="w-3 h-3" /> FOUND
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-700 bg-red-50 px-2 py-0.5 rounded-full">
                  <X className="w-3 h-3" /> MISSING
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
