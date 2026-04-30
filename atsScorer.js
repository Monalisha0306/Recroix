const commonSkills = [
  'javascript', 'react', 'node', 'express', 'mongodb', 'python', 'java',
  'html', 'css', 'sql', 'git', 'typescript', 'angular', 'vue', 'aws',
  'docker', 'kubernetes', 'rest', 'api', 'agile', 'scrum', 'figma',
  'communication', 'leadership', 'teamwork', 'management', 'analysis',
  'excel', 'powerpoint', 'research', 'marketing', 'sales', 'design',
  'testing', 'debugging', 'python', 'data', 'machine learning',
  'django', 'flask', 'php', 'ruby', 'swift', 'kotlin', 'c++', 'c#',
];

const extractKeywords = (text) => {
  const lower = text.toLowerCase();
  return commonSkills.filter(skill => lower.includes(skill));
};

const extractCustomKeywords = (text) => {
  const lower = text.toLowerCase();
  const words = lower.match(/\b[a-z]{3,}\b/g) || [];
  const stopWords = ['the','and','for','are','with','this','that','have',
    'from','they','will','been','were','your','our','their','which','when',
    'what','also','into','than','then','them','these','those','about','after',
    'before','would','could','should','shall','more','some','such','only'];
  return [...new Set(words.filter(w => !stopWords.includes(w)))];
};

exports.calculateATS = (resumeText, jobTitle, jobDescription, requirements) => {
  const jobText = `${jobTitle} ${jobDescription} ${requirements.join(' ')}`;

  const jobKeywords    = extractKeywords(jobText);
  const resumeKeywords = extractKeywords(resumeText);
  const jobCustom      = extractCustomKeywords(jobText);
  const resumeCustom   = extractCustomKeywords(resumeText);

  const matchedSkills  = jobKeywords.filter(k => resumeKeywords.includes(k));
  const missingSkills  = jobKeywords.filter(k => !resumeKeywords.includes(k));
  const customMatched  = jobCustom.filter(k => resumeCustom.includes(k));

  const skillScore   = jobKeywords.length > 0
    ? (matchedSkills.length / jobKeywords.length) * 50 : 30;
  const keywordScore = jobCustom.length > 0
    ? Math.min((customMatched.length / jobCustom.length) * 50, 50) : 20;

  const totalScore = Math.min(Math.round(skillScore + keywordScore), 100);

  let recommendation = '';
  let grade = '';
  if (totalScore >= 80) {
    recommendation = 'Excellent match! Strongly recommended for interview.';
    grade = 'A';
  } else if (totalScore >= 60) {
    recommendation = 'Good match. Candidate meets most requirements.';
    grade = 'B';
  } else if (totalScore >= 40) {
    recommendation = 'Partial match. Review manually for potential.';
    grade = 'C';
  } else {
    recommendation = 'Low match. Candidate may not meet key requirements.';
    grade = 'D';
  }

  const suggestions = [];
  if (missingSkills.length > 0)
    suggestions.push(`Resume missing key skills: ${missingSkills.slice(0,5).join(', ')}`);
  if (totalScore < 60)
    suggestions.push('Consider adding more relevant keywords from the job description');
  if (resumeText.length < 200)
    suggestions.push('Resume appears too short — more detail recommended');
  if (!resumeText.toLowerCase().includes('experience'))
    suggestions.push('No experience section detected in resume');
  if (!resumeText.toLowerCase().includes('education'))
    suggestions.push('No education section detected in resume');

  return {
    score: totalScore,
    grade,
    matchedSkills,
    missingSkills: missingSkills.slice(0, 8),
    recommendation,
    suggestions,
    totalJobKeywords: jobKeywords.length,
    matchedCount: matchedSkills.length,
  };
};