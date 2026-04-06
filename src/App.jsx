import { useState, useEffect, useRef } from 'react'

// ─── ICON HELPER ───
function Icon({ name, fill, size = 24, className = '' }) {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      style={{
        fontSize: size,
        fontVariationSettings: fill ? "'FILL' 1, 'wght' 400" : undefined
      }}
    >
      {name}
    </span>
  )
}

// ─── LIVE CLOCK ───
function useClock() {
  const [now, setNow] = useState(new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  return now
}

// ─── COUNTDOWN HOOK ───
function useCountdown(initialSeconds) {
  const [seconds, setSeconds] = useState(initialSeconds)
  useEffect(() => {
    if (seconds <= 0) return
    const id = setInterval(() => setSeconds(s => Math.max(0, s - 1)), 1000)
    return () => clearInterval(id)
  }, [seconds])
  const mm = String(Math.floor(seconds / 60)).padStart(2, '0')
  const ss = String(seconds % 60).padStart(2, '0')
  const pct = (seconds / initialSeconds) * 100
  const urgency = pct < 25 ? 'critical' : pct < 50 ? 'warning' : 'normal'
  return { display: `${mm}:${ss}`, seconds, pct, urgency }
}

// ─── COUNTDOWN DISPLAY ───
function Countdown({ initial, className = '' }) {
  const { display, urgency } = useCountdown(initial)
  const colorClass = urgency === 'critical' ? 'text-error' : urgency === 'warning' ? 'text-primary' : 'text-on-surface-variant'
  return <span className={`text-xs font-black tabular-nums ${colorClass} ${className}`}>{display}</span>
}

// ─── PRIORITY BADGE ───
function PriorityBadge({ level }) {
  const styles = {
    P1: 'bg-error/10 text-error',
    P2: 'bg-orange-500/10 text-orange-600',
    P3: 'bg-emerald-500/10 text-emerald-600',
    P4: 'bg-tertiary/10 text-tertiary'
  }
  return (
    <div className={`${styles[level] || styles.P4} p-2 rounded-lg font-black text-xs`}>
      {level}
    </div>
  )
}

// ─── NAV BAR ───
function NavBar() {
  const [activeTab, setActiveTab] = useState('cockpit')
  const tabs = [
    { id: 'cockpit', label: 'Cockpit' },
    { id: 'intelligence', label: 'Intelligence' },
    { id: 'mission', label: 'Mission' }
  ]
  return (
    <nav className="bg-surface/80 backdrop-blur-xl sticky top-0 z-50 flex justify-between items-center w-full px-6 py-3">
      <div className="flex items-center gap-8">
        <span className="text-2xl font-black text-primary">DabelYou</span>
        <div className="hidden md:flex items-center gap-6">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`text-sm tracking-[0.05em] uppercase font-medium transition-colors duration-300 px-3 py-1 rounded-lg ${
                activeTab === tab.id
                  ? 'text-primary font-bold border-b-2 border-primary'
                  : 'text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="bg-surface-container-high px-3 py-1.5 rounded-full flex items-center gap-2">
          <Icon name="smart_toy" fill size={14} />
          <span className="text-[10px] font-bold uppercase tracking-widest text-primary">AI Systems Active</span>
        </div>
        <Icon name="account_circle" size={24} className="text-on-surface-variant cursor-pointer hover:bg-surface-container-high p-2 rounded-full transition-all" />
      </div>
    </nav>
  )
}

// ─── TIMELINE ITEM ───
function TimelineItem({ time, endTime, title, category, categoryColor, status, link, countdown }) {
  const isActive = status === 'active'
  const isLate = status === 'late'
  const isPast = status === 'past'

  return (
    <div className="mb-8 relative">
      {/* Dot */}
      <div className={`absolute -left-[31px] top-1 rounded-full ${
        isActive ? 'w-5 h-5 -left-[35px] bg-primary flex items-center justify-center ring-4 ring-surface-container-low' :
        isLate ? 'w-3 h-3 bg-error ring-2 ring-error/20 animate-pulse-ring' :
        `w-3 h-3 bg-${categoryColor}`
      }`}>
        {isActive && <Icon name="play_arrow" fill size={10} className="text-white" />}
      </div>

      {/* Time */}
      <p className={`text-[10px] font-bold tabular-nums ${isLate ? 'text-error uppercase' : isActive ? 'text-primary' : 'text-on-surface-variant'}`}>
        {isLate ? `LATE - ${time}` : `${time} - ${endTime}`}
      </p>

      {/* Card */}
      <div className={`p-3 rounded-xl mt-1 ${
        isActive ? 'bg-surface-container-lowest p-4 shadow-[0_8px_20px_rgba(119,90,24,0.12)] border-l-4 border-primary' :
        isLate ? 'bg-error-container/30 border border-error/10' :
        isPast ? 'bg-surface-container-lowest shadow-sm opacity-60' :
        'bg-surface-container-lowest shadow-sm'
      }`}>
        <div className="flex justify-between items-start">
          <h3 className={`text-sm font-bold ${isActive ? 'uppercase tracking-tight font-extrabold' : ''} ${isLate ? 'text-on-error-container' : ''}`}>
            {title}
          </h3>
          {isActive && <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold">LIVE</span>}
        </div>
        {isActive && <p className="text-xs text-on-surface-variant mt-1">In progress: Sprint 4 Review</p>}
        <div className="flex items-center gap-2 mt-1">
          <span className={`w-2 h-2 rounded-full ${isLate ? 'bg-error' : isActive ? 'bg-primary-container' : `bg-${categoryColor}`}`} />
          <span className={`text-[10px] font-medium uppercase ${isLate ? 'text-error' : isActive ? 'font-bold text-primary' : 'text-on-secondary-container'}`}>
            {category}
          </span>
        </div>
        {link && !isPast && (
          <a href={link.url} target="_blank" rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold text-primary bg-primary/5 px-2.5 py-1 rounded-full hover:bg-primary/10 transition-colors">
            <Icon name="open_in_new" size={12} />
            {link.label}
          </a>
        )}
      </div>
    </div>
  )
}

// ─── PLANNING COLUMN ───
function PlanningColumn() {
  const now = useClock()
  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')
  const ampm = now.getHours() >= 12 ? 'PM' : 'AM'
  const h12 = now.getHours() % 12 || 12

  const items = [
    { time: '08:00', endTime: '09:00', title: 'Strategy Sync', category: 'Internal', categoryColor: 'tertiary', status: 'past' },
    { time: '09:30', endTime: '10:00', title: 'Daily Stand-up', category: 'Priority Ops', categoryColor: 'primary-container', status: 'active',
      link: { url: '#', label: 'Join Meet' } },
    { time: '09:00', endTime: '', title: 'Q3 Risk Report', category: 'Critical Delay', categoryColor: 'error', status: 'late',
      link: { url: '#', label: 'Open Doc' } },
    { time: '11:30', endTime: '12:30', title: 'Client Handover', category: 'External', categoryColor: 'orange-500', status: 'upcoming',
      link: { url: '#', label: 'Open Brief' } },
    { time: '14:00', endTime: '15:00', title: 'Supplier Review', category: 'Deep Work', categoryColor: 'tertiary', status: 'upcoming',
      link: { url: '#', label: 'Open Sheet' } },
    { time: '16:00', endTime: '16:30', title: 'EOD Debrief', category: 'Performance', categoryColor: 'primary-container', status: 'upcoming',
      link: { url: '#', label: 'Dashboard' } },
  ]

  return (
    <section className="md:col-span-3 bg-surface-container-low p-4 flex flex-col h-full overflow-y-auto no-scrollbar">
      <header className="mb-6 flex justify-between items-end">
        <div>
          <h2 className="text-xs font-bold tracking-widest uppercase text-on-surface-variant">Planning</h2>
          <p className="text-xl font-black tabular-nums">{String(h12).padStart(2,'0')}:{minutes} <span className="text-sm font-medium text-on-surface-variant">{ampm}</span></p>
        </div>
        <div className="w-8 h-8 rounded-full bg-primary-container/20 flex items-center justify-center">
          <Icon name="calendar_today" size={18} className="text-primary" />
        </div>
      </header>

      {/* Weekly Template Badge */}
      <div className="mb-4 bg-primary/5 border border-primary/10 rounded-xl px-3 py-2 flex items-center gap-2">
        <Icon name="view_week" size={14} className="text-primary" />
        <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Today: Supplier Reviews</span>
        <span className="ml-auto text-[9px] text-on-surface-variant tabular-nums">Template Adherence: 78%</span>
      </div>

      {/* Daily Deliverables Checklist */}
      <div className="mb-4 bg-surface-container-lowest rounded-xl p-3 shadow-sm">
        <h3 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">Daily Deliverables</h3>
        {[
          { title: 'Supplier status update', done: true },
          { title: 'RCCA review feedback', done: false, countdown: 5400 },
          { title: 'Invoice validation', done: false, countdown: 7200 },
        ].map((d, i) => (
          <div key={i} className="flex items-center gap-2 py-1.5">
            <div className={`w-4 h-4 rounded flex items-center justify-center ${d.done ? 'bg-emerald-500' : 'border-2 border-outline-variant'}`}>
              {d.done && <Icon name="check" size={12} className="text-white" />}
            </div>
            <span className={`text-xs flex-1 ${d.done ? 'line-through text-on-surface-variant' : 'font-medium'}`}>{d.title}</span>
            {d.countdown && !d.done && <Countdown initial={d.countdown} />}
          </div>
        ))}
      </div>

      {/* Weekly Milestone Bar */}
      <div className="mb-6 px-1">
        <div className="flex justify-between items-end mb-1">
          <span className="text-[9px] font-bold uppercase text-on-surface-variant">Weekly Milestone</span>
          <span className="text-[10px] font-black tabular-nums">3/5</span>
        </div>
        <div className="h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
          <div className="h-full bg-primary rounded-full" style={{ width: '60%' }} />
        </div>
        <p className="text-[9px] text-on-surface-variant mt-1">Supplier onboarding package due Friday</p>
      </div>

      {/* Timeline */}
      <div className="relative pl-6 border-l-2 border-surface-container-highest">
        {items.map((item, i) => <TimelineItem key={i} {...item} />)}
      </div>
    </section>
  )
}

// ─── DIRECTIVE CARD ───
function DirectiveCard({ priority, title, subtitle, subtitleIcon, countdown, link }) {
  return (
    <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm group hover:bg-surface-container-high transition-all cursor-pointer">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <PriorityBadge level={priority} />
          <div>
            <h4 className="text-sm font-bold">{title}</h4>
            <div className="flex items-center gap-2 mt-1">
              <Icon name={subtitleIcon} size={14} className="text-on-secondary-container" />
              <span className="text-[10px] font-medium text-on-secondary-container uppercase">{subtitle}</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <Icon name="bolt" fill size={20} className="text-primary-container opacity-40 group-hover:opacity-100" />
          <Countdown initial={countdown} />
        </div>
      </div>
      {link && (
        <a href={link.url} target="_blank" rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1 text-[10px] font-bold text-primary bg-primary/5 px-2.5 py-1 rounded-full hover:bg-primary/10 transition-colors">
          <Icon name="open_in_new" size={12} />
          {link.label}
        </a>
      )}
    </div>
  )
}

// ─── EMAIL ITEM ───
function EmailItem({ sender, subject, time, urgency, link }) {
  const dotColor = urgency === 'critical' ? 'bg-error' : urgency === 'high' ? 'bg-orange-500' : 'bg-secondary'
  return (
    <div className={`bg-surface-container-lowest p-3 rounded-lg flex items-center gap-4 ${urgency === 'low' ? 'opacity-70' : ''}`}>
      <div className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
      <div className="flex-1 min-w-0">
        <p className="text-xs font-bold">{sender}</p>
        <p className="text-[11px] text-on-surface-variant truncate">{subject}</p>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-[9px] font-bold text-on-surface-variant tabular-nums">{time}</span>
        <a href={link || '#'} className="p-1.5 hover:bg-surface-container-high rounded-full transition-colors">
          <Icon name="reply" size={16} className="text-primary" />
        </a>
      </div>
    </div>
  )
}

// ─── DIRECTIVES & EMAILS COLUMN ───
function DirectivesColumn() {
  const directives = [
    { priority: 'P1', title: 'Resolve batch #228 shortage', subtitle: 'Compliance.pdf', subtitleIcon: 'description', countdown: 2880,
      link: { url: '#', label: 'Open in Drive' } },
    { priority: 'P2', title: 'Confirm Somadiag invoice', subtitle: 'Flight Systems', subtitleIcon: 'history_edu', countdown: 8280,
      link: { url: '#', label: 'Open Gmail Thread' } },
    { priority: 'P2', title: 'Update polyvalence matrix', subtitle: 'System Health', subtitleIcon: 'settings', countdown: 11880,
      link: { url: '#', label: 'Open AppSheet Form' } },
    { priority: 'P3', title: 'Call logistics', subtitle: 'Logistics Hub', subtitleIcon: 'phone_in_talk', countdown: 15480,
      link: { url: '#', label: 'Call +212 6XX XXX XXX' } },
  ]

  const emails = [
    { sender: 'Sarah Jenkins', subject: 'Immediate action required: Budget overrun on Phase 2...', time: '09:12', urgency: 'critical', link: '#' },
    { sender: 'Operations Hub', subject: 'Weekly status update: Green across board...', time: '08:45', urgency: 'high', link: '#' },
    { sender: 'Auto-Gen Reports', subject: 'Daily digest for Tuesday, Oct 24', time: '07:00', urgency: 'low', link: '#' },
  ]

  return (
    <section className="md:col-span-5 bg-surface border-x-0 flex flex-col h-full">
      <div className="flex-1 p-4 overflow-y-auto no-scrollbar">
        <header className="mb-4 flex items-center justify-between">
          <h2 className="text-xs font-bold tracking-widest uppercase text-on-surface-variant">AI Directives</h2>
          <span className="text-[10px] text-primary font-bold tabular-nums">{directives.length} ACTIVE</span>
        </header>
        <div className="space-y-3">
          {directives.map((d, i) => <DirectiveCard key={i} {...d} />)}
        </div>
      </div>
      <div className="h-[40%] bg-surface-container-high p-4 border-t border-surface-container-highest overflow-y-auto no-scrollbar">
        <header className="mb-4 flex items-center justify-between">
          <h2 className="text-xs font-bold tracking-widest uppercase text-on-surface-variant">Urgent Emails</h2>
          <Icon name="filter_list" size={16} className="text-on-surface-variant" />
        </header>
        <div className="space-y-2">
          {emails.map((e, i) => <EmailItem key={i} {...e} />)}
        </div>
      </div>
    </section>
  )
}

// ─── CONFIRMATION GATE ───
function ConfirmationGate() {
  const [status, setStatus] = useState('pending') // pending | authorized | deferred

  return (
    <div className="mb-6">
      <header className="mb-4">
        <h2 className="text-xs font-bold tracking-widest uppercase text-on-surface-variant">Confirmation Gate</h2>
      </header>
      <div className="bg-primary/5 border border-primary/10 p-5 rounded-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-2">
          <Icon name="security" fill size={36} className="text-primary opacity-20" />
        </div>
        {status === 'pending' ? (
          <>
            <h3 className="text-sm font-bold text-primary">Release Phase 2 Assets?</h3>
            <p className="text-xs text-on-surface-variant mt-2 mb-3 leading-relaxed">
              AI suggests release based on current sprint velocity. This action is irreversible for 24 hours.
            </p>
            <a href="#" className="text-[10px] font-bold text-primary bg-primary/5 px-2.5 py-1 rounded-full hover:bg-primary/10 transition-colors inline-flex items-center gap-1 mb-3">
              <Icon name="description" size={12} />
              View Impact Report
            </a>
            <div className="flex gap-3">
              <button onClick={() => setStatus('authorized')}
                className="flex-1 py-2 rounded-full bg-primary text-white text-[10px] font-bold uppercase tracking-widest hover:brightness-110 transition-all">
                Authorize
              </button>
              <button onClick={() => setStatus('deferred')}
                className="flex-1 py-2 rounded-full border border-outline/20 text-on-surface-variant text-[10px] font-bold uppercase tracking-widest hover:bg-surface-container-high transition-all">
                Defer
              </button>
            </div>
          </>
        ) : (
          <div className="text-center py-2">
            <Icon name={status === 'authorized' ? 'check_circle' : 'schedule'} fill size={28}
              className={status === 'authorized' ? 'text-emerald-600' : 'text-orange-500'} />
            <p className="text-sm font-bold mt-2">{status === 'authorized' ? 'Authorized' : 'Deferred'}</p>
            <p className="text-[10px] text-on-surface-variant mt-1">
              {status === 'authorized' ? 'Logged to Action Register' : 'Rescheduled for review tomorrow'}
            </p>
            <button onClick={() => setStatus('pending')} className="mt-3 text-[10px] text-primary font-bold">
              Reset Demo
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── AI SUPERVISOR CHAT ───
function AISupervisorChat() {
  const [messages, setMessages] = useState([
    { role: 'ai', text: "Commander, I've detected a possible bottleneck in the Client Handover at 11:30. Should I prepare a contingency brief?" },
    { role: 'user', text: 'Yes, focus on the tech implementation timeline.' },
    { role: 'ai', text: "Briefing generated. It's waiting in your 'Intelligence' tab for final review." },
  ])
  const [input, setInput] = useState('')
  const scrollRef = useRef(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages])

  const sendMessage = () => {
    if (!input.trim()) return
    setMessages(prev => [...prev, { role: 'user', text: input }])
    setInput('')
    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: 'ai',
        text: "Acknowledged. I've updated the action register and adjusted today's timeline accordingly."
      }])
    }, 1200)
  }

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <header className="mb-4">
        <h2 className="text-xs font-bold tracking-widest uppercase text-on-surface-variant">AI Supervisor</h2>
      </header>
      <div className="flex-1 bg-surface-container-lowest rounded-2xl p-4 flex flex-col overflow-hidden shadow-sm">
        <div ref={scrollRef} className="flex-1 overflow-y-auto no-scrollbar space-y-4 mb-4">
          {messages.map((msg, i) => (
            msg.role === 'ai' ? (
              <div key={i} className="flex gap-3">
                <div className="w-6 h-6 rounded-lg bg-primary-container flex items-center justify-center shrink-0">
                  <Icon name="psychology" fill size={14} className="text-white" />
                </div>
                <div className="bg-surface-container-high p-3 rounded-2xl rounded-tl-none">
                  <p className="text-xs leading-relaxed text-on-surface">{msg.text}</p>
                </div>
              </div>
            ) : (
              <div key={i} className="flex gap-3 justify-end">
                <div className="bg-primary/10 p-3 rounded-2xl rounded-tr-none max-w-[80%]">
                  <p className="text-xs leading-relaxed text-primary font-medium">{msg.text}</p>
                </div>
              </div>
            )
          ))}
        </div>
        <div className="relative">
          <input
            className="w-full bg-surface-container-high border-none rounded-full py-3 px-5 text-xs focus:ring-1 focus:ring-primary-container transition-all pr-12 outline-none"
            placeholder="Consult AI Supervisor..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
          />
          <button onClick={sendMessage} className="absolute right-2 top-1.5 p-1.5 bg-primary rounded-full text-white hover:brightness-110 transition-all">
            <Icon name="arrow_upward" size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── GATE & SUPERVISOR COLUMN ───
function GateColumn() {
  return (
    <section className="md:col-span-4 bg-surface-container-low p-4 flex flex-col h-full">
      <ConfirmationGate />
      <AISupervisorChat />
    </section>
  )
}

// ─── FOOTER BAR ───
function FooterBar() {
  const stats = [
    { label: 'TASKS', value: 78, color: 'bg-primary' },
    { label: 'RULE', value: 92, color: 'bg-emerald-500' },
    { label: 'TIME', value: 64, color: 'bg-orange-500' },
  ]

  return (
    <footer className="bg-surface-container-low border-t border-surface-container-highest px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-6">
      {/* Feedback Stream */}
      <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto no-scrollbar">
        <span className="text-[10px] font-black uppercase tracking-widest text-primary whitespace-nowrap">Feedback Stream</span>
        <div className="flex gap-2">
          {[
            { icon: 'check_circle', text: 'STREAK: 12 DAYS COMPLIANT', color: 'emerald' },
            { icon: 'trending_up', text: 'FOCUS DEPTH: +15% VS LW', color: 'primary' },
            { icon: 'tips_and_updates', text: 'EOD FORECAST: OPTIMAL', color: 'tertiary' },
          ].map((pill, i) => (
            <div key={i} className={`${
              pill.color === 'emerald' ? 'bg-emerald-500/10 text-emerald-700 border-emerald-500/20' :
              pill.color === 'primary' ? 'bg-primary-container/10 text-primary border-primary-container/20' :
              'bg-tertiary/10 text-tertiary border-tertiary/20'
            } px-3 py-1 rounded-full text-[9px] font-bold flex items-center gap-2 border whitespace-nowrap`}>
              <Icon name={pill.icon} size={14} />
              {pill.text}
            </div>
          ))}
        </div>
      </div>

      {/* Performance Stats */}
      <div className="flex items-center gap-8 w-full md:w-auto justify-between md:justify-end">
        <div className="flex gap-8">
          {stats.map((s, i) => (
            <div key={i} className="w-24">
              <div className="flex justify-between items-end mb-1">
                <span className="text-[9px] font-bold uppercase text-on-surface-variant">{s.label}</span>
                <span className="text-[10px] font-black tabular-nums">{s.value}%</span>
              </div>
              <div className="h-1 bg-surface-container-highest rounded-full overflow-hidden">
                <div className={`h-full ${s.color} rounded-full transition-all duration-1000`} style={{ width: `${s.value}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-3 border-l border-surface-container-highest pl-8 hidden lg:flex">
          <div className="text-right">
            <p className="text-[9px] font-bold text-on-surface-variant uppercase">EOD AI Score</p>
            <p className="text-lg font-black text-primary tabular-nums">8.4<span className="text-[10px] text-on-surface-variant ml-1">/10</span></p>
          </div>
          <div className="w-10 h-10 rounded-full border-4 border-primary/20 border-t-primary flex items-center justify-center">
            <span className="text-[10px] font-black">A-</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

// ─── MOBILE NAV ───
function MobileNav() {
  const [active, setActive] = useState('overview')
  const tabs = [
    { id: 'overview', icon: 'dashboard', label: 'Overview' },
    { id: 'tasks', icon: 'list_alt', label: 'Tasks' },
    { id: 'ai', icon: 'forum', label: 'AI Advisor' },
    { id: 'perf', icon: 'query_stats', label: 'Performance' },
  ]
  return (
    <div className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-6 pb-8 pt-4 bg-surface/90 backdrop-blur-2xl z-50 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.04)]">
      {tabs.map(tab => (
        <button key={tab.id} onClick={() => setActive(tab.id)}
          className={`flex flex-col items-center justify-center ${active === tab.id ? 'text-primary bg-primary-container/10 rounded-full px-4 py-1' : 'text-on-surface-variant opacity-60'}`}>
          <Icon name={tab.icon} fill={active === tab.id} size={24} />
          <span className="text-[10px] font-bold tracking-tighter uppercase">{tab.label}</span>
        </button>
      ))}
    </div>
  )
}

// ─── MAIN APP ───
export default function App() {
  return (
    <div className="bg-surface text-on-surface overflow-hidden h-screen flex flex-col">
      <NavBar />
      <main className="flex-1 overflow-hidden grid grid-cols-1 md:grid-cols-12 gap-0">
        <PlanningColumn />
        <DirectivesColumn />
        <GateColumn />
      </main>
      <FooterBar />
      <MobileNav />
    </div>
  )
}
