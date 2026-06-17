"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Bar
} from "recharts";
import { BarChart3 } from "lucide-react";

interface BreakdownItem {
  score: number;
  max: number;
}

interface VisualsProps {
  breakdown: {
    keywords: BreakdownItem;
    skills: BreakdownItem;
    formatting: BreakdownItem;
    readability: BreakdownItem;
  };
}

export default function Visuals({ breakdown }: VisualsProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timeout);
  }, []);

  // Prepare radar data as percentages
  const radarData = [
    { subject: "Keywords", Score: Math.round((breakdown.keywords.score / 30) * 100), fullMark: 100 },
    { subject: "Skills", Score: Math.round((breakdown.skills.score / 30) * 100), fullMark: 100 },
    { subject: "Formatting", Score: Math.round((breakdown.formatting.score / 20) * 100), fullMark: 100 },
    { subject: "Readability", Score: Math.round((breakdown.readability.score / 20) * 100), fullMark: 100 }
  ];

  // Prepare bar data
  const barData = [
    { name: "Keywords", Score: breakdown.keywords.score, Max: 30 },
    { name: "Skills", Score: breakdown.skills.score, Max: 30 },
    { name: "Formatting", Score: breakdown.formatting.score, Max: 20 },
    { name: "Readability", Score: breakdown.readability.score, Max: 20 }
  ];

  if (!mounted) {
    return (
      <div className="w-full h-80 flex items-center justify-center text-sm font-semibold text-deep-charcoal/40 uppercase tracking-widest glass-panel rounded-3xl border border-forest-green/10">
        Loading charts...
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 my-6">
      {/* Radar Chart Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="p-6 glass-panel rounded-3xl border border-forest-green/10 flex flex-col justify-between"
      >
        <div>
          <h4 className="font-serif text-lg font-bold text-deep-charcoal mb-1 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-forest-green" />
            ATS Strength Profile
          </h4>
          <p className="text-xs text-deep-charcoal/60 mb-6">
            Percentage representation across core ATS scoring modules.
          </p>
        </div>

        <div className="w-full h-72 flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
              <PolarGrid stroke="#E3EBE6" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: "#2F3B33", fontSize: 12, fontWeight: 500 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: "#2F3B33", opacity: 0.5, fontSize: 10 }} />
              <Radar
                name="Percentage Achieved"
                dataKey="Score"
                stroke="#5E7A68"
                fill="#A8B59F"
                fillOpacity={0.5}
              />
              <Tooltip
                contentStyle={{
                  background: "rgba(250, 247, 242, 0.95)",
                  border: "1px solid rgba(94, 122, 104, 0.2)",
                  borderRadius: "12px",
                  color: "#2F3B33",
                  fontSize: "12px",
                  fontWeight: "bold"
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Bar Chart Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="p-6 glass-panel rounded-3xl border border-forest-green/10 flex flex-col justify-between"
      >
        <div>
          <h4 className="font-serif text-lg font-bold text-deep-charcoal mb-1 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-forest-green" />
            Category Comparisons
          </h4>
          <p className="text-xs text-deep-charcoal/60 mb-6">
            Comparison of your points earned against the maximum points.
          </p>
        </div>

        <div className="w-full h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E3EBE6" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: "#2F3B33", fontSize: 11, fontWeight: 500 }} />
              <YAxis tick={{ fill: "#2F3B33", fontSize: 10 }} />
              <Tooltip
                contentStyle={{
                  background: "rgba(250, 247, 242, 0.95)",
                  border: "1px solid rgba(94, 122, 104, 0.2)",
                  borderRadius: "12px",
                  color: "#2F3B33",
                  fontSize: "12px"
                }}
              />
              <Legend verticalAlign="top" height={36} iconSize={10} iconType="circle" wrapperStyle={{ fontSize: "11px" }} />
              <Bar dataKey="Score" fill="#5E7A68" radius={[4, 4, 0, 0]} name="Your Score" />
              <Bar dataKey="Max" fill="#D2E3C8" radius={[4, 4, 0, 0]} name="Max Score" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
}
