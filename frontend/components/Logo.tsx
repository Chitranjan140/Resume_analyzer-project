'use client'

import ResumeAILogo from './ResumeAILogo'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  variant?: 'default' | 'white' | 'dark' | 'gradient'
  showText?: boolean
  className?: string
}

export const Logo = (props: LogoProps) => {
  return <ResumeAILogo {...props} />
}

export default Logo