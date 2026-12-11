import { Github, ExternalLink, Code2, Cpu, Mic2, BrainCircuit, ArrowRight, GraduationCap, Layers, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal, StaggerGroup, StaggerItem } from '../components/Reveal';
import { motion } from 'motion/react';

const TEAM = [
  {
    name: 'Muhammad Zohair Hassnain',
    handle: 'zohairmaken',
    role: 'Speech & Audio Engineering',
    bio: 'Architected the full signal-processing chain: DeepFilterNet3 two-stage noise removal, MetricGAN+ residual polish, Pyannote speaker diarization, and the adaptive DSP research layer. Designed the pipeline orchestration, GPU tunnel offload system, and the CPU optimisation work that halved processing time.',
    color: 'from-indigo-500 to-violet-600',
    icon: <Mic2 className="w-5 h-5" />,
    github: 'https://github.com/zohairmaken',
    skills: ['Signal Processing', 'PyTorch', 'Pipeline Architecture', 'DSP Research'],
  },
  {
    name: 'Muhammad Hanzala',
    handle: null,
    role: 'Full-Stack Development',
    bio: 'Built the React 19 frontend end-to-end: the upload flow, diarized transcript viewer with click-to-seek playback, quiz interface, spaced-repetition schedule, analytics dashboard, streaming notes and chat, speaker rename, and Markdown export. Wired every frontend feature to the backend API.',
    color: 'from-violet-500 to-purple-600',
    icon: <Code2 className="w-5 h-5" />,
    github: null,
    skills: ['React 19', 'TypeScript', 'Vite', 'Tailwind v4'],
  },
  {
    name: 'Hassan Raza',
    handle: null,
    role: 'AI Backend & Study Assistant',
    bio: 'Built the FastAPI backend and the entire Study Assistant layer: the provider-agnostic LLM client with multi-key rotation and retry backoff, semantic RAG engine with sentence-transformer embeddings, SM-2 spaced repetition, Piper TTS recap generation, and the full auth system with real multi-tenancy.',
    color: 'from-purple-500 to-pink-600',
    icon: <Cpu className="w-5 h-5" />,
    github: null,
    skills: ['FastAPI', 'LLM/RAG', 'NLP', 'System Design'],
  },
];

const STATS = [
  { value: '229', label: 'Automated tests' },
  { value: '2×', label: 'Neural noise stages' },
  { value: '~39 dB', label: 'SNR floor achieved' },
  { value: '4.7×', label: 'Real-time processing ratio' },
];

const MILESTONES = [
  {
    icon: <Layers className="w-4 h-4" />,
    title: 'Two-stage neural noise removal',
    desc: 'DeepFilterNet3 handles bulk suppression. MetricGAN+ polishes the residual to a near-silent floor. Each model targets a different part of the noise spectrum — running both is what reaches ~39 dB SNR.',
  },
  {
    icon: <Mic2 className="w-4 h-4" />,
    title: 'Speaker diarization + confidence scoring',
    desc: 'Pyannote 3.1 drives both speech detection and per-speaker attribution. faster-whisper keeps per-word confidence scores instead of discarding them, and low-confidence lines are flagged in the transcript.',
  },
  {
    icon: <BrainCircuit className="w-4 h-4" />,
    title: 'Real semantic RAG, not keyword search',
    desc: 'The chat answers are grounded in sentence-transformer cosine similarity over the transcript — not keyword overlap. If the embedding model cannot load, TF-IDF fallback kicks in automatically.',
  },
  {
    icon: <Zap className="w-4 h-4" />,
    title: 'SM-2 spaced repetition over real data',
    desc: 'The review schedule is computed by the actual SM-2 algorithm — the same one Anki uses — over the student\'s real quiz history. The LLM generates the content; the algorithm picks the dates.',
  },
];

export function About() {
  return (
    <div className="min-h-screen bg-bg">

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="pt-28 pb-20 border-b border-border">
        <div className="max-w-5xl mx-auto px-8 sm:px-10">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-light text-primary-dark text-sm font-medium mb-6">
              <BrainCircuit className="w-4 h-4" />
              Built at NUCES CFD
            </div>
            <h1 className="font-serif text-5xl md:text-6xl font-semibold tracking-tight mb-6 leading-[1.1] text-text">
              From noisy recording<br className="hidden md:block" />
              <span className="text-primary"> to full study kit</span>
            </h1>
            <p className="text-lg text-muted max-w-2xl leading-relaxed mb-10">
              Lectra AI is a final-year project from NUCES CFD. Two halves — a production-grade speech-audio pipeline and a complete Study Assistant — built, tested, and wired together end-to-end.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/app/upload"
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                Try it now <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://github.com/zohairmaken/lectra-ai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border hover:bg-surface2 text-text px-6 py-3 rounded-lg font-medium transition-colors"
              >
                <Github className="w-4 h-4" /> View source
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Stats ────────────────────────────────────────────────────────── */}
      <section className="py-16 border-b border-border">
        <div className="max-w-5xl mx-auto px-8 sm:px-10">
          <StaggerGroup className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((s) => (
              <StaggerItem key={s.label}>
                <div className="text-center p-6 bg-surface rounded-xl border border-border">
                  <div className="font-serif text-3xl font-bold text-primary mb-1">{s.value}</div>
                  <div className="text-sm text-muted">{s.label}</div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ── What we built ────────────────────────────────────────────────── */}
      <section className="py-24 border-b border-border">
        <div className="max-w-5xl mx-auto px-8 sm:px-10">
          <Reveal>
            <h2 className="font-serif text-3xl font-semibold tracking-tight mb-3 text-text">What was actually built</h2>
            <p className="text-muted mb-12 max-w-2xl leading-relaxed">
              Not a demo with stubs behind it. Every piece listed below runs, is tested, and is wired to the frontend.
            </p>
          </Reveal>
          <StaggerGroup className="grid md:grid-cols-2 gap-5">
            {MILESTONES.map((m) => (
              <StaggerItem key={m.title}>
                <div className="p-6 bg-surface rounded-xl border border-border hover:border-primary/30 transition-colors">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-primary-light flex items-center justify-center text-primary">
                      {m.icon}
                    </div>
                    <h3 className="font-semibold text-text">{m.title}</h3>
                  </div>
                  <p className="text-sm text-muted leading-relaxed">{m.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ── Supervisor ───────────────────────────────────────────────────── */}
      <section className="py-24 border-b border-border">
        <div className="max-w-5xl mx-auto px-8 sm:px-10">
          <Reveal>
            <p className="label-caps text-primary mb-10">Academic supervision</p>
          </Reveal>
          <Reveal direction="up">
            <div className="flex flex-col md:flex-row gap-10 items-start">
              <div className="flex-shrink-0">
                <div className="w-24 h-24 rounded-2xl overflow-hidden bg-surface ring-2 ring-primary/20 ring-offset-2 ring-offset-bg">
                  <img
                    src="/supervisor.jpg"
                    alt="M. Umer Iqbal"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        'https://ui-avatars.com/api/?name=Umer+Iqbal&size=200&background=4f46e5&color=ffffff';
                    }}
                  />
                </div>
              </div>
              <div>
                <h3 className="font-serif text-2xl font-semibold text-text mb-1">M. Umer Iqbal</h3>
                <p className="text-primary font-medium text-sm mb-4">Project Supervisor · Lecturer, NUCES CFD</p>
                <p className="text-muted leading-relaxed max-w-2xl mb-5">
                  MS(CS) from FAST-NUCES. Research interests in Evolutionary Algorithms, Computational Optimization, and Requirement Engineering. Provided the academic framework, evaluation criteria, and technical direction that shaped this project's scope and rigour.
                </p>
                <a
                  href="https://scholar.google.com/citations?user=zmYMwvgAAAAJ&hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
                >
                  <ExternalLink className="w-4 h-4" /> Research publications
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Team ─────────────────────────────────────────────────────────── */}
      <section className="py-24 border-b border-border">
        <div className="max-w-5xl mx-auto px-8 sm:px-10">
          <Reveal>
            <p className="label-caps text-primary mb-3">The team</p>
            <h2 className="font-serif text-3xl font-semibold tracking-tight mb-12 text-text">Core development</h2>
          </Reveal>

          <div className="flex flex-col gap-6">
            {TEAM.map((member, idx) => (
              <Reveal key={idx} delay={idx * 0.08}>
                <motion.div
                  whileHover={{ y: -2 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  className="p-8 bg-surface rounded-2xl border border-border hover:border-primary/25 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row gap-6 items-start">
                    {/* Avatar */}
                    <div className={`flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br ${member.color} flex items-center justify-center text-white shadow-md`}>
                      {member.icon}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-1">
                        <div>
                          <h3 className="font-serif text-xl font-semibold text-text">{member.name}</h3>
                          <p className="text-sm text-primary font-medium mt-0.5">{member.role}</p>
                        </div>
                        {member.github && (
                          <a
                            href={member.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 text-xs text-muted hover:text-primary transition-colors bg-surface2 px-3 py-1.5 rounded-lg border border-border"
                          >
                            <Github className="w-3.5 h-3.5" />
                            {member.handle}
                          </a>
                        )}
                      </div>

                      <p className="text-muted leading-relaxed text-[15px] mb-5">{member.bio}</p>

                      <div className="flex flex-wrap gap-2">
                        {member.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 bg-surface2 rounded-full text-xs font-medium text-text border border-border"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── University ───────────────────────────────────────────────────── */}
      <section className="py-24 border-b border-border">
        <div className="max-w-5xl mx-auto px-8 sm:px-10">
          <Reveal>
            <div className="flex flex-col md:flex-row gap-10 items-start">
              <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-primary-light flex items-center justify-center text-primary">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-semibold text-text mb-2">NUCES CFD — Chiniot-Faisalabad</h2>
                <p className="text-muted leading-relaxed max-w-2xl mb-4">
                  FAST National University of Computer and Emerging Sciences, Department of Artificial Intelligence. This project was submitted as a Final Year Project (FYP) under the BS Computer Science programme.
                </p>
                <a
                  href="https://www.nu.edu.pk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
                >
                  <ExternalLink className="w-4 h-4" /> nu.edu.pk
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="py-28">
        <Reveal>
          <div className="max-w-2xl mx-auto px-8 sm:px-10 text-center">
            <h2 className="font-serif text-4xl font-semibold tracking-tight mb-5 text-text">
              See it for yourself
            </h2>
            <p className="text-muted text-lg mb-8 leading-relaxed">
              Upload any lecture recording and get a full study kit — transcript, notes, quiz, schedule, chat, and an audio recap — in one run.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/app/upload"
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-7 py-3.5 rounded-lg font-semibold transition-colors"
              >
                Upload a lecture <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://github.com/zohairmaken/lectra-ai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border hover:bg-surface2 text-text px-7 py-3.5 rounded-lg font-medium transition-colors"
              >
                <Github className="w-4 h-4" /> Source code
              </a>
            </div>
          </div>
        </Reveal>
      </section>

    </div>
  );
}
