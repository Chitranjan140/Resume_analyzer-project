'use client'

import React from 'react'

interface ResumeData {
  personalInfo?: {
    fullName?: string
    email?: string
    phone?: string
    location?: string
    website?: string
    linkedIn?: string
    profileImage?: string
  }
  professionalSummary?: string
  workExperience?: Array<{
    jobTitle?: string
    companyName?: string
    company?: string
    location?: string
    startDate?: string
    endDate?: string
    description?: string
    isCurrentlyWorking?: boolean
  }>
  education?: Array<{
    institution?: string
    schoolName?: string
    degree?: string
    fieldOfStudy?: string
    field?: string
    graduationDate?: string
    startDate?: string
    endDate?: string
    gpa?: string
  }>
  skills?: Array<{
    name?: string
    skillName?: string
    category?: string
    proficiency?: string
    proficiencyLevel?: string
  }>
  projects?: Array<{
    title?: string
    projectName?: string
    link?: string
    projectLink?: string
    description?: string
  }>
  certifications?: Array<{
    name?: string
    certificationName?: string
    issuer?: string
    issuingOrganization?: string
    issueDate?: string
  }>
  languages?: Array<{
    language?: string
    languageName?: string
    proficiency?: string
    proficiencyLevel?: string
  }>
  achievements?: Array<string | { achievementTitle?: string }>
}

interface ExecutiveTemplateProps {
  resume: ResumeData
  isDraft?: boolean
}

export default function ExecutiveTemplate({ resume, isDraft = false }: ExecutiveTemplateProps) {
  const {
    personalInfo = {},
    professionalSummary = '',
    workExperience = [],
    education = [],
    skills = [],
    certifications = [],
  } = resume

  return (
    <div className="bg-white text-gray-900 min-h-screen">
      {/* Navy Blue Header Bar */}
      <div className="bg-slate-900 text-white px-16 py-8">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">{personalInfo.fullName || 'Your Name'}</h1>
          <div className="flex gap-6 text-sm">
            {personalInfo.email && <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
            {personalInfo.location && <span>{personalInfo.location}</span>}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-16 py-10 space-y-10">
        {/* Executive Summary */}
        {professionalSummary && (
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 pb-2 border-b-2 border-amber-500">
              EXECUTIVE SUMMARY
            </h2>
            <p className="text-gray-700 leading-relaxed text-sm">{professionalSummary}</p>
          </section>
        )}

        {/* Professional Experience */}
        {workExperience && workExperience.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900 pb-2 border-b-2 border-amber-500">
              PROFESSIONAL EXPERIENCE
            </h2>
            <div className="space-y-6">
              {workExperience.map((job, index) => {
                const jobTitle = job.jobTitle || ''
                const companyName = job.companyName || job.company || ''
                const endDate = job.endDate || (job.isCurrentlyWorking ? 'Present' : '')

                return (
                  <div key={index}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="text-lg font-bold text-slate-900">{jobTitle}</h3>
                      <span className="text-sm text-gray-600">
                        {job.startDate} – {endDate}
                      </span>
                    </div>
                    <p className="text-amber-700 font-semibold text-sm mb-1">{companyName}</p>
                    {job.location && <p className="text-sm text-gray-600 mb-2">{job.location}</p>}
                    {job.description && (
                      <p className="text-gray-700 text-sm leading-relaxed">{job.description}</p>
                    )}
                  </div>
                )
              })}
            </div>
          </section>
        )}

        {/* Education & Credentials */}
        <div className="grid grid-cols-2 gap-8">
          {education && education.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900 pb-2 border-b-2 border-amber-500">
                EDUCATION
              </h2>
              <div className="space-y-4">
                {education.map((edu, index) => {
                  const institution = edu.institution || edu.schoolName || ''
                  const degree = edu.degree || ''
                  const fieldOfStudy = edu.fieldOfStudy || edu.field || ''
                  const graduationDate = edu.graduationDate || edu.endDate || edu.year || ''

                  return (
                    <div key={index}>
                      <h3 className="font-bold text-slate-900 text-sm">
                        {degree} {fieldOfStudy ? `in ${fieldOfStudy}` : ''}
                      </h3>
                      <p className="text-amber-700 text-sm">{institution}</p>
                      <p className="text-gray-600 text-xs">{graduationDate}</p>
                    </div>
                  )
                })}
              </div>
            </section>
          )}

          {/* Core Competencies */}
          {skills && skills.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900 pb-2 border-b-2 border-amber-500">
                CORE COMPETENCIES
              </h2>
              <div className="space-y-2">
                {skills.map((skill, index) => {
                  const skillName = skill.name || skill.skillName || ''
                  return (
                    <p key={index} className="text-gray-700 text-sm">
                      • {skillName}
                    </p>
                  )
                })}
              </div>
            </section>
          )}
        </div>

        {/* Certifications */}
        {certifications && certifications.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 pb-2 border-b-2 border-amber-500">
              PROFESSIONAL CERTIFICATIONS
            </h2>
            <div className="space-y-2">
              {certifications.map((cert, index) => {
                const certName = cert.name || cert.certificationName || ''
                const issuer = cert.issuer || cert.issuingOrganization || ''

                return (
                  <p key={index} className="text-gray-700 text-sm">
                    <span className="font-medium">{certName}</span>
                    {issuer && <span> – {issuer}</span>}
                  </p>
                )
              })}
            </div>
          </section>
        )}

        {/* Draft Status */}
        {isDraft && (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mt-8">
            <p className="text-sm text-yellow-800">
              <span className="font-bold">Draft Mode:</span> This resume is in draft status. Publish to share with
              recruiters.
            </p>
          </div>
        )}
      </div>

      {/* Print Styles */}
      <style>{`
        @media print {
          body {
            margin: 0;
            padding: 0;
            background: white;
          }
        }
        @page {
          size: A4;
          margin: 0;
        }
      `}</style>
    </div>
  )
}
