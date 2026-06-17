export interface ATSAnalysisResult {
  overallScore: number;
  scoreCategory: 'Excellent' | 'Strong Resume' | 'Needs Improvement' | 'Requires Optimization';
  breakdown: {
    keywords: { score: number; max: number; status: 'Good' | 'Average' | 'Needs Work'; description: string };
    skills: { score: number; max: number; status: 'Good' | 'Average' | 'Needs Work'; description: string };
    formatting: { score: number; max: number; status: 'Good' | 'Average' | 'Needs Work'; description: string };
    readability: { score: number; max: number; status: 'Good' | 'Average' | 'Needs Work'; description: string };
  };
  skillsAnalysis: {
    techFound: string[];
    softFound: string[];
    missingSuggested: string[];
  };
  experienceImpact: {
    score: number; // 0-100 impact score
    metricsFound: string[];
    rating: 'High Impact' | 'Moderate Impact' | 'Low Impact';
    description: string;
  };
  strengths: string[];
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
  recommendations: Array<{
    id: string;
    text: string;
    priority: 'High' | 'Medium' | 'Low';
    category: 'Keywords' | 'Skills' | 'Formatting' | 'Readability' | 'Impact';
    icon: string;
  }>;
}

const ACTION_VERBS = [
  'developed', 'implemented', 'designed', 'built', 'optimized', 'collaborated', 
  'created', 'led', 'managed', 'analyzed', 'engineered', 'programmed', 
  'formulated', 'executed', 'architected', 'deployed', 'scaled', 'structured',
  'achieved', 'automated', 'streamlined', 'mentored', 'directed'
];

const INDUSTRY_KEYWORDS = [
  'database', 'api', 'cloud', 'frontend', 'backend', 'fullstack', 'deployment', 
  'ci/cd', 'agile', 'scrum', 'testing', 'microservices', 'system design', 
  'algorithms', 'data structures', 'devops', 'machine learning', 'artificial intelligence',
  'aws', 'serverless', 'scalability', 'responsiveness', 'optimization'
];

const TECHNICAL_SKILLS_LIST = [
  { name: 'JavaScript', keywords: ['javascript', 'js'] },
  { name: 'TypeScript', keywords: ['typescript', 'ts'] },
  { name: 'React', keywords: ['react', 'reactjs'] },
  { name: 'Next.js', keywords: ['next.js', 'nextjs'] },
  { name: 'Node.js', keywords: ['node.js', 'nodejs'] },
  { name: 'Express', keywords: ['express', 'expressjs'] },
  { name: 'MongoDB', keywords: ['mongodb', 'mongo'] },
  { name: 'SQL', keywords: ['sql', 'postgres', 'mysql', 'sqlite'] },
  { name: 'Python', keywords: ['python', 'py'] },
  { name: 'Java', keywords: ['java'] },
  { name: 'C++', keywords: ['c\\+\\+'] },
  { name: 'Git', keywords: ['git'] },
  { name: 'GitHub', keywords: ['github'] },
  { name: 'Docker', keywords: ['docker'] },
  { name: 'REST APIs', keywords: ['rest api', 'restapis', 'apis'] },
  { name: 'Tailwind CSS', keywords: ['tailwind', 'tailwindcss'] },
  { name: 'HTML', keywords: ['html', 'html5'] },
  { name: 'CSS', keywords: ['css', 'css3'] }
];

const SOFT_SKILLS_LIST = [
  { name: 'Leadership', keywords: ['leadership', 'lead', 'led team', 'guided'] },
  { name: 'Communication', keywords: ['communication', 'written', 'verbal', 'presented'] },
  { name: 'Problem Solving', keywords: ['problem solving', 'troubleshooting', 'resolved'] },
  { name: 'Teamwork', keywords: ['teamwork', 'cooperated', 'group work'] },
  { name: 'Critical Thinking', keywords: ['critical thinking', 'analytical', 'decision making'] },
  { name: 'Adaptability', keywords: ['adaptability', 'flexible', 'learned quickly'] },
  { name: 'Time Management', keywords: ['time management', 'prioritized', 'deadline', 'schedules'] },
  { name: 'Collaboration', keywords: ['collaboration', 'collaborated', 'cross-functional', 'partnered'] }
];

export function analyzeResume(text: string): ATSAnalysisResult {
  const normalizedText = text.toLowerCase();
  const wordCount = text.split(/\s+/).filter(Boolean).length;

  // ----------------------------------------------------
  // 1. KEYWORD OPTIMIZATION (Max 30 Points)
  // ----------------------------------------------------
  let keywordScore = 0;
  const verbsFound: string[] = [];
  const indKeywordsFound: string[] = [];

  ACTION_VERBS.forEach(verb => {
    // Regex word boundary search
    const regex = new RegExp(`\\b${verb}\\w*\\b`, 'i');
    if (regex.test(normalizedText)) {
      verbsFound.push(verb);
    }
  });

  INDUSTRY_KEYWORDS.forEach(keyword => {
    const regex = new RegExp(`\\b${keyword}\\b`, 'i');
    if (regex.test(normalizedText)) {
      indKeywordsFound.push(keyword);
    }
  });

  // Calculate score: 1.5 points per action verb (max 15), 1.5 points per industry keyword (max 15)
  const verbPoints = Math.min(15, verbsFound.length * 1.5);
  const indPoints = Math.min(15, indKeywordsFound.length * 1.5);
  keywordScore = Math.round(verbPoints + indPoints);

  const keywordStatus = keywordScore >= 24 ? 'Good' : keywordScore >= 15 ? 'Average' : 'Needs Work';
  const keywordDesc = keywordScore >= 24 
    ? 'Excellent use of action verbs and industry keywords.' 
    : keywordScore >= 15 
    ? 'Decent representation. Try adding more specific technical verbs.' 
    : 'Lacks industry-specific terminology and strong action verbs.';

  // ----------------------------------------------------
  // 2. SKILLS DETECTION (Max 30 Points)
  // ----------------------------------------------------
  const techFound: string[] = [];
  const softFound: string[] = [];
  const missingSuggested: string[] = [];

  TECHNICAL_SKILLS_LIST.forEach(skill => {
    const isFound = skill.keywords.some(kw => {
      const regex = new RegExp(`\\b${kw}\\b`, 'i');
      return regex.test(normalizedText);
    });
    if (isFound) {
      techFound.push(skill.name);
    } else {
      missingSuggested.push(skill.name);
    }
  });

  SOFT_SKILLS_LIST.forEach(skill => {
    const isFound = skill.keywords.some(kw => {
      const regex = new RegExp(`\\b${kw}\\b`, 'i');
      return regex.test(normalizedText);
    });
    if (isFound) {
      softFound.push(skill.name);
    }
  });

  // Score distribution:
  // Technical skills: 2 points per skill (max 18 points)
  // Soft skills: 1.5 points per skill (max 12 points)
  const techScore = Math.min(18, techFound.length * 2);
  const softScore = Math.min(12, softFound.length * 1.5);
  const skillsScore = Math.round(techScore + softScore);

  const skillsStatus = skillsScore >= 24 ? 'Good' : skillsScore >= 15 ? 'Average' : 'Needs Work';
  const skillsDesc = skillsScore >= 24 
    ? 'Well-rounded blend of technical tools and soft skills.' 
    : skillsScore >= 15 
    ? 'Satisfactory skills list, but can be expanded.' 
    : 'Few industry skills detected. Ensure your core tools are visible.';

  // Select a subset of missing skills to suggest (up to 4)
  const suggestedMissing = missingSuggested.slice(0, 4);

  // ----------------------------------------------------
  // 3. FORMATTING & STRUCTURE (Max 20 Points)
  // ----------------------------------------------------
  // Checks presence of standard sections
  const sections = [
    { name: 'Education', regex: /\b(education|academic|university|college|degree)\b/i },
    { name: 'Experience', regex: /\b(experience|employment|work history|career|professional experience)\b/i },
    { name: 'Projects', regex: /\b(projects|personal projects|academic projects)\b/i },
    { name: 'Skills', regex: /\b(skills|technical skills|competencies|expertise)\b/i },
    { name: 'Certifications', regex: /\b(certifications|certificates|licenses|courses)\b/i }
  ];

  let formattingScore = 0;
  const sectionsFound: string[] = [];

  sections.forEach(sec => {
    if (sec.regex.test(normalizedText)) {
      formattingScore += 3; // 3 points per section (max 15 points)
      sectionsFound.push(sec.name);
    }
  });

  // Contact info check
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
  const phoneRegex = /(\+?\d{1,4}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/;
  const linkedinRegex = /linkedin\.com/i;
  
  const hasEmail = emailRegex.test(normalizedText);
  const hasPhone = phoneRegex.test(normalizedText);
  const hasLinkedin = linkedinRegex.test(normalizedText);

  if (hasEmail) formattingScore += 2;
  if (hasPhone) formattingScore += 2;
  if (hasLinkedin) formattingScore += 1;

  formattingScore = Math.min(20, formattingScore);

  const formattingStatus = formattingScore >= 17 ? 'Good' : formattingScore >= 12 ? 'Average' : 'Needs Work';
  const formattingDesc = formattingScore >= 17 
    ? 'Excellent resume outline. All critical ATS sections are present.' 
    : formattingScore >= 12 
    ? 'Missing some standard sections or structural components.' 
    : 'Highly fragmented structure. Clear sections help ATS index your data.';

  // ----------------------------------------------------
  // 4. READABILITY & LENGTH (Max 20 Points)
  // ----------------------------------------------------
  let readabilityScore = 0;
  
  // Word count assessment (Ideal: 400-800)
  if (wordCount >= 400 && wordCount <= 800) {
    readabilityScore += 12;
  } else if (wordCount >= 300 && wordCount < 400) {
    readabilityScore += 9;
  } else if (wordCount > 800 && wordCount <= 1000) {
    readabilityScore += 9;
  } else if (wordCount > 1000) {
    readabilityScore += 5;
  } else {
    readabilityScore += 3;
  }

  // Check bullet point density
  // Look for common bullet indicators like •, -, *, etc.
  const bulletCount = (text.match(/[•\-*]/g) || []).length;
  if (bulletCount >= 10) {
    readabilityScore += 8;
  } else if (bulletCount >= 5) {
    readabilityScore += 5;
  } else {
    readabilityScore += 2;
  }

  readabilityScore = Math.min(20, readabilityScore);

  const readabilityStatus = readabilityScore >= 16 ? 'Good' : readabilityScore >= 12 ? 'Average' : 'Needs Work';
  const readabilityDesc = readabilityScore >= 16 
    ? 'Perfect word length and clean presentation format.' 
    : readabilityScore >= 12 
    ? 'Slightly wordy or uses too few bullet points for clean formatting.' 
    : 'Word count is outside the sweet spot or relies too heavily on raw paragraphs.';

  // ----------------------------------------------------
  // 5. EXPERIENCE IMPACT ANALYSIS
  // ----------------------------------------------------
  // Search for metrics, numbers, percentages, currency, multipliers
  const metricRegexes = [
    /\b\d+%\b/,                   // e.g., 50%
    /\b\d+\+\b/,                  // e.g., 100+
    /\$\d+(?:,\d{3})*(?:\.\d+)?/, // e.g., $5,000
    /\b\d+x\b/i,                  // e.g., 10x
    /\b(million|thousand|billion)\b/i
  ];

  const metricsFound: string[] = [];
  const lines = text.split(/\n+/);
  
  lines.forEach(line => {
    metricRegexes.forEach(regex => {
      const match = line.match(regex);
      if (match && metricsFound.length < 5) {
        const trimmed = line.trim();
        // Snip the matching phrase or line fragment to show context
        if (trimmed.length > 15 && trimmed.length < 100 && !metricsFound.includes(trimmed)) {
          metricsFound.push(trimmed);
        }
      }
    });
  });

  // Look for action/impact verbs in experience
  const impactVerbs = ['increased', 'decreased', 'reduced', 'improved', 'optimized', 'saved', 'boosted', 'generated', 'minimized'];
  let impactVerbCount = 0;
  impactVerbs.forEach(verb => {
    const regex = new RegExp(`\\b${verb}\\b`, 'g');
    const matches = normalizedText.match(regex);
    if (matches) impactVerbCount += matches.length;
  });

  const impactScore = Math.min(100, (metricsFound.length * 15) + (impactVerbCount * 10) + 15);
  const rating = impactScore >= 75 ? 'High Impact' : impactScore >= 45 ? 'Moderate Impact' : 'Low Impact';
  const impactDescription = rating === 'High Impact'
    ? 'Superb representation of quantifiable outcomes. Your resume clearly links efforts to results.'
    : rating === 'Moderate Impact'
    ? 'You have some metrics, but many items read like general task lists. Try quantifying more achievements.'
    : 'Your experience is largely described in terms of responsibilities rather than outcomes. Recruiters value metrics.';

  // ----------------------------------------------------
  // 6. RESUME STRENGTHS
  // ----------------------------------------------------
  const strengths: string[] = [];
  if (wordCount >= 400 && wordCount <= 800) {
    strengths.push(`Optimal word count (${wordCount} words) keeps recruiters engaged.`);
  }
  if (techFound.length >= 8) {
    strengths.push('Excellent variety of technical skills relevant to modern engineering roles.');
  }
  if (softFound.length >= 4) {
    strengths.push('Strong balance of soft skills showing communication and teamwork capability.');
  }
  if (hasEmail && hasPhone && hasLinkedin) {
    strengths.push('Complete set of contact options (Email, Phone, and LinkedIn) is readily visible.');
  }
  if (metricsFound.length >= 2) {
    strengths.push('Includes quantified achievements, helping build credibility.');
  }
  if (sectionsFound.includes('Projects') && sectionsFound.includes('Experience')) {
    strengths.push('Clear separation between professional employment and personal projects.');
  }
  
  // Fallback strengths
  if (strengths.length < 3) {
    strengths.push('Standard margins and sections are laid out correctly.');
    strengths.push('Professional language and action verbs are utilized.');
  }

  // ----------------------------------------------------
  // 7. ATS RECRUITER SNAPSHOT
  // ----------------------------------------------------
  // Extract Name (approximate approach - search first non-empty line or capitalize name)
  let detectedName = 'Candidate Name';
  const trimmedLines = lines.map(l => l.trim()).filter(Boolean);
  if (trimmedLines.length > 0) {
    // If the first line doesn't contain a digit, @ symbol, or common header, assume it's the name
    const firstLine = trimmedLines[0];
    const isContactHeader = firstLine.includes('@') || firstLine.includes('|') || /\d/.test(firstLine);
    const isCommonHeader = /education|skills|experience|projects/i.test(firstLine);
    if (!isContactHeader && !isCommonHeader && firstLine.split(/\s+/).length <= 4) {
      detectedName = firstLine;
    }
  }

  // Extract Email & Phone
  let detectedEmail = 'Not Found';
  const emailMatch = text.match(emailRegex);
  if (emailMatch) {
    detectedEmail = emailMatch[0];
  }

  let detectedPhone = 'Not Found';
  const phoneMatch = text.match(phoneRegex);
  if (phoneMatch) {
    detectedPhone = phoneMatch[0];
  }

  // Extract brief snippets for Education and Experience
  let educationDetails = 'None detected';
  let experienceDetails = 'None detected';

  const eduIndex = normalizedText.indexOf('education');
  if (eduIndex !== -1) {
    const endIdx = eduIndex + 300;
    const rawSnippet = text.substring(eduIndex + 9, Math.min(text.length, endIdx)).trim();
    // Keep first few words
    educationDetails = rawSnippet.replace(/\s+/g, ' ').substring(0, 100) + '...';
  }

  const expIndex = normalizedText.indexOf('experience');
  if (expIndex !== -1) {
    const endIdx = expIndex + 300;
    const rawSnippet = text.substring(expIndex + 10, Math.min(text.length, endIdx)).trim();
    experienceDetails = rawSnippet.replace(/\s+/g, ' ').substring(0, 100) + '...';
  } else {
    // try 'work'
    const workIndex = normalizedText.indexOf('work history');
    if (workIndex !== -1) {
      const rawSnippet = text.substring(workIndex + 12, Math.min(text.length, workIndex + 300)).trim();
      experienceDetails = rawSnippet.replace(/\s+/g, ' ').substring(0, 100) + '...';
    }
  }

  // ----------------------------------------------------
  // 8. RECOMMENDATIONS
  // ----------------------------------------------------
  const recommendations: ATSAnalysisResult['recommendations'] = [];

  // Keywords suggestions
  if (keywordScore < 20) {
    recommendations.push({
      id: 'rec-keywords-1',
      text: 'Add stronger action verbs like "Architected," "Optimized," or "Scaled" to begin project descriptions.',
      priority: 'High',
      category: 'Keywords',
      icon: 'sparkles'
    });
  }
  if (indKeywordsFound.length < 5) {
    recommendations.push({
      id: 'rec-keywords-2',
      text: 'Incorporate modern industry jargon like "System Design," "Microservices," or "CI/CD" where applicable.',
      priority: 'Medium',
      category: 'Keywords',
      icon: 'terminal'
    });
  }

  // Skills suggestions
  if (techFound.length < 6) {
    recommendations.push({
      id: 'rec-skills-1',
      text: 'Explicitly group and list your technical stack (e.g. JavaScript, React, Git) in a designated Skills section.',
      priority: 'High',
      category: 'Skills',
      icon: 'code'
    });
  }
  if (suggestedMissing.length > 0) {
    recommendations.push({
      id: 'rec-skills-2',
      text: `Consider adding the following in-demand technical skills if you have experience with them: ${suggestedMissing.join(', ')}.`,
      priority: 'Medium',
      category: 'Skills',
      icon: 'plus-circle'
    });
  }
  if (softFound.length < 3) {
    recommendations.push({
      id: 'rec-skills-3',
      text: 'Integrate collaborative soft skills like "Collaboration" and "Problem Solving" into your bullets to show team fit.',
      priority: 'Low',
      category: 'Skills',
      icon: 'users'
    });
  }

  // Formatting suggestions
  if (!sectionsFound.includes('Certifications')) {
    recommendations.push({
      id: 'rec-format-1',
      text: 'Include a Certifications or Academic Honors section to demonstrate ongoing self-directed learning.',
      priority: 'Low',
      category: 'Formatting',
      icon: 'award'
    });
  }
  if (!hasLinkedin) {
    recommendations.push({
      id: 'rec-format-2',
      text: 'Add your LinkedIn profile URL in the header. ATS parsers verify professional presence.',
      priority: 'High',
      category: 'Formatting',
      icon: 'link'
    });
  }
  if (!sectionsFound.includes('Projects')) {
    recommendations.push({
      id: 'rec-format-3',
      text: 'Add a "Projects" section detailing your independent builds. Crucial for internship seekers.',
      priority: 'High',
      category: 'Formatting',
      icon: 'folder'
    });
  }

  // Readability suggestions
  if (wordCount < 400) {
    recommendations.push({
      id: 'rec-read-1',
      text: 'Your resume is a bit short. Elaborate on project deliverables and technical achievements to hit at least 400 words.',
      priority: 'Medium',
      category: 'Readability',
      icon: 'file-text'
    });
  } else if (wordCount > 800) {
    recommendations.push({
      id: 'rec-read-2',
      text: `Your resume is quite long (${wordCount} words). Condense bullet points to focus strictly on impact, keeping it under 800 words (ideally 1 page).`,
      priority: 'High',
      category: 'Readability',
      icon: 'scissors'
    });
  }
  if (bulletCount < 5) {
    recommendations.push({
      id: 'rec-read-3',
      text: 'Rewrite block paragraphs into concise bullet lists. ATS and human screeners avoid dense walls of text.',
      priority: 'High',
      category: 'Readability',
      icon: 'list'
    });
  }

  // Impact suggestions
  if (metricsFound.length < 2) {
    recommendations.push({
      id: 'rec-impact-1',
      text: 'Quantify your impact! Use percentages, speed improvements, or user metrics (e.g. "Optimized API load time by 30%").',
      priority: 'High',
      category: 'Impact',
      icon: 'trending-up'
    });
  }

  // Fallback if score is super high
  if (recommendations.length === 0) {
    recommendations.push({
      id: 'rec-superb-1',
      text: 'Your resume is in excellent shape. Ensure project links are active and match specific job postings before submitting.',
      priority: 'Low',
      category: 'Formatting',
      icon: 'check-circle'
    });
  }

  // Sort recommendations so High priority comes first, then Medium, then Low
  const priorityOrder = { High: 0, Medium: 1, Low: 2 };
  recommendations.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);

  // Overall score out of 100
  const overallScore = Math.min(100, keywordScore + skillsScore + formattingScore + readabilityScore);
  
  let scoreCategory: ATSAnalysisResult['scoreCategory'] = 'Requires Optimization';
  if (overallScore >= 90) {
    scoreCategory = 'Excellent';
  } else if (overallScore >= 75) {
    scoreCategory = 'Strong Resume';
  } else if (overallScore >= 60) {
    scoreCategory = 'Needs Improvement';
  }

  return {
    overallScore,
    scoreCategory,
    breakdown: {
      keywords: { score: keywordScore, max: 30, status: keywordStatus, description: keywordDesc },
      skills: { score: skillsScore, max: 30, status: skillsStatus, description: skillsDesc },
      formatting: { score: formattingScore, max: 20, status: formattingStatus, description: formattingDesc },
      readability: { score: readabilityScore, max: 20, status: readabilityStatus, description: readabilityDesc }
    },
    skillsAnalysis: {
      techFound,
      softFound,
      missingSuggested: suggestedMissing
    },
    experienceImpact: {
      score: impactScore,
      metricsFound,
      rating,
      description: impactDescription
    },
    strengths,
    snapshot: {
      name: detectedName,
      email: detectedEmail,
      phone: detectedPhone,
      educationDetected: sectionsFound.includes('Education'),
      experienceDetected: sectionsFound.includes('Experience'),
      projectsDetected: sectionsFound.includes('Projects'),
      educationDetails,
      experienceDetails
    },
    recommendations
  };
}
