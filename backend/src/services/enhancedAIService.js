const OpenAI = require('openai');

class EnhancedAIService {
  constructor() {
    this.openai = process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'sk-placeholder-key-for-development'
      ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
      : null;
  }

  /**
   * Analyze resume comprehensively
   * @param {Object} resumeData - Resume data object
   * @returns {Object} Comprehensive analysis
   */
  async analyzeResume(resumeData) {
    if (!this.openai) {
      return this.getMockAnalysis(resumeData);
    }

    try {
      const prompt = this.buildAnalysisPrompt(resumeData);
      
      const response = await this.openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are an expert resume analyst and career coach. Provide detailed, actionable feedback on resumes."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        max_tokens: 2000,
        temperature: 0.7
      });

      const analysis = JSON.parse(response.choices[0].message.content);
      return this.enhanceAnalysis(analysis, resumeData);
    } catch (error) {
      console.error('AI Analysis Error:', error);
      return this.getMockAnalysis(resumeData);
    }
  }

  /**
   * Generate professional summary suggestions
   * @param {Object} resumeData - Resume data
   * @returns {Array} Array of summary suggestions
   */
  async generateSummaryOptions(resumeData) {
    if (!this.openai) {
      return this.getMockSummaries(resumeData);
    }

    try {
      const prompt = `Based on this professional profile, generate 5 different professional summary options:
      
      Experience: ${resumeData.workExperience?.map(exp => `${exp.jobTitle} at ${exp.companyName}`).join(', ') || 'Entry level'}
      Skills: ${resumeData.skills?.map(skill => skill.skillName).join(', ') || 'Various skills'}
      Education: ${resumeData.education?.map(edu => `${edu.degree} from ${edu.schoolName}`).join(', ') || 'Educational background'}
      
      Each summary should be:
      - 2-3 sentences long
      - Highlight key strengths
      - Be tailored to different career focuses
      - Use action words and quantifiable achievements where possible
      
      Return as JSON array with format: [{"summary": "text", "focus": "career focus"}]`;

      const response = await this.openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 1000,
        temperature: 0.8
      });

      return JSON.parse(response.choices[0].message.content);
    } catch (error) {
      console.error('Summary Generation Error:', error);
      return this.getMockSummaries(resumeData);
    }
  }

  /**
   * Optimize resume for ATS
   * @param {Object} resumeData - Resume data
   * @param {string} jobDescription - Target job description
   * @returns {Object} ATS optimization suggestions
   */
  async optimizeForATS(resumeData, jobDescription = '') {
    if (!this.openai) {
      return this.getMockATSOptimization(resumeData);
    }

    try {
      const prompt = `Analyze this resume for ATS optimization:
      
      Resume: ${JSON.stringify(resumeData, null, 2)}
      ${jobDescription ? `Target Job: ${jobDescription}` : ''}
      
      Provide ATS optimization suggestions including:
      1. Keyword recommendations
      2. Format improvements
      3. Section organization
      4. Skills alignment
      5. ATS compatibility score (0-100)
      
      Return as JSON with format:
      {
        "atsScore": number,
        "keywords": ["keyword1", "keyword2"],
        "improvements": ["improvement1", "improvement2"],
        "formatSuggestions": ["suggestion1", "suggestion2"],
        "skillsAlignment": ["skill1", "skill2"]
      }`;

      const response = await this.openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 1500,
        temperature: 0.5
      });

      return JSON.parse(response.choices[0].message.content);
    } catch (error) {
      console.error('ATS Optimization Error:', error);
      return this.getMockATSOptimization(resumeData);
    }
  }

  /**
   * Generate job-specific resume suggestions
   * @param {Object} resumeData - Resume data
   * @param {string} jobTitle - Target job title
   * @param {string} industry - Target industry
   * @returns {Object} Job-specific suggestions
   */
  async generateJobSpecificSuggestions(resumeData, jobTitle, industry) {
    if (!this.openai) {
      return this.getMockJobSuggestions(jobTitle, industry);
    }

    try {
      const prompt = `Customize this resume for a ${jobTitle} position in the ${industry} industry:
      
      Current Resume: ${JSON.stringify(resumeData, null, 2)}
      
      Provide specific suggestions for:
      1. Skills to highlight
      2. Experience to emphasize
      3. Keywords to include
      4. Sections to add/modify
      5. Industry-specific improvements
      
      Return as JSON with detailed recommendations.`;

      const response = await this.openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 1500,
        temperature: 0.6
      });

      return JSON.parse(response.choices[0].message.content);
    } catch (error) {
      console.error('Job-Specific Suggestions Error:', error);
      return this.getMockJobSuggestions(jobTitle, industry);
    }
  }

  /**
   * Build comprehensive analysis prompt
   */
  buildAnalysisPrompt(resumeData) {
    return `Analyze this resume comprehensively and provide detailed feedback:

    ${JSON.stringify(resumeData, null, 2)}

    Please provide analysis in the following JSON format:
    {
      "overallScore": number (0-100),
      "strengths": ["strength1", "strength2"],
      "weaknesses": ["weakness1", "weakness2"],
      "suggestions": ["suggestion1", "suggestion2"],
      "atsScore": number (0-100),
      "readabilityScore": number (0-100),
      "keywordDensity": number (0-100),
      "sectionAnalysis": {
        "personalInfo": {"score": number, "feedback": "text"},
        "summary": {"score": number, "feedback": "text"},
        "experience": {"score": number, "feedback": "text"},
        "education": {"score": number, "feedback": "text"},
        "skills": {"score": number, "feedback": "text"}
      },
      "industryAlignment": "text",
      "careerLevel": "entry|mid|senior|executive",
      "recommendedImprovements": ["improvement1", "improvement2"]
    }`;
  }

  /**
   * Enhance analysis with additional metrics
   */
  enhanceAnalysis(analysis, resumeData) {
    // Add completion percentage
    const completionScore = this.calculateCompletionScore(resumeData);
    
    // Add experience level detection
    const experienceLevel = this.detectExperienceLevel(resumeData);
    
    // Add skill categorization
    const skillCategories = this.categorizeSkills(resumeData.skills || []);

    return {
      ...analysis,
      completionScore,
      experienceLevel,
      skillCategories,
      timestamp: new Date().toISOString(),
      recommendations: {
        immediate: analysis.suggestions?.slice(0, 3) || [],
        longTerm: analysis.suggestions?.slice(3) || [],
        priority: this.prioritizeRecommendations(analysis.suggestions || [])
      }
    };
  }

  /**
   * Calculate resume completion score
   */
  calculateCompletionScore(resumeData) {
    let score = 0;
    const maxScore = 100;
    
    // Personal info (20 points)
    if (resumeData.personalInfo?.fullName) score += 5;
    if (resumeData.personalInfo?.email) score += 5;
    if (resumeData.personalInfo?.phone) score += 5;
    if (resumeData.personalInfo?.location) score += 5;
    
    // Professional summary (15 points)
    if (resumeData.professionalSummary && resumeData.professionalSummary.length > 50) score += 15;
    
    // Work experience (25 points)
    if (resumeData.workExperience?.length > 0) {
      score += Math.min(25, resumeData.workExperience.length * 8);
    }
    
    // Education (15 points)
    if (resumeData.education?.length > 0) score += 15;
    
    // Skills (15 points)
    if (resumeData.skills?.length >= 5) score += 15;
    else if (resumeData.skills?.length > 0) score += resumeData.skills.length * 3;
    
    // Projects (10 points)
    if (resumeData.projects?.length > 0) score += 10;
    
    return Math.min(score, maxScore);
  }

  /**
   * Detect experience level
   */
  detectExperienceLevel(resumeData) {
    const workExperience = resumeData.workExperience || [];
    const totalYears = workExperience.reduce((total, exp) => {
      // Simple year calculation - could be enhanced
      const years = this.calculateYearsFromDuration(exp.startDate, exp.endDate);
      return total + years;
    }, 0);

    if (totalYears === 0) return 'entry';
    if (totalYears <= 2) return 'junior';
    if (totalYears <= 5) return 'mid';
    if (totalYears <= 10) return 'senior';
    return 'executive';
  }

  /**
   * Calculate years from duration
   */
  calculateYearsFromDuration(startDate, endDate) {
    if (!startDate) return 0;
    
    const start = new Date(startDate);
    const end = endDate && endDate !== 'Present' ? new Date(endDate) : new Date();
    
    return Math.max(0, (end.getFullYear() - start.getFullYear()));
  }

  /**
   * Categorize skills
   */
  categorizeSkills(skills) {
    const categories = {
      technical: [],
      soft: [],
      languages: [],
      tools: [],
      frameworks: []
    };

    const technicalKeywords = ['javascript', 'python', 'java', 'react', 'node', 'sql', 'aws', 'docker'];
    const softKeywords = ['leadership', 'communication', 'teamwork', 'problem-solving', 'management'];
    const languageKeywords = ['english', 'spanish', 'french', 'german', 'chinese', 'japanese'];
    const toolKeywords = ['photoshop', 'excel', 'word', 'powerpoint', 'figma', 'sketch'];

    skills.forEach(skill => {
      const skillName = (skill.skillName || skill.name || '').toLowerCase();
      
      if (technicalKeywords.some(keyword => skillName.includes(keyword))) {
        categories.technical.push(skill);
      } else if (softKeywords.some(keyword => skillName.includes(keyword))) {
        categories.soft.push(skill);
      } else if (languageKeywords.some(keyword => skillName.includes(keyword))) {
        categories.languages.push(skill);
      } else if (toolKeywords.some(keyword => skillName.includes(keyword))) {
        categories.tools.push(skill);
      } else {
        categories.frameworks.push(skill);
      }
    });

    return categories;
  }

  /**
   * Prioritize recommendations
   */
  prioritizeRecommendations(suggestions) {
    const priorities = {
      high: [],
      medium: [],
      low: []
    };

    const highPriorityKeywords = ['ats', 'keyword', 'format', 'contact'];
    const mediumPriorityKeywords = ['skill', 'experience', 'summary'];

    suggestions.forEach(suggestion => {
      const suggestionLower = suggestion.toLowerCase();
      
      if (highPriorityKeywords.some(keyword => suggestionLower.includes(keyword))) {
        priorities.high.push(suggestion);
      } else if (mediumPriorityKeywords.some(keyword => suggestionLower.includes(keyword))) {
        priorities.medium.push(suggestion);
      } else {
        priorities.low.push(suggestion);
      }
    });

    return priorities;
  }

  /**
   * Mock analysis for development/fallback
   */
  getMockAnalysis(resumeData) {
    const completionScore = this.calculateCompletionScore(resumeData);
    const experienceLevel = this.detectExperienceLevel(resumeData);
    
    return {
      overallScore: Math.min(85, completionScore + 15),
      atsScore: Math.min(90, completionScore + 10),
      readabilityScore: 88,
      keywordDensity: 75,
      completionScore,
      experienceLevel,
      strengths: [
        "Clear contact information provided",
        "Good use of action verbs in experience section",
        "Relevant skills listed for target industry"
      ],
      weaknesses: [
        "Professional summary could be more compelling",
        "Some experience descriptions lack quantifiable achievements",
        "Missing industry-specific keywords"
      ],
      suggestions: [
        "Add quantifiable achievements to work experience",
        "Include more industry-specific keywords",
        "Enhance professional summary with unique value proposition",
        "Consider adding relevant certifications",
        "Optimize formatting for ATS compatibility"
      ],
      sectionAnalysis: {
        personalInfo: { score: 90, feedback: "Complete contact information provided" },
        summary: { score: 75, feedback: "Good summary but could be more impactful" },
        experience: { score: 80, feedback: "Solid experience but needs more metrics" },
        education: { score: 85, feedback: "Education section is well-structured" },
        skills: { score: 78, feedback: "Good skill variety, consider skill levels" }
      },
      industryAlignment: "Good alignment with target industry standards",
      careerLevel: experienceLevel,
      recommendedImprovements: [
        "Add professional photo for modern templates",
        "Include portfolio links for creative roles",
        "Add language proficiency levels",
        "Consider adding volunteer experience"
      ],
      timestamp: new Date().toISOString()
    };
  }

  /**
   * Mock summary suggestions
   */
  getMockSummaries(resumeData) {
    return [
      {
        summary: "Results-driven professional with proven track record in delivering high-quality solutions and driving business growth through innovative approaches.",
        focus: "Results-oriented"
      },
      {
        summary: "Experienced professional with strong technical skills and leadership abilities, passionate about creating efficient solutions and mentoring team members.",
        focus: "Technical leadership"
      },
      {
        summary: "Dynamic professional with excellent communication skills and collaborative mindset, dedicated to achieving organizational goals through strategic thinking.",
        focus: "Collaborative leadership"
      },
      {
        summary: "Detail-oriented professional with expertise in problem-solving and process optimization, committed to continuous learning and professional development.",
        focus: "Process improvement"
      },
      {
        summary: "Innovative professional with creative problem-solving abilities and strong analytical skills, focused on delivering exceptional results in fast-paced environments.",
        focus: "Innovation-focused"
      }
    ];
  }

  /**
   * Mock ATS optimization
   */
  getMockATSOptimization(resumeData) {
    return {
      atsScore: 85,
      keywords: ["project management", "team leadership", "data analysis", "problem solving", "communication"],
      improvements: [
        "Use standard section headings (Experience, Education, Skills)",
        "Include more industry-specific keywords",
        "Use bullet points for better readability",
        "Add relevant certifications section"
      ],
      formatSuggestions: [
        "Use simple, clean formatting",
        "Avoid graphics and images in ATS version",
        "Use standard fonts like Arial or Calibri",
        "Save as both PDF and Word formats"
      ],
      skillsAlignment: [
        "Add technical skills relevant to target role",
        "Include soft skills mentioned in job descriptions",
        "Specify proficiency levels for key skills",
        "Group skills by category"
      ]
    };
  }

  /**
   * Mock job-specific suggestions
   */
  getMockJobSuggestions(jobTitle, industry) {
    return {
      skillsToHighlight: [
        `${jobTitle}-specific technical skills`,
        "Industry-relevant software proficiency",
        "Leadership and communication skills",
        "Project management capabilities"
      ],
      experienceToEmphasize: [
        "Relevant project outcomes and metrics",
        "Leadership and team management experience",
        "Industry-specific achievements",
        "Problem-solving examples"
      ],
      keywordsToInclude: [
        jobTitle.toLowerCase(),
        industry.toLowerCase(),
        "results-driven",
        "collaborative",
        "innovative"
      ],
      sectionsToModify: [
        "Add industry-specific certifications",
        "Include relevant volunteer work",
        "Highlight continuing education",
        "Add professional associations"
      ],
      industryImprovements: [
        `Tailor language to ${industry} industry standards`,
        "Include industry-specific metrics and KPIs",
        "Reference relevant tools and technologies",
        "Highlight compliance and regulatory knowledge"
      ]
    };
  }
}

module.exports = new EnhancedAIService();