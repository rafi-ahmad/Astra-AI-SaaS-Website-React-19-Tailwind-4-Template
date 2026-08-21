import { useEffect, useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AnimatePresence, motion } from 'motion/react';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  Check,
  ChevronDown,
  Circle,
  Code2,
  Command,
  Database,
  GitBranch,
  Globe2,
  Layers3,
  LockKeyhole,
  Menu,
  Moon,
  Network,
  Play,
  Radio,
  Send,
  ShieldCheck,
  Sparkles,
  Sun,
  Terminal,
  Workflow,
  X,
  Zap,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, useLocation, Router as WouterRouter } from 'wouter';

const queryClient = new QueryClient();
const waitlistSchema = z.object({
  email: z.string().email('Enter a valid work email.'),
});
type WaitlistValues = z.infer<typeof waitlistSchema>;

const navItems = [
  { label: 'Platform', href: '#platform' },
  { label: 'Why Astra', href: '#why-astra' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Resources', href: '#resources' },
];

const faqs = [
  {
    question: 'What is Astra built for?',
    answer:
      'Astra is the infrastructure layer for teams building with AI. It brings models, workflows, evaluations, and observability into one place so product and engineering teams can move from prototype to dependable production system.',
  },
  {
    question: 'Can Astra work with our existing model stack?',
    answer:
      'Yes. Bring the models you already use, whether they are hosted, open source, or proprietary. Astra gives your team one consistent interface for routing, testing, monitoring, and governing them.',
  },
  {
    question: 'How does Astra help with reliability?',
    answer:
      'Every run is traceable. You can inspect latency, cost, retrieval quality, and output patterns across environments, then turn what you learn into an evaluation that runs continuously.',
  },
  {
    question: 'Is there a free plan for small teams?',
    answer:
      'The Builder plan is free to start and includes the core runtime, 10,000 monthly runs, and shared observability. Upgrade when your product and team need more control.',
  },
];

function AstraMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5" data-testid="brand-astra">
      <span className={`${compact ? 'h-7 w-7' : 'h-8 w-8'} relative grid place-items-center rounded-[9px] bg-[hsl(var(--foreground))] text-[hsl(var(--background))]`}>
        <svg viewBox="0 0 24 24" className={compact ? 'h-4 w-4' : 'h-[18px] w-[18px]'} fill="none" aria-hidden="true">
          <path d="M12 3.5 18.3 20h-3.2l-1.2-3.35H9.95L8.8 20H5.7L12 3.5Zm0 5.25-1.2 4.95h2.4L12 8.75Z" fill="currentColor" />
        </svg>
      </span>
      <span className="font-display text-[17px] font-bold tracking-[-0.06em]">astra</span>
    </span>
  );
}

function Button({
  children,
  onClick,
  variant = 'dark',
  className = '',
  testId,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'dark' | 'light' | 'outline' | 'accent';
  className?: string;
  testId: string;
}) {
  const styles = {
    dark: 'bg-[hsl(var(--foreground))] text-[hsl(var(--background))] hover:opacity-90',
    light: 'bg-[hsl(var(--background))] text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))]',
    outline: 'border border-[hsl(var(--foreground)/.18)] text-[hsl(var(--foreground))] hover:bg-[hsl(var(--foreground)/.06)]',
    accent: 'bg-[hsl(var(--accent))] text-[hsl(var(--foreground))] hover:brightness-95',
  };
  return (
    <button
      type="button"
      onClick={onClick}
      data-testid={testId}
      className={`group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-[13px] font-bold tracking-[-0.01em] transition duration-300 ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

function SystemDiagram() {
  return (
    <div className="relative min-h-[420px] overflow-hidden rounded-[28px] border border-[hsl(var(--foreground)/.15)] bg-[#19252a] p-5 text-[#f4f1e8] shadow-[0_28px_80px_rgba(18,32,39,.22)] sm:p-8">
      <div className="absolute inset-0 opacity-30 astra-grid" />
      <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#92d8d1]/10 blur-3xl" />
      <div className="relative flex items-center justify-between font-mono text-[10px] uppercase tracking-[.16em] text-[#a6babe]">
        <span>astra / runtime map</span>
        <span className="flex items-center gap-2 text-[#92d8d1]"><span className="h-1.5 w-1.5 rounded-full bg-[#f4a15f]" /> live system</span>
      </div>
      <div className="relative mx-auto mt-10 grid max-w-[560px] grid-cols-[1fr_72px_1fr] items-center gap-3 sm:mt-14 sm:grid-cols-[1fr_100px_1fr] sm:gap-5">
        <div className="space-y-3">
          {[
            { icon: Terminal, label: 'Product signals', value: '12,489 events' },
            { icon: Database, label: 'Knowledge layer', value: '3 connected sources' },
            { icon: Workflow, label: 'Automations', value: '08 active flows' },
          ].map((item) => (
            <div key={item.label} className="rounded-xl border border-[#f4f1e8]/10 bg-[#223339]/80 p-3 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-[11px] font-semibold text-[#e6ece8]"><item.icon className="h-3.5 w-3.5 text-[#92d8d1]" />{item.label}</div>
              <div className="mt-2 font-mono text-[10px] text-[#91a5a8]">{item.value}</div>
            </div>
          ))}
        </div>
        <div className="relative flex h-full items-center justify-center">
          <div className="absolute h-[76%] w-px bg-gradient-to-b from-transparent via-[#f4a15f] to-transparent" />
          <div className="relative z-10 grid h-16 w-16 place-items-center rounded-2xl border border-[#92d8d1]/50 bg-[#92d8d1] text-[#19252a] shadow-[0_0_0_8px_rgba(146,216,209,.08)]">
            <AstraMark compact />
          </div>
        </div>
        <div className="space-y-3">
          {[
            { label: 'Model router', value: 'claude-3.5-sonnet' },
            { label: 'Evaluation score', value: '94.8 / 100' },
            { label: 'Response latency', value: '420 ms p95' },
          ].map((item, index) => (
            <div key={item.label} className={`rounded-xl border p-3 ${index === 1 ? 'border-[#f4a15f]/60 bg-[#f4a15f]/10' : 'border-[#f4f1e8]/10 bg-[#223339]/80'}`}>
              <div className="font-mono text-[9px] uppercase tracking-[.1em] text-[#91a5a8]">{item.label}</div>
              <div className={`mt-2 text-[11px] font-semibold ${index === 1 ? 'text-[#f4c397]' : 'text-[#e6ece8]'}`}>{item.value}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="relative mx-auto mt-10 flex max-w-[560px] items-center gap-2 rounded-lg border border-[#f4f1e8]/10 bg-[#121d21]/70 px-3 py-2.5 font-mono text-[10px] text-[#91a5a8]">
        <span className="text-[#92d8d1]">›</span><span className="text-[#d6dfda]">astra.observe</span><span className="truncate">trace --last 24h --env production</span><span className="ml-auto h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-[#f4a15f]" />
      </div>
    </div>
  );
}

function LogoCloud() {
  return (
    <div className="border-y border-[hsl(var(--foreground)/.1)] py-7">
      <p className="mb-6 text-center font-mono text-[9px] uppercase tracking-[.22em] text-[hsl(var(--muted-foreground))]">The infrastructure layer for teams who ship</p>
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-10 gap-y-5 text-[hsl(var(--foreground)/.54)] sm:gap-x-16">
        {['Linear', 'vercel', 'arc', 'attio', 'ramp', 'mercury'].map((name) => (
          <span key={name} className="font-display text-lg font-bold tracking-[-.07em]">{name}</span>
        ))}
      </div>
    </div>
  );
}

function AppShell() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [menuOpen, setMenuOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('yearly');
  const [openFaq, setOpenFaq] = useState(0);
  const form = useForm<WaitlistValues>({
    resolver: zodResolver(waitlistSchema),
    defaultValues: { email: '' },
  });

  useEffect(() => {
    const stored = window.localStorage.getItem('astra-theme') as 'light' | 'dark' | null;
    const preferred = stored ?? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setTheme(preferred);
    document.documentElement.classList.toggle('dark', preferred === 'dark');
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    window.localStorage.setItem('astra-theme', next);
    document.documentElement.classList.toggle('dark', next === 'dark');
  };

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 3200);
  };

  const openDemo = () => setDialogOpen(true);
  const onSubmit = (values: WaitlistValues) => {
    setDialogOpen(false);
    form.reset();
    showToast(`We'll be in touch at ${values.email}.`);
  };

  return (
    <div className="astra-noise min-h-[100dvh] bg-[hsl(var(--background))] text-[hsl(var(--foreground))] transition-colors duration-500">
      <header className="fixed inset-x-0 top-0 z-20 border-b border-[hsl(var(--foreground)/.1)] bg-[hsl(var(--background)/.86)] backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-10">
          <a href="#top" data-testid="link-brand-home"><AstraMark /></a>
          <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
            {navItems.map((item) => <a key={item.href} href={item.href} data-testid={`link-nav-${item.label.toLowerCase().replace(' ', '-')}`} className="text-[12px] font-semibold text-[hsl(var(--muted-foreground))] transition hover:text-[hsl(var(--foreground))]">{item.label}</a>)}
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            <button type="button" onClick={toggleTheme} aria-label="Toggle color theme" data-testid="button-theme-toggle" className="grid h-9 w-9 place-items-center rounded-full text-[hsl(var(--muted-foreground))] transition hover:bg-[hsl(var(--foreground)/.07)] hover:text-[hsl(var(--foreground))]">
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
            <button type="button" onClick={openDemo} data-testid="button-nav-demo" className="rounded-full border border-[hsl(var(--foreground)/.16)] px-4 py-2 text-[12px] font-bold transition hover:bg-[hsl(var(--foreground)/.06)]">Book a demo</button>
            <Button onClick={openDemo} testId="button-nav-start" className="min-h-9 px-4">Start building <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></Button>
          </div>
          <div className="flex items-center gap-2 md:hidden">
            <button type="button" onClick={toggleTheme} aria-label="Toggle color theme" data-testid="button-mobile-theme" className="grid h-9 w-9 place-items-center rounded-full text-[hsl(var(--muted-foreground))]">{theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}</button>
            <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation menu" data-testid="button-mobile-menu" className="grid h-9 w-9 place-items-center rounded-full border border-[hsl(var(--foreground)/.15)]">{menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}</button>
          </div>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-t border-[hsl(var(--foreground)/.1)] md:hidden">
              <nav className="flex flex-col gap-1 px-5 py-4" aria-label="Mobile navigation">
                {navItems.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} data-testid={`link-mobile-${item.label.toLowerCase().replace(' ', '-')}`} className="rounded-xl px-3 py-3 text-sm font-semibold hover:bg-[hsl(var(--foreground)/.06)]">{item.label}</a>)}
                <Button onClick={openDemo} testId="button-mobile-demo" className="mt-2">Start building <ArrowRight className="h-4 w-4" /></Button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="top">
        <section className="relative overflow-hidden px-5 pb-20 pt-36 sm:px-8 sm:pt-44 lg:px-10 lg:pb-28">
          <div className="absolute inset-0 -z-10 astra-grid opacity-60" />
          <div className="absolute left-1/2 top-20 -z-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[hsl(var(--secondary)/.24)] blur-[100px]" />
          <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[.96fr_1.04fr] lg:items-center lg:gap-16">
            <div className="reveal">
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[hsl(var(--foreground)/.13)] bg-[hsl(var(--background)/.72)] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[.15em] text-[hsl(var(--muted-foreground))]">
                <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[hsl(var(--accent))] opacity-70" /><span className="relative inline-flex h-2 w-2 rounded-full bg-[hsl(var(--accent))]" /></span>
                Astra is now in public beta
              </div>
              <h1 className="max-w-[650px] font-display text-[clamp(3.3rem,7vw,6.8rem)] font-semibold leading-[.91] tracking-[-.085em]">Build the <span className="text-[hsl(var(--muted-foreground))]">intelligent</span> layer.</h1>
              <p className="mt-8 max-w-[510px] text-[16px] leading-7 text-[hsl(var(--muted-foreground))] sm:text-[18px]">Astra is the calm center of your AI stack. Turn an idea into a product, connect every signal, and make every model measurably better.</p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Button onClick={openDemo} variant="accent" testId="button-hero-demo">Start building <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></Button>
                <Button onClick={() => document.querySelector('#platform')?.scrollIntoView()} variant="outline" testId="button-hero-explore">Explore the platform <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></Button>
              </div>
              <div className="mt-11 flex items-center gap-3 text-[11px] text-[hsl(var(--muted-foreground))]">
                <div className="flex -space-x-2">
                  {['MR', 'SK', 'JL'].map((initials, i) => <span key={initials} className={`grid h-7 w-7 place-items-center rounded-full border-2 border-[hsl(var(--background))] text-[9px] font-bold ${i === 0 ? 'bg-[#f4a15f]' : i === 1 ? 'bg-[#92d8d1]' : 'bg-[#b9a6dc]'}`}>{initials}</span>)}
                </div>
                <span>Trusted by 2,400+ builders shipping with AI</span>
              </div>
            </div>
            <motion.div initial={{ opacity: 0, scale: .96, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: .8, delay: .2, ease: [.22, 1, .36, 1] }} className="relative lg:pt-5">
              <div className="absolute -right-4 -top-2 z-10 hidden rounded-xl border border-[hsl(var(--foreground)/.14)] bg-[hsl(var(--background)/.9)] p-3 shadow-xl backdrop-blur-md sm:block">
                <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[.13em] text-[hsl(var(--muted-foreground))]"><Activity className="h-3.5 w-3.5 text-[hsl(var(--accent))]" /> system health</div>
                <div className="mt-1 font-display text-2xl font-bold tracking-[-.06em]">99.97%</div>
              </div>
              <SystemDiagram />
            </motion.div>
          </div>
        </section>

        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10"><LogoCloud /></div>

        <section id="platform" className="mx-auto max-w-[1280px] scroll-mt-20 px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} className="grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[.2em] text-[hsl(var(--accent-foreground))]">01 / the platform</span>
              <h2 className="mt-5 max-w-[420px] font-display text-4xl font-semibold leading-[.98] tracking-[-.07em] sm:text-5xl">One system for every intelligent product.</h2>
              <p className="mt-6 max-w-[380px] text-sm leading-6 text-[hsl(var(--muted-foreground))]">The best AI products aren't assembled from disconnected tools. Astra brings the full loop into focus — from first prompt to production signal.</p>
              <button type="button" onClick={openDemo} data-testid="button-platform-tour" className="mt-8 inline-flex items-center gap-2 text-[13px] font-bold underline decoration-[hsl(var(--accent))] decoration-2 underline-offset-4">Take the product tour <ArrowUpRight className="h-4 w-4" /></button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { icon: Sparkles, number: '01', title: 'Compose', text: 'Move from blank canvas to working AI workflow with a visual runtime that stays close to code.' },
                { icon: Network, number: '02', title: 'Connect', text: 'Bring models, data, tools, and people together without building the glue between them.' },
                { icon: BarChart3, number: '03', title: 'Understand', text: 'See what your system is doing in the moments that matter — cost, quality, latency, and intent.' },
                { icon: ShieldCheck, number: '04', title: 'Trust', text: 'Turn good behavior into a standard with evaluations, guardrails, and clear ownership.' },
              ].map((item, index) => (
                <motion.div key={item.number} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: index * .08 }} className={`group rounded-2xl border border-[hsl(var(--foreground)/.12)] p-6 transition duration-300 hover:-translate-y-1 hover:border-[hsl(var(--foreground)/.28)] ${index === 0 ? 'bg-[hsl(var(--secondary)/.42)]' : index === 3 ? 'bg-[hsl(var(--accent)/.14)]' : 'bg-[hsl(var(--foreground)/.025)]'}`}>
                  <div className="flex items-start justify-between"><item.icon className="h-5 w-5 text-[hsl(var(--foreground))]" /><span className="font-mono text-[10px] text-[hsl(var(--muted-foreground))]">{item.number}</span></div>
                  <h3 className="mt-12 font-display text-2xl font-semibold tracking-[-.06em]">{item.title}</h3>
                  <p className="mt-3 text-[13px] leading-5 text-[hsl(var(--muted-foreground))]">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        <section id="why-astra" className="scroll-mt-20 bg-[hsl(var(--foreground))] px-5 py-24 text-[hsl(var(--background))] sm:px-8 sm:py-32 lg:px-10">
          <div className="mx-auto max-w-[1280px]">
            <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
              <div><span className="font-mono text-[10px] uppercase tracking-[.2em] text-[#92d8d1]">02 / why astra</span><h2 className="mt-5 max-w-[650px] font-display text-4xl font-semibold leading-[.97] tracking-[-.07em] sm:text-6xl">Serious infrastructure.<br /><span className="text-[#92d8d1]">Quietly powerful.</span></h2></div>
              <p className="max-w-[300px] text-sm leading-6 text-[#aab7b5]">You don't need another AI demo. You need a system your team can reason about at 2am.</p>
            </div>
            <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-[#f4f1e8]/15 bg-[#f4f1e8]/15 md:grid-cols-3">
              {[
                { icon: Zap, title: 'Speed with a memory', text: 'Prototype in hours, then keep the context. Astra makes the path from experiment to production feel like one continuous motion.', metric: '3.6×', caption: 'faster iteration cycles' },
                { icon: LockKeyhole, title: 'Control by default', text: 'Know which model answered, what it saw, and why it made a choice. Governance is built into the fabric, not taped on later.', metric: '100%', caption: 'traceable production runs' },
                { icon: GitBranch, title: 'One shared language', text: 'Give product, engineering, and operations a common view of the system — with the depth each team actually needs.', metric: '24/7', caption: 'system visibility' },
              ].map((item) => (
                <div key={item.title} className="bg-[#1d2a2f] p-7 sm:p-8">
                  <item.icon className="h-5 w-5 text-[#f4a15f]" />
                  <h3 className="mt-12 font-display text-2xl font-semibold tracking-[-.06em]">{item.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-[#aab7b5]">{item.text}</p>
                  <div className="mt-12 border-t border-[#f4f1e8]/15 pt-4"><div className="font-display text-3xl font-semibold tracking-[-.06em] text-[#92d8d1]">{item.metric}</div><div className="mt-1 font-mono text-[9px] uppercase tracking-[.14em] text-[#829694]">{item.caption}</div></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-24">
            <div className="order-2 lg:order-1">
              <div className="relative overflow-hidden rounded-[24px] border border-[hsl(var(--foreground)/.12)] bg-[hsl(var(--muted)/.55)] p-5 sm:p-7">
                <div className="mb-5 flex items-center justify-between"><span className="font-mono text-[9px] uppercase tracking-[.16em] text-[hsl(var(--muted-foreground))]">evaluation / support-agent-v4</span><span className="flex items-center gap-1.5 font-mono text-[9px] text-[#319a82]"><Circle className="h-2 w-2 fill-current" /> running</span></div>
                <div className="grid gap-2.5">
                  {[
                    { label: 'Helpfulness', value: 96, color: 'bg-[#92d8d1]' },
                    { label: 'Groundedness', value: 91, color: 'bg-[#f4a15f]' },
                    { label: 'Tone match', value: 88, color: 'bg-[#b9a6dc]' },
                    { label: 'Latency budget', value: 83, color: 'bg-[#92d8d1]' },
                  ].map((row) => <div key={row.label} className="rounded-xl border border-[hsl(var(--foreground)/.08)] bg-[hsl(var(--background)/.58)] p-3"><div className="mb-2 flex justify-between text-[11px] font-semibold"><span>{row.label}</span><span className="font-mono text-[10px] text-[hsl(var(--muted-foreground))]">{row.value}.0</span></div><div className="h-1.5 rounded-full bg-[hsl(var(--foreground)/.08)]"><div className={`h-1.5 rounded-full ${row.color}`} style={{ width: `${row.value}%` }} /></div></div>)}
                </div>
                <div className="mt-5 rounded-xl border border-[hsl(var(--foreground)/.09)] bg-[hsl(var(--foreground)/.04)] p-3 font-mono text-[10px] leading-5 text-[hsl(var(--muted-foreground))]"><span className="text-[#319a82]">PASS</span> · 1,000 examples evaluated · 2m 14s<br /><span className="text-[hsl(var(--foreground))]">No regressions detected since last deploy.</span></div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <span className="font-mono text-[10px] uppercase tracking-[.2em] text-[hsl(var(--accent-foreground))]">03 / make it legible</span>
              <h2 className="mt-5 font-display text-4xl font-semibold leading-[.98] tracking-[-.07em] sm:text-5xl">The answer is only as good as your view of the system.</h2>
              <p className="mt-6 max-w-[460px] text-sm leading-6 text-[hsl(var(--muted-foreground))]">Astra turns invisible behavior into a surface your whole team can work from. Inspect a single response or the story of your entire product.</p>
              <div className="mt-8 space-y-4">
                {['Trace every decision, from input to output.', 'Evaluate quality against the things your users care about.', 'Ship improvements with confidence, not vibes.'].map((text, i) => <div key={text} className="flex items-center gap-3 text-[13px] font-semibold"><span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${i === 1 ? 'bg-[hsl(var(--accent))]' : 'bg-[hsl(var(--secondary))]'}`}><Check className="h-3.5 w-3.5" /></span>{text}</div>)}
              </div>
            </div>
          </div>
        </section>

        <section id="resources" className="scroll-mt-20 border-y border-[hsl(var(--foreground)/.1)] bg-[hsl(var(--muted)/.3)] px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
          <div className="mx-auto max-w-[1280px]">
            <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end"><div><span className="font-mono text-[10px] uppercase tracking-[.2em] text-[hsl(var(--accent-foreground))]">04 / built for motion</span><h2 className="mt-5 font-display text-4xl font-semibold leading-[.97] tracking-[-.07em] sm:text-5xl">A stack that moves<br />at the speed of thought.</h2></div><div className="flex items-end justify-between gap-6"><p className="max-w-[370px] text-sm leading-6 text-[hsl(var(--muted-foreground))]">Start with a model. End with an intelligent product. Astra keeps the in-between from becoming your whole job.</p><button type="button" onClick={openDemo} data-testid="button-resources-demo" className="hidden shrink-0 items-center gap-2 text-[13px] font-bold sm:flex">Read the field guide <ArrowUpRight className="h-4 w-4" /></button></div></div>
            <div className="mt-14 grid gap-3 md:grid-cols-3">
              {[
                { label: '01 / connect', title: 'Bring your world in.', icon: Globe2, body: 'Tools, documents, events, APIs — give your intelligence the context to do useful work.' },
                { label: '02 / compose', title: 'Make the loop visible.', icon: Layers3, body: 'Create workflows that are clear enough to explain and flexible enough to evolve.' },
                { label: '03 / ship', title: 'Let it earn trust.', icon: Radio, body: 'Watch live behavior, learn from real usage, and make the next release better.' },
              ].map((item) => <div key={item.label} className="group relative overflow-hidden rounded-2xl border border-[hsl(var(--foreground)/.12)] bg-[hsl(var(--background)/.75)] p-6 transition hover:-translate-y-1 hover:border-[hsl(var(--foreground)/.28)] sm:p-7"><div className="flex items-start justify-between"><span className="font-mono text-[9px] uppercase tracking-[.15em] text-[hsl(var(--muted-foreground))]">{item.label}</span><item.icon className="h-5 w-5 text-[hsl(var(--accent-foreground))]" /></div><h3 className="mt-20 font-display text-2xl font-semibold tracking-[-.06em]">{item.title}</h3><p className="mt-3 text-[13px] leading-5 text-[hsl(var(--muted-foreground))]">{item.body}</p><ArrowUpRight className="absolute bottom-7 right-7 h-4 w-4 opacity-0 transition group-hover:opacity-100" /></div>)}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
          <div className="rounded-[28px] bg-[hsl(var(--secondary))] px-6 py-12 sm:px-12 sm:py-16">
            <div className="grid gap-10 lg:grid-cols-[1fr_.8fr] lg:items-center"><div><div className="mb-6 grid h-11 w-11 place-items-center rounded-2xl bg-[hsl(var(--foreground))] text-[hsl(var(--secondary))]"><Command className="h-5 w-5" /></div><h2 className="max-w-[640px] font-display text-4xl font-semibold leading-[.96] tracking-[-.07em] sm:text-6xl">Your next product is already in there.</h2><p className="mt-6 max-w-[500px] text-sm leading-6 text-[hsl(var(--foreground)/.66)]">Astra gives the sharpest teams a place to make their ideas real — without losing the thread along the way.</p></div><div className="flex flex-col items-start gap-4 lg:items-end"><Button onClick={openDemo} variant="dark" testId="button-bottom-demo">Start building with Astra <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></Button><span className="font-mono text-[9px] uppercase tracking-[.14em] text-[hsl(var(--foreground)/.5)]">No credit card · free builder plan</span></div></div>
          </div>
        </section>

        <section id="pricing" className="scroll-mt-20 mx-auto max-w-[1280px] px-5 pb-24 sm:px-8 sm:pb-32 lg:px-10">
          <div className="flex flex-col justify-between gap-7 border-b border-[hsl(var(--foreground)/.12)] pb-9 sm:flex-row sm:items-end"><div><span className="font-mono text-[10px] uppercase tracking-[.2em] text-[hsl(var(--accent-foreground))]">05 / pricing</span><h2 className="mt-5 font-display text-4xl font-semibold tracking-[-.07em] sm:text-5xl">Start small. Go deep.</h2></div><div className="flex items-center gap-1 rounded-full border border-[hsl(var(--foreground)/.14)] p-1 text-[11px] font-bold"><button type="button" onClick={() => setBilling('monthly')} data-testid="button-pricing-monthly" className={`rounded-full px-4 py-2 transition ${billing === 'monthly' ? 'bg-[hsl(var(--foreground))] text-[hsl(var(--background))]' : 'text-[hsl(var(--muted-foreground))]'}`}>Monthly</button><button type="button" onClick={() => setBilling('yearly')} data-testid="button-pricing-yearly" className={`rounded-full px-4 py-2 transition ${billing === 'yearly' ? 'bg-[hsl(var(--foreground))] text-[hsl(var(--background))]' : 'text-[hsl(var(--muted-foreground))]'}`}>Yearly <span className="ml-1 text-[#319a82]">−20%</span></button></div></div>
          <div className="mt-8 grid gap-3 lg:grid-cols-3">
            {[
              { name: 'Builder', price: 0, description: 'For exploring what’s possible.', features: ['10,000 runs / month', 'Core runtime & workflows', 'Shared observability'], button: 'Start for free' },
              { name: 'Team', price: billing === 'yearly' ? 79 : 99, description: 'For teams shipping to users.', features: ['100,000 runs / month', 'Advanced evaluations', 'Team workspaces & roles'], button: 'Choose Team', featured: true },
              { name: 'Scale', price: null, description: 'For systems that matter.', features: ['Unlimited environments', 'Custom data retention', 'Dedicated support & SSO'], button: 'Talk to us' },
            ].map((plan) => <div key={plan.name} className={`relative rounded-2xl border p-6 sm:p-8 ${plan.featured ? 'border-[hsl(var(--foreground))] bg-[hsl(var(--foreground))] text-[hsl(var(--background))]' : 'border-[hsl(var(--foreground)/.12)] bg-[hsl(var(--foreground)/.025)]'}`}>{plan.featured && <span className="absolute right-6 top-6 rounded-full bg-[hsl(var(--accent))] px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[.1em] text-[hsl(var(--foreground))]">Most popular</span>}<h3 className="font-display text-2xl font-semibold tracking-[-.06em]">{plan.name}</h3><p className={`mt-2 text-[13px] ${plan.featured ? 'text-[hsl(var(--background)/.62)]' : 'text-[hsl(var(--muted-foreground))]'}`}>{plan.description}</p><div className="mt-8 flex items-baseline gap-1">{plan.price === null ? <span className="font-display text-4xl font-semibold tracking-[-.08em]">Custom</span> : <><span className="font-display text-5xl font-semibold tracking-[-.09em]">${plan.price}</span>{plan.price > 0 && <span className={`text-xs ${plan.featured ? 'text-[hsl(var(--background)/.55)]' : 'text-[hsl(var(--muted-foreground))]'}`}>/ seat / mo</span>}</>}</div><div className={`my-8 h-px ${plan.featured ? 'bg-[hsl(var(--background)/.15)]' : 'bg-[hsl(var(--foreground)/.11)]'}`} />{plan.features.map((feature) => <div key={feature} className="mb-3 flex items-center gap-2 text-[12px]"><Check className={`h-3.5 w-3.5 ${plan.featured ? 'text-[#92d8d1]' : 'text-[#319a82]'}`} />{feature}</div>)}<Button onClick={openDemo} variant={plan.featured ? 'light' : 'outline'} testId={`button-plan-${plan.name.toLowerCase()}`} className="mt-7 w-full">{plan.button} <ArrowRight className="h-3.5 w-3.5" /></Button></div>)}
          </div>
        </section>

        <section className="border-t border-[hsl(var(--foreground)/.1)] px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
          <div className="mx-auto grid max-w-[1000px] gap-14 lg:grid-cols-[.65fr_1.35fr]"><div><span className="font-mono text-[10px] uppercase tracking-[.2em] text-[hsl(var(--accent-foreground))]">06 / questions</span><h2 className="mt-5 font-display text-4xl font-semibold leading-[.97] tracking-[-.07em]">The short<br />version.</h2></div><div className="divide-y divide-[hsl(var(--foreground)/.13)]">{faqs.map((faq, i) => <div key={faq.question}><button type="button" onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i} data-testid={`button-faq-${i}`} className="flex w-full items-center justify-between gap-5 py-5 text-left text-sm font-bold"><span>{faq.question}</span><ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} /></button><AnimatePresence initial={false}>{openFaq === i && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden"><p className="max-w-[650px] pb-5 text-[13px] leading-6 text-[hsl(var(--muted-foreground))]">{faq.answer}</p></motion.div>}</AnimatePresence></div>)}</div></div>
        </section>
      </main>

      <footer className="border-t border-[hsl(var(--foreground)/.1)] px-5 pb-8 pt-12 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[1280px]"><div className="flex flex-col justify-between gap-10 sm:flex-row"><div><AstraMark /><p className="mt-5 max-w-[250px] text-[12px] leading-5 text-[hsl(var(--muted-foreground))]">The intelligent layer for modern teams.</p></div><div className="grid grid-cols-2 gap-x-14 gap-y-8 sm:grid-cols-3"><div><div className="mb-3 font-mono text-[9px] uppercase tracking-[.16em] text-[hsl(var(--muted-foreground))]">Explore</div>{['Platform', 'Why Astra', 'Pricing'].map((item) => <a key={item} href={`#${item === 'Why Astra' ? 'why-astra' : item.toLowerCase()}`} data-testid={`link-footer-${item.toLowerCase().replace(' ', '-')}`} className="mb-2 block text-[12px] font-semibold">{item}</a>)}</div><div><div className="mb-3 font-mono text-[9px] uppercase tracking-[.16em] text-[hsl(var(--muted-foreground))]">Company</div>{['About', 'Careers', 'Contact'].map((item) => <button key={item} type="button" onClick={openDemo} data-testid={`button-footer-${item.toLowerCase()}`} className="mb-2 block text-[12px] font-semibold">{item}</button>)}</div><div className="col-span-2 sm:col-span-1"><div className="mb-3 font-mono text-[9px] uppercase tracking-[.16em] text-[hsl(var(--muted-foreground))]">Status</div><div className="flex items-center gap-2 text-[12px] font-semibold"><span className="h-2 w-2 rounded-full bg-[#319a82]" /> All systems operational</div></div></div></div><div className="mt-14 flex flex-col justify-between gap-3 border-t border-[hsl(var(--foreground)/.1)] pt-5 text-[10px] text-[hsl(var(--muted-foreground))] sm:flex-row"><span>© 2025 Astra Systems, Inc.</span><span className="font-mono tracking-[.08em]">MADE FOR THE NEXT LOOP</span></div></div>
      </footer>

      <AnimatePresence>
        {dialogOpen && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 grid place-items-center bg-[hsl(var(--foreground)/.45)] p-5 backdrop-blur-sm"><motion.div initial={{ opacity: 0, y: 16, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: .98 }} className="relative w-full max-w-md rounded-3xl border border-[hsl(var(--foreground)/.14)] bg-[hsl(var(--background))] p-7 shadow-2xl sm:p-9"><button type="button" onClick={() => setDialogOpen(false)} aria-label="Close dialog" data-testid="button-close-demo-dialog" className="absolute right-5 top-5 grid h-8 w-8 place-items-center rounded-full hover:bg-[hsl(var(--foreground)/.07)]"><X className="h-4 w-4" /></button><div className="grid h-10 w-10 place-items-center rounded-xl bg-[hsl(var(--secondary))]"><Send className="h-4 w-4" /></div><h2 className="mt-6 font-display text-3xl font-semibold tracking-[-.07em]">Let’s build something useful.</h2><p className="mt-3 text-sm leading-6 text-[hsl(var(--muted-foreground))]">Leave your work email and we’ll send over a private workspace invite.</p><form onSubmit={form.handleSubmit(onSubmit)} className="mt-7"><label htmlFor="demo-email" className="mb-2 block text-[11px] font-bold">Work email</label><input id="demo-email" type="email" placeholder="you@company.com" data-testid="input-demo-email" {...form.register('email')} className="h-12 w-full rounded-xl border border-[hsl(var(--foreground)/.16)] bg-[hsl(var(--foreground)/.035)] px-4 text-sm outline-none transition focus:border-[hsl(var(--accent-foreground))] focus:ring-2 focus:ring-[hsl(var(--secondary)/.6)]" />{form.formState.errors.email && <p data-testid="text-email-error" className="mt-2 text-xs text-[hsl(var(--destructive))]">{form.formState.errors.email.message}</p>}<Button variant="dark" testId="button-submit-demo" className="mt-4 w-full">Request access <ArrowRight className="h-4 w-4" /></Button></form><p className="mt-5 text-center font-mono text-[9px] uppercase tracking-[.13em] text-[hsl(var(--muted-foreground))]">No spam. No sales sequence.</p></motion.div></motion.div>}
      </AnimatePresence>
      <AnimatePresence>{toast && <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} data-testid="status-toast" className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[hsl(var(--foreground))] px-5 py-3 text-xs font-semibold text-[hsl(var(--background))] shadow-xl">{toast}</motion.div>}</AnimatePresence>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={AppShell} />
      <Route component={NotFound} />
    </Switch>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <RoutedErrorBoundary><Router /></RoutedErrorBoundary>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
