import { useState, useRef } from 'react'
import {
  Wand2, TrendingUp, BookOpen, MapPin, Mountain, Heart, Code2,
  ChevronRight, Check, Minus, Briefcase, DollarSign, Search,
  FileText, Camera, Sparkles
} from 'lucide-react'

// ─── Types ───────────────────────────────────────────────────────────────

interface VibeConfig {
  id: string
  label: string
  sublabel: string
  Icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>
  tagline: string
  resumeAngle: string
  headshot: boolean
  headshotNote: string
  format: 'polished' | 'ats'
  formatNote: string
  jobBoards: string[]
  keywords: string[]
  salary: string
  salaryNote: string
  pitch: string
}

interface JobCard {
  title: string
  company: string
  type: string
  salary: string
  tags: string[]
  vibeMatch: string
}

// ─── Data ────────────────────────────────────────────────────────────────

const VIBES: VibeConfig[] = [
  {
    id: 'ai-creative',
    label: 'AI Creative',
    sublabel: 'Creative Technologist',
    Icon: Wand2,
    tagline: 'Where creative direction meets generative tooling',
    resumeAngle: 'Lead with AI-native creative portfolio. Emphasize tools (Midjourney, Runway, Sora, Claude) and measurable creative output.',
    headshot: true,
    headshotNote: 'Styled, creative but professional',
    format: 'polished',
    formatNote: 'Polished packet with portfolio link',
    jobBoards: ['LinkedIn', 'AngelList / Wellfound', 'Contra', 'We Work Remotely'],
    keywords: ['AI creative director', 'generative art', 'creative technologist', 'AI content production', 'prompt engineering creative'],
    salary: '$75K – $130K',
    salaryNote: 'Depending on seniority and company size',
    pitch: 'I sit at the intersection of creative direction and AI tooling — I don\'t just use AI, I build workflows around it. My background means I bring strategic vision, not just cool outputs.',
  },
  {
    id: 'ai-content',
    label: 'AI Content',
    sublabel: 'GTM Strategy',
    Icon: TrendingUp,
    tagline: 'Building content engines that drive real pipeline',
    resumeAngle: 'Position as a content strategist who accelerates GTM with AI. Show campaign results and AI-assisted content velocity.',
    headshot: true,
    headshotNote: 'Polished, business casual',
    format: 'ats',
    formatNote: 'Clean ATS resume + optional one-pager',
    jobBoards: ['LinkedIn', 'Demand Curve Job Board', "Lenny's Newsletter Jobs", 'HubSpot Careers'],
    keywords: ['AI content strategy', 'GTM content', 'demand generation', 'AI marketing', 'content operations'],
    salary: '$85K – $140K',
    salaryNote: 'Strong market demand for AI-fluent content strategists',
    pitch: 'I help companies go from "we need more content" to "we have a content engine." AI lets me move 3× faster without losing the strategic layer that actually drives pipeline.',
  },
  {
    id: 'ai-tutorial',
    label: 'AI Tutorial',
    sublabel: 'Product Education',
    Icon: BookOpen,
    tagline: 'Making the intimidating feel genuinely simple',
    resumeAngle: 'Highlight instructional design + AI literacy. Show your ability to translate complex AI tools into beginner-friendly content.',
    headshot: true,
    headshotNote: 'Warm, approachable',
    format: 'ats',
    formatNote: 'ATS-friendly with links to YouTube/courses',
    jobBoards: ['LinkedIn', 'EdSurge Jobs', 'Coursera Partner Listings', 'YouTube Creator Communities'],
    keywords: ['AI educator', 'technical content creator', 'product education', 'instructional designer AI', 'developer relations'],
    salary: '$70K – $110K',
    salaryNote: 'Higher end at enterprise tech companies',
    pitch: 'I make the intimidating feel simple. My tutorials consistently rank for "AI beginners" because I remember what it felt like not to know — and I build content from that place.',
  },
  {
    id: 'local-creative',
    label: 'Local Creative',
    sublabel: 'Social Media',
    Icon: MapPin,
    tagline: 'Community-native storytelling that stops the scroll',
    resumeAngle: 'Showcase local brand storytelling and social media growth. Emphasize community engagement and platform-native content.',
    headshot: true,
    headshotNote: 'Casual, on-brand',
    format: 'ats',
    formatNote: 'Simple ATS resume + Instagram/TikTok portfolio link',
    jobBoards: ['Indeed', 'Handshake', 'Local Facebook Groups', 'Chamber of Commerce Boards'],
    keywords: ['social media coordinator', 'content creator', 'brand storyteller', 'community manager', 'local marketing'],
    salary: '$40K – $70K',
    salaryNote: 'Varies widely by market and company size',
    pitch: 'I know this town and I know what makes local audiences actually stop scrolling. My content feels native because I\'m genuinely part of this community.',
  },
  {
    id: 'outdoor',
    label: 'Outdoor / Recreation',
    sublabel: 'Fitness',
    Icon: Mountain,
    tagline: 'Authentic adventure content — from someone who actually goes',
    resumeAngle: 'Lead with passion + platform presence. Show follower growth, engagement rates, and brand alignment with outdoor lifestyle.',
    headshot: true,
    headshotNote: 'Action shot or outdoors setting',
    format: 'ats',
    formatNote: 'Simple resume + social/media kit',
    jobBoards: ['Indeed', 'Outdoor Retailer Job Board', 'SGB Media', 'LinkedIn'],
    keywords: ['outdoor brand ambassador', 'recreation content creator', 'fitness content', 'brand photographer outdoors', 'adventure marketing'],
    salary: '$38K – $75K',
    salaryNote: 'Higher range with established following or brand experience',
    pitch: 'I create content because I actually live this lifestyle — not because a brand brief told me to. That authenticity shows up in every post, and audiences can feel it.',
  },
  {
    id: 'animal',
    label: 'Animal / Vet',
    sublabel: 'Wellness Content',
    Icon: Heart,
    tagline: 'Technical credibility meets heartfelt storytelling',
    resumeAngle: 'Combine subject matter expertise with content creation. Vet cred + storytelling is a rare combo — lead with both.',
    headshot: true,
    headshotNote: 'With an animal if you have one',
    format: 'ats',
    formatNote: 'Clean ATS resume + writing samples or blog link',
    jobBoards: ['LinkedIn', 'AVMA Career Center', 'VetPartners', 'Indeed'],
    keywords: ['veterinary content writer', 'pet wellness blogger', 'animal care educator', 'vet tech content', 'pet industry marketing'],
    salary: '$45K – $85K',
    salaryNote: 'Premium for those with actual vet/tech credentials',
    pitch: 'I have the technical background to get the science right and the writing skills to make pet owners actually read it. That\'s not easy to find — and it shows in my engagement.',
  },
  {
    id: 'vibe-coder',
    label: 'Vibe Coder',
    sublabel: 'No-Code Builder',
    Icon: Code2,
    tagline: 'Ship real tools without waiting on engineering',
    resumeAngle: 'Show what you\'ve shipped. No-code credibility comes from proof of concept — link to live tools, automations, or products you\'ve built.',
    headshot: false,
    headshotNote: 'Optional — portfolio speaks louder',
    format: 'ats',
    formatNote: 'Simple ATS + Notion portfolio or personal site',
    jobBoards: ['Wellfound', 'Product Hunt Jobs', 'Indie Hackers', 'Remote.co'],
    keywords: ['no-code developer', 'automation specialist', 'Zapier expert', 'Bubble developer', 'AI workflow builder', 'operations automation'],
    salary: '$55K – $100K',
    salaryNote: 'Scales with the complexity of what you\'ve built',
    pitch: 'I build real tools that solve real problems — without waiting for an engineering sprint. If you need someone who can prototype, test, and ship independently, that\'s exactly what I do.',
  },
]

const SAMPLE_JOBS: JobCard[] = [
  {
    title: 'AI Creative Technologist',
    company: 'Series B AI Startup',
    type: 'Remote',
    salary: '$95K – $130K',
    tags: ['Midjourney', 'Creative Direction', 'AI Tools', 'Brand'],
    vibeMatch: 'AI Creative',
  },
  {
    title: 'AI Tutorial Content Creator',
    company: 'EdTech Platform',
    type: 'Remote',
    salary: '$80K – $110K',
    tags: ['YouTube', 'Instructional Design', 'AI Literacy'],
    vibeMatch: 'AI Tutorial',
  },
  {
    title: 'Local Social Media Specialist',
    company: 'Boutique Creative Agency',
    type: 'Hybrid · Local',
    salary: '$50K – $65K',
    tags: ['Instagram', 'Reels', 'Community', 'Local SEO'],
    vibeMatch: 'Local Creative',
  },
  {
    title: 'Outdoor Brand Content Coordinator',
    company: 'Outdoor Retailer',
    type: 'On-site / Hybrid',
    salary: '$55K – $75K',
    tags: ['Photography', 'Adventure', 'Brand Voice', 'UGC'],
    vibeMatch: 'Outdoor / Recreation',
  },
  {
    title: 'Marketing Automation / AI Workflow Specialist',
    company: 'SaaS Company',
    type: 'Remote',
    salary: '$90K – $120K',
    tags: ['Zapier', 'HubSpot', 'AI Ops', 'No-Code'],
    vibeMatch: 'Vibe Coder',
  },
]

// ─── Sub-Components ───────────────────────────────────────────────────────

function StarDot({ top, left, size = 4, delay = 0 }: { top: string; left: string; size?: number; delay?: number }) {
  return (
    <div
      className="anim-pulse absolute rounded-full pointer-events-none"
      style={{
        top, left, width: size, height: size,
        background: 'var(--lavender-mid)',
        opacity: 0.6,
        animationDelay: `${delay}s`,
      }}
    />
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="section-label mb-3" style={{ color: 'var(--lavender-mid)' }}>
      {children}
    </p>
  )
}

function OutputBadge({ yes, label }: { yes: boolean; label: string }) {
  return (
    <div
      className="flex items-center gap-2 py-2 px-3 rounded-xl"
      style={{
        background: yes ? 'rgba(167, 139, 250, 0.1)' : 'rgba(196, 181, 253, 0.05)',
        border: `1px solid ${yes ? 'rgba(167, 139, 250, 0.3)' : 'rgba(167, 139, 250, 0.1)'}`,
      }}
    >
      <div
        className="flex items-center justify-center rounded-full flex-shrink-0"
        style={{
          width: 20, height: 20,
          background: yes ? 'var(--lavender-mid)' : 'var(--surface)',
        }}
      >
        {yes
          ? <Check size={11} strokeWidth={3} style={{ color: 'white' }} />
          : <Minus size={11} strokeWidth={2.5} style={{ color: 'var(--ink-faint)' }} />
        }
      </div>
      <span style={{ fontFamily: 'Syne, sans-serif', fontSize: '0.8rem', fontWeight: 500, color: yes ? 'var(--ink)' : 'var(--ink-muted)' }}>
        {label}
      </span>
    </div>
  )
}

// ─── Hero Section ─────────────────────────────────────────────────────────

function HeroSection({ onCTAClick }: { onCTAClick: () => void }) {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, var(--bg) 0%, var(--bg-tinted) 60%, var(--surface) 100%)',
        padding: 'clamp(80px, 12vw, 140px) clamp(20px, 8vw, 120px)',
      }}
    >
      {/* Dot grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(167, 139, 250, 0.18) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          opacity: 0.7,
        }}
      />

      {/* Radial glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '20%', left: '60%',
          width: 500, height: 500,
          background: 'radial-gradient(circle, rgba(196, 181, 253, 0.25) 0%, transparent 65%)',
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Floating star dots */}
      <StarDot top="18%" left="72%" size={5} delay={0} />
      <StarDot top="35%" left="88%" size={3} delay={1.2} />
      <StarDot top="65%" left="78%" size={4} delay={0.6} />
      <StarDot top="80%" left="55%" size={3} delay={1.8} />
      <StarDot top="12%" left="45%" size={3} delay={0.9} />

      {/* Floating sparkle shapes */}
      <div className="anim-float absolute hide-mobile" style={{ top: '22%', right: '18%' }}>
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <path d="M16 2 L17.5 14.5 L30 16 L17.5 17.5 L16 30 L14.5 17.5 L2 16 L14.5 14.5 Z" fill="none" stroke="var(--lavender-mid)" strokeWidth="1.5" opacity="0.6" />
        </svg>
      </div>
      <div className="anim-float-d absolute hide-mobile" style={{ bottom: '28%', right: '12%' }}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 1 L11 9 L19 10 L11 11 L10 19 L9 11 L1 10 L9 9 Z" fill="var(--lavender-light)" opacity="0.5" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl">
        <div className="anim-fade-up mb-6">
          <SectionLabel>Career Strategy · AI Job Search</SectionLabel>
        </div>

        <h1
          className="anim-fade-up-1"
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontWeight: 400,
            fontSize: 'clamp(3.5rem, 9vw, 8rem)',
            lineHeight: 0.95,
            color: 'var(--ink)',
            letterSpacing: '-0.02em',
            marginBottom: '1.5rem',
          }}
        >
          Chelle
          <br />
          <span style={{ fontStyle: 'italic', color: 'var(--lavender-deep)', fontWeight: 300 }}>
            Job Signal
          </span>
          <br />
          Finder.
        </h1>

        <p
          className="anim-fade-up-2"
          style={{
            fontFamily: 'Outfit, sans-serif',
            fontSize: 'clamp(1rem, 2.2vw, 1.25rem)',
            fontWeight: 300,
            color: 'var(--ink-secondary)',
            maxWidth: 520,
            lineHeight: 1.65,
            marginBottom: '2.5rem',
          }}
        >
          Match the role vibe to the right resume angle, search strategy, and application move.
        </p>

        <div className="anim-fade-up-3 flex flex-wrap items-center gap-4">
          <button className="cta-btn" onClick={onCTAClick}>
            Find My Job Angle
            <ChevronRight size={15} strokeWidth={2.5} />
          </button>

          <div
            className="flex items-center gap-2"
            style={{ fontFamily: 'Syne, sans-serif', fontSize: '0.75rem', fontWeight: 500, color: 'var(--ink-muted)', letterSpacing: '0.03em' }}
          >
            <span>7 role vibes</span>
            <span style={{ opacity: 0.4 }}>·</span>
            <span>5 sample jobs</span>
            <span style={{ opacity: 0.4 }}>·</span>
            <span>1 clear strategy</span>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{ height: 80, background: 'linear-gradient(to bottom, transparent, var(--bg))' }}
      />
    </section>
  )
}

// ─── Role Vibe Selector ───────────────────────────────────────────────────

function RoleSelectorSection({
  selectedId,
  onSelect,
  sectionRef,
}: {
  selectedId: string | null
  onSelect: (id: string) => void
  sectionRef: React.RefObject<HTMLElement | null>
}) {
  return (
    <section
      ref={sectionRef}
      id="role-selector"
      style={{ padding: 'clamp(60px, 8vw, 100px) clamp(20px, 8vw, 120px)' }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-10 anim-fade-up">
          <SectionLabel>Step 01 — Select Your Vibe</SectionLabel>
          <h2
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontWeight: 500,
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              color: 'var(--ink)',
              margin: 0,
            }}
          >
            What kind of role are you going after?
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '16px',
          }}
        >
          {VIBES.map((vibe, i) => {
            const isSelected = selectedId === vibe.id
            return (
              <div
                key={vibe.id}
                className={`vibe-card anim-fade-up`}
                style={{ animationDelay: `${i * 0.06}s`, padding: '24px' }}
                onClick={() => onSelect(vibe.id)}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                onKeyDown={(e) => e.key === 'Enter' && onSelect(vibe.id)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="flex items-center justify-center rounded-xl"
                    style={{
                      width: 44, height: 44,
                      background: isSelected ? 'var(--lavender-mid)' : 'var(--surface)',
                      transition: 'background 0.22s ease',
                    }}
                  >
                    <vibe.Icon
                      size={20}
                      strokeWidth={1.75}
                      style={{ color: isSelected ? 'white' : 'var(--lavender-deep)', transition: 'color 0.22s ease' }}
                    />
                  </div>

                  {isSelected && (
                    <div
                      className="flex items-center justify-center rounded-full"
                      style={{ width: 22, height: 22, background: 'var(--lavender-deep)' }}
                    >
                      <Check size={11} strokeWidth={3} style={{ color: 'white' }} />
                    </div>
                  )}
                </div>

                <p
                  style={{
                    fontFamily: 'Syne, sans-serif',
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    color: isSelected ? 'var(--lavender-dark)' : 'var(--ink)',
                    margin: '0 0 4px',
                    transition: 'color 0.22s ease',
                  }}
                >
                  {vibe.label}
                </p>
                <p
                  style={{
                    fontFamily: 'Syne, sans-serif',
                    fontWeight: 500,
                    fontSize: '0.75rem',
                    color: 'var(--lavender-mid)',
                    margin: '0 0 10px',
                    letterSpacing: '0.02em',
                  }}
                >
                  {vibe.sublabel}
                </p>
                <p
                  style={{
                    fontFamily: 'Outfit, sans-serif',
                    fontWeight: 300,
                    fontSize: '0.83rem',
                    color: 'var(--ink-muted)',
                    lineHeight: 1.5,
                    margin: 0,
                  }}
                >
                  {vibe.tagline}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ─── Output Panel ─────────────────────────────────────────────────────────

function OutputPanel({
  vibe,
  panelRef,
}: {
  vibe: VibeConfig
  panelRef: React.RefObject<HTMLElement | null>
}) {
  return (
    <section
      ref={panelRef}
      id="output-panel"
      className="output-panel"
      style={{ padding: '0 clamp(20px, 8vw, 120px) clamp(60px, 8vw, 100px)' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Panel header */}
        <div
          className="mb-8 flex items-center gap-4 p-6 rounded-2xl"
          style={{
            background: 'linear-gradient(135deg, var(--lavender-dark) 0%, var(--ink) 100%)',
          }}
        >
          <div
            className="flex items-center justify-center rounded-xl flex-shrink-0"
            style={{ width: 52, height: 52, background: 'rgba(255,255,255,0.1)' }}
          >
            <vibe.Icon size={24} strokeWidth={1.5} style={{ color: 'var(--lavender-light)' }} />
          </div>
          <div>
            <p style={{ fontFamily: 'Syne, sans-serif', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.12em', color: 'var(--lavender-light)', margin: '0 0 4px', textTransform: 'uppercase' }}>
              Signal Found
            </p>
            <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1.4rem, 3vw, 1.9rem)', fontWeight: 500, color: 'white', margin: 0, letterSpacing: '-0.01em' }}>
              {vibe.label} · {vibe.sublabel}
            </p>
          </div>
          <div className="ml-auto">
            <Sparkles size={28} style={{ color: 'rgba(196, 181, 253, 0.5)' }} className="anim-pulse" />
          </div>
        </div>

        {/* Main grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '20px',
          }}
        >
          {/* Resume Angle */}
          <div
            className="p-6 rounded-2xl"
            style={{ background: 'var(--white)', border: '1.5px solid var(--card-border)', boxShadow: 'var(--shadow-soft)', gridColumn: 'span 1' }}
          >
            <div className="flex items-center gap-2 mb-4">
              <FileText size={16} strokeWidth={1.75} style={{ color: 'var(--lavender-mid)' }} />
              <SectionLabel>Resume Angle</SectionLabel>
            </div>
            <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.95rem', color: 'var(--ink-secondary)', lineHeight: 1.7, margin: 0 }}>
              {vibe.resumeAngle}
            </p>
          </div>

          {/* Format & Headshot */}
          <div
            className="p-6 rounded-2xl flex flex-col gap-3"
            style={{ background: 'var(--white)', border: '1.5px solid var(--card-border)', boxShadow: 'var(--shadow-soft)' }}
          >
            <div className="flex items-center gap-2 mb-1">
              <Camera size={16} strokeWidth={1.75} style={{ color: 'var(--lavender-mid)' }} />
              <SectionLabel>Presentation</SectionLabel>
            </div>
            <OutputBadge yes={vibe.headshot} label={vibe.headshot ? `Headshot — ${vibe.headshotNote}` : `No headshot needed — ${vibe.headshotNote}`} />
            <OutputBadge yes={vibe.format === 'polished'} label={vibe.formatNote} />
          </div>

          {/* Job Boards */}
          <div
            className="p-6 rounded-2xl"
            style={{ background: 'var(--white)', border: '1.5px solid var(--card-border)', boxShadow: 'var(--shadow-soft)' }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Search size={16} strokeWidth={1.75} style={{ color: 'var(--lavender-mid)' }} />
              <SectionLabel>Best Job Boards</SectionLabel>
            </div>
            <div className="flex flex-col gap-2">
              {vibe.jobBoards.map((board) => (
                <div key={board} className="flex items-center gap-2">
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--lavender-mid)', flexShrink: 0 }} />
                  <span style={{ fontFamily: 'Syne, sans-serif', fontSize: '0.83rem', fontWeight: 500, color: 'var(--ink-secondary)' }}>{board}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Keywords */}
          <div
            className="p-6 rounded-2xl"
            style={{ background: 'var(--bg-tinted)', border: '1.5px solid var(--card-border)', boxShadow: 'var(--shadow-soft)' }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Search size={16} strokeWidth={1.75} style={{ color: 'var(--lavender-mid)' }} />
              <SectionLabel>Search Keywords</SectionLabel>
            </div>
            <div className="flex flex-wrap gap-2">
              {vibe.keywords.map((kw) => (
                <span key={kw} className="kw-chip">{kw}</span>
              ))}
            </div>
          </div>

          {/* Salary */}
          <div
            className="p-6 rounded-2xl"
            style={{ background: 'var(--white)', border: '1.5px solid var(--card-border)', boxShadow: 'var(--shadow-soft)' }}
          >
            <div className="flex items-center gap-2 mb-3">
              <DollarSign size={16} strokeWidth={1.75} style={{ color: 'var(--lavender-mid)' }} />
              <SectionLabel>Salary Expectation</SectionLabel>
            </div>
            <p
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontWeight: 600,
                fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)',
                color: 'var(--lavender-deep)',
                letterSpacing: '-0.02em',
                lineHeight: 1,
                marginBottom: '8px',
              }}
            >
              {vibe.salary}
            </p>
            <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.82rem', color: 'var(--ink-muted)', margin: 0 }}>
              {vibe.salaryNote}
            </p>
          </div>

          {/* Why Me Pitch */}
          <div
            className="p-6 rounded-2xl"
            style={{
              background: 'linear-gradient(135deg, var(--surface) 0%, var(--bg-tinted) 100%)',
              border: '1.5px solid rgba(167, 139, 250, 0.3)',
              boxShadow: 'var(--shadow-soft)',
            }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Briefcase size={16} strokeWidth={1.75} style={{ color: 'var(--lavender-mid)' }} />
              <SectionLabel>"Why Me" Pitch</SectionLabel>
            </div>
            <p
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontStyle: 'italic',
                fontWeight: 400,
                fontSize: 'clamp(1.05rem, 2vw, 1.2rem)',
                color: 'var(--ink-secondary)',
                lineHeight: 1.7,
                margin: 0,
              }}
            >
              "{vibe.pitch}"
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Sample Job Cards ─────────────────────────────────────────────────────

function SampleJobsSection() {
  return (
    <section
      style={{
        padding: 'clamp(60px, 8vw, 100px) 0',
        background: 'linear-gradient(180deg, var(--bg) 0%, var(--ink) 20%, var(--ink) 80%, var(--bg) 100%)',
        overflow: 'hidden',
      }}
    >
      <div style={{ padding: '0 clamp(20px, 8vw, 120px)', marginBottom: 40 }}>
        <div className="max-w-6xl mx-auto">
          <SectionLabel>Step 02 — Sample Roles</SectionLabel>
          <h2
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontWeight: 400,
              fontStyle: 'italic',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              color: 'white',
              margin: 0,
            }}
          >
            What these roles actually look like
          </h2>
        </div>
      </div>

      {/* Horizontal scroll container */}
      <div
        style={{
          display: 'flex',
          gap: '20px',
          padding: '8px clamp(20px, 8vw, 120px) 24px',
          overflowX: 'auto',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {SAMPLE_JOBS.map((job, i) => (
          <div
            key={i}
            className="job-card"
            style={{ width: 280, minWidth: 280, padding: '28px 24px' }}
          >
            <div
              className="flex items-center justify-between mb-5"
              style={{ gap: 8 }}
            >
              <span className="job-tag">{job.vibeMatch}</span>
              <span
                style={{
                  fontFamily: 'Syne, sans-serif',
                  fontSize: '0.68rem',
                  fontWeight: 500,
                  color: 'rgba(255,255,255,0.4)',
                  letterSpacing: '0.04em',
                }}
              >
                {job.type}
              </span>
            </div>

            <h3
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontWeight: 500,
                fontSize: '1.35rem',
                color: 'white',
                letterSpacing: '-0.01em',
                lineHeight: 1.2,
                margin: '0 0 8px',
              }}
            >
              {job.title}
            </h3>
            <p
              style={{
                fontFamily: 'Outfit, sans-serif',
                fontSize: '0.8rem',
                fontWeight: 300,
                color: 'rgba(255,255,255,0.45)',
                margin: '0 0 20px',
              }}
            >
              {job.company}
            </p>

            <p
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontWeight: 600,
                fontSize: '1.6rem',
                color: 'var(--lavender-light)',
                letterSpacing: '-0.02em',
                lineHeight: 1,
                margin: '0 0 20px',
              }}
            >
              {job.salary}
            </p>

            <div className="flex flex-wrap gap-2">
              {job.tags.map((tag) => (
                <span key={tag} className="job-tag">{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── About Section ────────────────────────────────────────────────────────

function AboutSection() {
  return (
    <section
      style={{
        padding: 'clamp(80px, 10vw, 120px) clamp(20px, 8vw, 120px)',
        background: 'var(--bg)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative background */}
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: '-10%', left: '-5%',
          width: 400, height: 400,
          background: 'radial-gradient(circle, rgba(196, 181, 253, 0.15) 0%, transparent 65%)',
        }}
      />

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <div className="mb-8">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" style={{ margin: '0 auto 16px' }}>
            <path d="M18 2 L20 16 L34 18 L20 20 L18 34 L16 20 L2 18 L16 16 Z" fill="none" stroke="var(--lavender-mid)" strokeWidth="1.5" />
          </svg>
          <SectionLabel>About This Project</SectionLabel>
        </div>

        <h2
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontWeight: 400,
            fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
            letterSpacing: '-0.025em',
            lineHeight: 1.1,
            color: 'var(--ink)',
            margin: '0 0 28px',
          }}
        >
          Turning messy career pivots<br />
          <span style={{ fontStyle: 'italic', color: 'var(--lavender-deep)' }}>
            into clear application strategy.
          </span>
        </h2>

        <p
          style={{
            fontFamily: 'Outfit, sans-serif',
            fontWeight: 300,
            fontSize: 'clamp(0.95rem, 2vw, 1.1rem)',
            color: 'var(--ink-secondary)',
            lineHeight: 1.8,
            maxWidth: 620,
            margin: '0 auto 24px',
          }}
        >
          Chelle Job Signal Finder is an AI-assisted job search decision system built for creative professionals navigating career pivots in the AI era. Instead of generic resume advice, it maps your role vibe to the exact resume framing, job boards, keywords, and pitch language that actually match how hiring managers think.
        </p>

        <p
          style={{
            fontFamily: 'Outfit, sans-serif',
            fontWeight: 300,
            fontSize: 'clamp(0.9rem, 1.8vw, 1rem)',
            color: 'var(--ink-muted)',
            lineHeight: 1.8,
            maxWidth: 560,
            margin: '0 auto 40px',
          }}
        >
          Built as a portfolio project demonstrating AI-driven job search strategy — because the biggest barrier for creative career changers isn't talent, it's signal clarity.
        </p>

        <div
          className="inline-flex items-center gap-3 py-3 px-6 rounded-full"
          style={{
            background: 'var(--surface)',
            border: '1px solid rgba(167, 139, 250, 0.25)',
            fontFamily: 'Syne, sans-serif',
            fontSize: '0.78rem',
            fontWeight: 600,
            color: 'var(--lavender-deep)',
            letterSpacing: '0.04em',
          }}
        >
          <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--lavender-mid)' }} className="anim-pulse" />
          Built by Chelle · AI-Assisted Job Strategy
        </div>
      </div>
    </section>
  )
}

// ─── Main App ─────────────────────────────────────────────────────────────

export default function JobSignalFinder() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const roleSectionRef = useRef<HTMLElement | null>(null)
  const outputPanelRef = useRef<HTMLElement | null>(null)

  const handleVibeSelect = (id: string) => {
    const wasSelected = selectedId === id
    setSelectedId(wasSelected ? null : id)

    if (!wasSelected) {
      setTimeout(() => {
        outputPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 80)
    }
  }

  const scrollToSelector = () => {
    roleSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const selectedVibe = VIBES.find((v) => v.id === selectedId) ?? null

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      {/* Grain overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      <HeroSection onCTAClick={scrollToSelector} />
      <RoleSelectorSection selectedId={selectedId} onSelect={handleVibeSelect} sectionRef={roleSectionRef} />

      {selectedVibe && (
        <OutputPanel vibe={selectedVibe} panelRef={outputPanelRef} />
      )}

      <SampleJobsSection />
      <AboutSection />

      {/* Footer */}
      <footer
        style={{
          textAlign: 'center',
          padding: '32px 20px',
          borderTop: '1px solid rgba(167, 139, 250, 0.12)',
          fontFamily: 'Syne, sans-serif',
          fontSize: '0.72rem',
          fontWeight: 500,
          color: 'var(--ink-faint)',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
        }}
      >
        Chelle Job Signal Finder · AI-Assisted Career Strategy · 2024
      </footer>
    </div>
  )
}
