const mongoose = require('mongoose')

const personalInfoSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  location: { type: String },
  website: { type: String },
  linkedIn: { type: String },
  github: { type: String },
  profileSummary: { type: String }
})

const workExperienceSchema = new mongoose.Schema({
  jobTitle: { type: String, required: true },
  company: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date },
  isCurrentlyWorking: { type: Boolean, default: false },
  description: { type: String },
  keyAchievements: [{ type: String }],
  skills: [{ type: String }],
  order: { type: Number, default: 0 }
}, { timestamps: true })

const educationSchema = new mongoose.Schema({
  institution: { type: String, required: true },
  degree: { type: String, required: true },
  fieldOfStudy: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date },
  gpa: { type: String },
  activities: [{ type: String }],
  description: { type: String },
  order: { type: Number, default: 0 }
}, { timestamps: true })

const skillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { 
    type: String,
    enum: ['Programming', 'Frontend', 'Backend', 'Database', 'DevOps', 'AI/ML', 'Mobile', 'Design', 'Tools', 'Other'],
    required: true
  },
  proficiency: { 
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert'],
    default: 'Intermediate'
  },
  yearsOfExperience: { type: Number, min: 0 },
  endorsements: { type: Number, default: 0 },
  order: { type: Number, default: 0 }
}, { timestamps: true })

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  technologies: [{ type: String }],
  link: { type: String },
  startDate: { type: Date },
  endDate: { type: Date },
  highlights: [{ type: String }],
  order: { type: Number, default: 0 }
}, { timestamps: true })

const certificationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  issuer: { type: String, required: true },
  issueDate: { type: Date },
  expiryDate: { type: Date },
  credentialId: { type: String },
  credentialUrl: { type: String },
  order: { type: Number, default: 0 }
}, { timestamps: true })

const languageSchema = new mongoose.Schema({
  language: { type: String, required: true },
  proficiency: { 
    type: String,
    enum: ['Elementary', 'Limited Working', 'Professional Working', 'Full Professional', 'Native/Bilingual'],
    default: 'Professional Working'
  },
  order: { type: Number, default: 0 }
}, { timestamps: true })

const resumeBuilderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  title: {
    type: String,
    required: true,
    default: 'My Resume'
  },
  template: {
    type: String,
    enum: ['modern', 'minimal', 'creative', 'ats-friendly', 'executive', 'academic'],
    default: 'modern'
  },
  templateColors: {
    primary: { type: String, default: '#2563eb' },
    secondary: { type: String, default: '#1e40af' },
    accent: { type: String, default: '#0284c7' }
  },
  templateFont: {
    type: String,
    enum: ['Poppins', 'Inter', 'Roboto', 'Lato', 'Open Sans', 'Playfair Display'],
    default: 'Poppins'
  },
  personalInfo: personalInfoSchema,
  professionalSummary: { type: String },
  workExperience: [workExperienceSchema],
  education: [educationSchema],
  skills: [skillSchema],
  projects: [projectSchema],
  certifications: [certificationSchema],
  languages: [languageSchema],
  
  // Additional sections
  achievements: [{ type: String }],
  volunteer: [{
    organization: String,
    role: String,
    description: String,
    startDate: Date,
    endDate: Date,
    order: Number
  }],
  awards: [{
    title: String,
    issuer: String,
    date: Date,
    description: String,
    order: Number
  }],
  
  // AI Features
  aiGenerated: { type: Boolean, default: false },
  aiSuggestions: [{
    section: String,
    suggestion: String,
    confidence: Number,
    applied: Boolean
  }],
  
  // Resume scoring
  resumeScore: {
    overall: { type: Number, min: 0, max: 100, default: 0 },
    atsScore: { type: Number, min: 0, max: 100, default: 0 },
    readability: { type: Number, min: 0, max: 100, default: 0 },
    completeness: { type: Number, min: 0, max: 100, default: 0 }
  },
  
  // Version & Sharing
  isDraft: { type: Boolean, default: true },
  isPublished: { type: Boolean, default: false },
  shareableLink: { type: String, unique: true, sparse: true },
  versions: [{
    versionNumber: Number,
    createdAt: Date,
    snapshot: mongoose.Schema.Types.Mixed
  }],
  
  // Analytics
  analytics: {
    views: { type: Number, default: 0 },
    downloads: { type: Number, default: 0 },
    lastViewed: Date,
    lastDownloaded: Date
  },
  
  // Metadata
  createdAt: { type: Date, default: Date.now, index: true },
  updatedAt: { type: Date, default: Date.now },
  lastEditedBy: { type: String }, // email or userId
  
  tags: [{ type: String }],
  jobTitleTarget: { type: String },
  notes: { type: String }
})

// Index for faster queries
resumeBuilderSchema.index({ userId: 1, createdAt: -1 })
resumeBuilderSchema.index({ userId: 1, isDraft: 1 })
resumeBuilderSchema.index({ shareableLink: 1 })

// Auto-update updatedAt
resumeBuilderSchema.pre('save', function(next) {
  this.updatedAt = Date.now()
  next()
})

module.exports = mongoose.model('ResumeBuilder', resumeBuilderSchema)
