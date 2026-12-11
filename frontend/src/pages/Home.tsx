import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Play, Pause, UploadCloud, FileAudio, CheckCircle2, ArrowRight, BookOpen, Brain, Languages, Target, LineChart, Library, GraduationCap, Sparkles, Copy, Download } from 'lucide-react';
import { cn } from '../lib/utils';
import { Reveal, StaggerGroup, StaggerItem } from '../components/Reveal';
import { ShimmerLink } from '../components/ShimmerLink';
import { Marquee } from '../components/ui/marquee';
import { BorderBeam } from '../components/ui/border-beam';

const TECH_MARQUEE = [
  'AI Audio Processing',
  'DeepFilterNet3 Denoising',
  'Smart Diarization',
  'MetricGAN+ Polish',
  'faster-whisper ASR',
  'Noise Suppression',
  'Embedding-Based RAG',
  'SM-2 Spaced Repetition',
];

export function Home() {
  const [langTab, setLangTab] = useState<'en' | 'ur' | 'roman'>('roman');
  const [playingDemo, setPlayingDemo] = useState<'before' | 'after' | null>(null);
  const audioDemoRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (audioDemoRef.current) {
        audioDemoRef.current.pause();
        audioDemoRef.current = null;
      }
    };
  }, []);

  const toggleDemo = (type: 'before' | 'after') => {
    if (playingDemo === type) {
      audioDemoRef.current?.pause();
      setPlayingDemo(null);
      return;
    }
    const src = type === 'before'
      ? '/api/download/original_merged_ml_lecture_noisy.wav'
      : '/api/download/cleaned_merged_ml_lecture_noisy.wav';

    const currentT = audioDemoRef.current?.currentTime || 0;

    if (!audioDemoRef.current) {
      audioDemoRef.current = new Audio(src);
      audioDemoRef.current.onended = () => setPlayingDemo(null);
      audioDemoRef.current.onerror = () => setPlayingDemo(null);
      audioDemoRef.current.currentTime = 0;
    } else {
      audioDemoRef.current.pause();
      audioDemoRef.current.src = src;
      // Seamlessly keep the playhead position when switching A/B
      audioDemoRef.current.currentTime = currentT;
    }
    audioDemoRef.current.play()
      .then(() => setPlayingDemo(type))
      .catch(() => setPlayingDemo(null));
  };
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-28 pb-24">
        <div className="max-w-4xl mx-auto px-8 sm:px-10 text-center">
          <Reveal>
            <div className="inline-flex items-center gap-3 mb-8 flex-wrap justify-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface text-sm font-medium text-muted border border-border/60">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
                </span>
                Lectra AI is now in public beta
              </div>
              {/* Gemini powered badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-primary-light to-accent-light border border-border/60 text-xs font-semibold">
                <span className="text-primary">✦</span>
                <span className="text-text">Powered by Gemini</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="font-serif text-5xl md:text-7xl font-semibold tracking-tight mb-8 text-text leading-[1.05]">
              Your lecture.<br />
              <span className="text-primary">Transcribed, explained,</span>{' '}
              <span className="text-accent">quizzed.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="text-lg text-muted mb-10 max-w-2xl mx-auto leading-relaxed">
              Upload your lecture recording and get a clean transcript, AI explanations in English or Urdu, and a personalized quiz — in minutes.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
              <ShimmerLink to="/app/upload" className="w-full sm:w-auto">
                <UploadCloud className="w-4 h-4" />
                Upload a Lecture
              </ShimmerLink>
              <a
                href="#how-it-works"
                className="w-full sm:w-auto flex items-center justify-center gap-2 border border-border hover:bg-surface2 text-text px-7 py-3.5 rounded-lg font-medium transition-colors"
              >
                See How It Works
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.32}>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>AI Powered Transcripts</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>Urdu &amp; Roman Urdu Support</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>Free during beta</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mockup Section */}
      <section className="py-12 px-8 sm:px-10">
        <Reveal delay={0.1} className="max-w-4xl mx-auto">
          <div className="relative bg-surface rounded-lg overflow-hidden">
            <BorderBeam size={140} duration={7} colorFrom="var(--color-primary)" colorTo="var(--color-accent)" />
            {/* Mockup Header */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-error/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-warning/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-primary/60" />
              </div>
              <div className="mx-auto label-caps text-muted flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                Processing Lecture
              </div>
            </div>

            {/* Mockup Content */}
            <div className="p-6 md:p-10 grid md:grid-cols-2 gap-6">
              <div className="bg-surface2 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-semibold text-text">Teacher</span>
                  <span className="text-[11px] text-muted">14:32</span>
                </div>
                <p className="text-sm text-muted leading-relaxed">So, the key concept in gradient descent is the learning rate. If it's too high, you overshoot. Too low, and it takes forever to converge.</p>
              </div>

              <div className="bg-primary-light rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Brain className="w-3.5 h-3.5 text-primary-dark" />
                  <span className="text-xs font-semibold text-primary-dark">AI Explanation (Urdu)</span>
                </div>
                <p className="text-sm text-text leading-relaxed">Gradient descent mein learning rate aapke qadam (steps) ka size hai. Agar step zyada bada hoga toh aap manzil miss kar denge, aur agar chota hoga toh bohot waqt lag jayega.</p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Trust Strip */}
      <section className="border-y border-border py-10 overflow-hidden">
        <div className="max-w-6xl mx-auto px-8 sm:px-10">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 mb-6">
            <span className="label-caps text-muted shrink-0">A NUCES CFD Project</span>
            <div className="hidden md:block w-px h-5 bg-border" />
            <div className="flex items-center gap-2 text-sm font-medium text-text shrink-0">
              <GraduationCap className="w-4 h-4 text-primary" />
              <span>University Grade</span>
            </div>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-bg to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-bg to-transparent z-10" />
            <Marquee pauseOnHover className="[--duration:32s]">
              {TECH_MARQUEE.map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-muted font-medium mx-4">
                  <span className="w-1 h-1 rounded-full bg-primary" />
                  {item}
                </div>
              ))}
            </Marquee>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-8 sm:px-10">
          <Reveal className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-semibold tracking-tight">Studying from recordings is <span className="text-accent">broken.</span></h2>
          </Reveal>

          <StaggerGroup className="grid md:grid-cols-3 gap-12">
            <StaggerItem className="group text-center transition-transform duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 mx-auto bg-error-light rounded-full flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110">
                <FileAudio className="w-6 h-6 text-error" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-3">Noisy recordings</h3>
              <p className="text-muted text-[15px] leading-relaxed">AC hum, background chatter, and poor mics make it impossible to hear what the teacher actually said.</p>
            </StaggerItem>
            <StaggerItem className="group text-center transition-transform duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 mx-auto bg-warning-light rounded-full flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110">
                <BookOpen className="w-6 h-6 text-warning" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-3">Hours wasted re-watching</h3>
              <p className="text-muted text-[15px] leading-relaxed">Spending 3 hours to take notes on a 1-hour lecture because you keep pausing and rewinding.</p>
            </StaggerItem>
            <StaggerItem className="group text-center transition-transform duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 mx-auto bg-primary-light rounded-full flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-3">Illusion of competence</h3>
              <p className="text-muted text-[15px] leading-relaxed">You think you understood the lecture, but you have no way to test yourself until the midterm.</p>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="py-24 border-t border-border">
        <div className="max-w-4xl mx-auto px-8 sm:px-10">
          <Reveal className="text-center mb-12">
            <h2 className="font-serif text-4xl font-semibold tracking-tight">Hear the difference. <span className="text-primary">See the result.</span></h2>
          </Reveal>

          <Reveal delay={0.1} className="bg-surface rounded-lg p-8">
            {/* Instant A/B Audio Switch */}
            <div className="flex items-center justify-center gap-3 mb-6">
              <span className="text-xs text-muted font-medium">Instant A/B audio switch:</span>
              <div className="inline-flex rounded-full bg-surface2 p-1 border border-border">
                <button
                  onClick={() => toggleDemo('before')}
                  className={cn(
                    'px-3.5 py-1 text-xs font-semibold rounded-full transition-all',
                    playingDemo === 'before'
                      ? 'bg-error text-white shadow-soft'
                      : 'text-muted hover:text-text'
                  )}
                >
                  Raw Noisy
                </button>
                <button
                  onClick={() => toggleDemo('after')}
                  className={cn(
                    'px-3.5 py-1 text-xs font-semibold rounded-full transition-all',
                    playingDemo === 'after'
                      ? 'bg-primary text-white shadow-soft'
                      : 'text-muted hover:text-text'
                  )}
                >
                  Lectra Cleaned ✦
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Before */}
              <div className="bg-surface2 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <p className="label-caps text-muted">Original Recording</p>
                  {playingDemo === 'before' && (
                    <span className="text-[11px] font-medium text-error flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-error animate-pulse" /> Playing
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => toggleDemo('before')}
                    title="Play original noisy recording"
                    className="w-9 h-9 rounded-full bg-surface flex items-center justify-center text-text shrink-0 transition-transform active:scale-95 hover:bg-surface3"
                  >
                    {playingDemo === 'before' ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                  </button>
                  <div className="flex-1 h-7 rounded relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center px-2 gap-[2px]">
                      {Array.from({length: 30}).map((_, i) => (
                        <div
                          key={i}
                          className={cn("w-1 rounded-full transition-all duration-150", playingDemo === 'before' ? "bg-muted animate-pulse" : "bg-muted/40")}
                          style={{ height: `${Math.max(20, ((i * 37) % 100))}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* After */}
              <div className="bg-primary-light rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <p className="label-caps text-primary-dark">After Lectra AI</p>
                  {playingDemo === 'after' && (
                    <span className="text-[11px] font-medium text-primary flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" /> Playing
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => toggleDemo('after')}
                    title="Play cleaned studio recording"
                    className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white shrink-0 transition-transform active:scale-95 hover:bg-primary-hover shadow-sm"
                  >
                    {playingDemo === 'after' ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                  </button>
                  <div className="flex-1 h-7 rounded relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center px-2 gap-[2px]">
                      {Array.from({length: 30}).map((_, i) => (
                        <div
                          key={i}
                          className={cn("w-1 rounded-full transition-all duration-150", playingDemo === 'after' ? "bg-primary animate-pulse" : "bg-primary/50")}
                          style={{ height: `${Math.max(10, ((i * 23) % 60))}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-surface2 rounded-lg p-6 mb-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-semibold text-text">Teacher</span>
                <span className="text-[11px] text-muted">00:12</span>
              </div>
              <p className="text-sm leading-relaxed mb-4 text-muted">So, the key concept in gradient descent is the learning rate. If it's too high, you overshoot. Too low, and it takes forever to converge.</p>

              <div className="bg-surface p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Brain className="w-3.5 h-3.5 text-primary" />
                  <span className="text-xs font-semibold text-primary">AI Explanation</span>
                </div>
                <p className="text-sm text-muted leading-relaxed">Gradient descent is like walking down a mountain blindfolded. The learning rate is the size of your steps. Big steps = you might miss the bottom. Small steps = it takes too long.</p>
              </div>
            </div>

            <div className="text-center">
              <Link to="/app/upload" className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                Upload Your Own Lecture <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 border-t border-border">
        <div className="max-w-5xl mx-auto px-8 sm:px-10">
          <Reveal className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-semibold tracking-tight">How it <span className="text-primary">works</span></h2>
          </Reveal>

          <StaggerGroup className="grid md:grid-cols-3 gap-12 relative">
            <motion.div
              className="hidden md:block absolute top-11 left-[15%] right-[15%] h-px bg-border origin-left"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1, ease: 'easeInOut', delay: 0.15 }}
            />

            {[
              {
                step: '01',
                title: 'Upload your lecture',
                desc: 'Drop any audio or video file (MP3, MP4, WAV). Sign up free to save and generate study tools.',
                icon: <UploadCloud className="w-5 h-5 text-primary" />,
              },
              {
                step: '02',
                title: 'Lectra AI processes it',
                desc: 'We remove noise, transcribe speech, and generate AI explanations and quizzes.',
                icon: <Brain className="w-5 h-5 text-primary" />,
              },
              {
                step: '03',
                title: 'Ace your exam',
                desc: 'Get a clean transcript, study notes, a practice quiz, and a personalized study plan.',
                icon: <Target className="w-5 h-5 text-primary" />,
              },
            ].map((step, i) => (
              <StaggerItem key={i} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full bg-surface flex items-center justify-center mb-6 relative">
                  <div className="absolute -top-1.5 -right-1.5 w-7 h-7 rounded-full bg-primary-light flex items-center justify-center text-[11px] font-semibold text-primary-dark">
                    {step.step}
                  </div>
                  {step.icon}
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-sm text-muted max-w-xs leading-relaxed">{step.desc}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <p className="text-center text-sm text-muted mt-14">Processing takes 2–5 minutes for a 1-hour lecture.</p>
        </div>
      </section>

      {/* Modules */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-8 sm:px-10">
          <Reveal className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-semibold tracking-tight">Everything you need to <span className="text-accent">understand.</span></h2>
          </Reveal>

          <StaggerGroup className="grid md:grid-cols-3 gap-5 mb-10">
            {[
              { icon: <FileAudio className="w-5 h-5 text-primary" />, title: 'Noise Removal & Speaker ID', desc: 'Crystal clear audio, separated by who is speaking.' },
              { icon: <BookOpen className="w-5 h-5 text-primary" />, title: 'Smart Transcription', desc: 'Highly accurate, timestamped transcripts fine-tuned for academics.' },
              { icon: <Brain className="w-5 h-5 text-primary" />, title: 'AI Explanations', desc: 'Complex topics explained at Beginner, Intermediate, or Advanced levels.' },
              { icon: <Target className="w-5 h-5 text-primary" />, title: 'Quiz Generation', desc: 'Auto-generated MCQs and short answers to test your knowledge.' },
              { icon: <LineChart className="w-5 h-5 text-primary" />, title: 'Weakness Detection', desc: 'Analytics that show exactly which topics you need to review.' },
              { icon: <Library className="w-5 h-5 text-primary" />, title: 'Smart Library', desc: 'Search across all your lectures instantly.' },
            ].map((mod, i) => (
              <StaggerItem
                key={i}
                className={cn(
                  'bg-surface rounded-lg p-6 border border-transparent hover:border-primary/25 transition-colors duration-300',
                  i === 0 && 'md:col-span-2 md:flex md:items-center md:gap-8'
                )}
              >
                <div className={cn('w-10 h-10 rounded-lg bg-primary-light flex items-center justify-center mb-4 shrink-0', i === 0 && 'md:w-14 md:h-14 md:mb-0')}>
                  {mod.icon}
                </div>
                <div>
                  <h3 className="font-serif font-semibold mb-2">{mod.title}</h3>
                  <p className="text-sm text-muted mb-4 leading-relaxed">{mod.desc}</p>
                  <Link to="/features" className="text-xs font-semibold text-accent hover:underline">Learn more →</Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal delay={0.1} className="bg-surface rounded-lg p-6">
            <h4 className="text-sm font-semibold mb-4 text-text">Plus advanced features:</h4>
            <div className="flex flex-wrap gap-2">
              {['Ask Your Lecture Chatbot', 'Concept Timeline', 'Exam-Relevance Highlighting', 'Personalized Study Plan', 'Emphasis Detection'].map((feat, i) => (
                <span key={i} className="text-xs bg-surface2 px-3 py-1.5 rounded-full text-muted">{feat}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Multilingual */}
      <section className="py-24 bg-primary text-white">
        <div className="max-w-6xl mx-auto px-8 sm:px-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold uppercase tracking-wide mb-6">
                <Languages className="w-3.5 h-3.5" /> Built for Pakistan
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-6 leading-tight">Understand any concept in <span className="text-accent2">Urdu.</span></h2>
              <p className="text-lg text-white/80 mb-8 leading-relaxed">
                Not just translated — explained clearly in Urdu and Roman Urdu, so nothing gets lost in translation.
              </p>
              <p className="text-sm text-white/60">
                Transcription is in English; explanations available in English, Urdu, and Roman Urdu.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="bg-surface text-text rounded-lg p-6">
                <div className="flex gap-4 mb-6 border-b border-border pb-4">
                  <button
                    type="button"
                    onClick={() => setLangTab('en')}
                    className={`text-sm font-semibold transition-colors pb-1 ${langTab === 'en' ? 'text-primary border-b-2 border-primary' : 'text-muted hover:text-text'}`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => setLangTab('ur')}
                    className={`text-sm font-semibold transition-colors pb-1 ${langTab === 'ur' ? 'text-primary border-b-2 border-primary' : 'text-muted hover:text-text'}`}
                  >
                    Urdu
                  </button>
                  <button
                    type="button"
                    onClick={() => setLangTab('roman')}
                    className={`text-sm font-semibold transition-colors pb-1 ${langTab === 'roman' ? 'text-primary border-b-2 border-primary' : 'text-muted hover:text-text'}`}
                  >
                    Roman Urdu
                  </button>
                </div>
                {langTab === 'en' && (
                  <div className="space-y-4">
                    <p className="text-sm"><strong>Concept:</strong> Backpropagation</p>
                    <p className="text-sm text-muted leading-relaxed">
                      Backpropagation is the core algorithm used to calculate the gradient of the loss function with respect to weights in a neural network. It iteratively computes gradients layer by layer using the calculus chain rule.
                    </p>
                    <div className="p-4 bg-primary-light rounded-lg mt-4">
                      <p className="text-sm font-medium text-primary-dark mb-2">Key Takeaway</p>
                      <p className="text-sm text-muted leading-relaxed">
                        Errors propagate backwards from output to input to update network parameters and minimize prediction mistakes.
                      </p>
                    </div>
                  </div>
                )}
                {langTab === 'ur' && (
                  <div className="space-y-4 text-right" dir="rtl">
                    <p className="text-sm"><strong>تصور:</strong> بیک پروپیگیشن (Backpropagation)</p>
                    <p className="text-sm text-muted leading-relaxed">
                      بیک پروپیگیشن ایک بنیادی الگورتھم ہے جو نیورل نیٹ ورک کو اپنی غلطیوں سے سیکھنے میں مدد دیتا ہے۔ یہ آؤٹ پٹ کی غلطی کا اندازہ لگا کر پیچھے کی طرف وزن (weights) کو تبدیل کرتا ہے۔
                    </p>
                    <div className="p-4 bg-primary-light rounded-lg mt-4 text-right">
                      <p className="text-sm font-medium text-primary-dark mb-2">اہم نکتہ</p>
                      <p className="text-sm text-muted leading-relaxed">
                        غلطیوں کو کم کرنے کے لیے ہر درجے پر weights کو مسلسل ایڈجسٹ کیا جاتا ہے تاکہ نیٹ ورک درست نتائج پیدا کر سکے۔
                      </p>
                    </div>
                  </div>
                )}
                {langTab === 'roman' && (
                  <div className="space-y-4">
                    <p className="text-sm"><strong>Concept:</strong> Backpropagation</p>
                    <p className="text-sm text-muted leading-relaxed">
                      Backpropagation ek mathematical algorithm hai jo neural network ko train karne ke liye gradients calculate karta hai.
                    </p>
                    <div className="p-4 bg-primary-light rounded-lg mt-4">
                      <p className="text-sm font-medium text-primary-dark mb-2">Roman Urdu Explanation</p>
                      <p className="text-sm text-muted leading-relaxed">
                        Backpropagation ek tareeqa hai jisse neural network apni ghaltiyon (errors) se seekhta hai. Yeh dekhta hai ke output mein kitni ghalti hai aur phir peechay ki taraf ja kar weights ko adjust karta hai taake agli baar accuracy behtar ho.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Transcript Preview Section */}
      <section className="py-24 border-t border-border">
        <div className="max-w-4xl mx-auto px-8 sm:px-10">
          <Reveal className="text-center mb-12">
            <h2 className="font-serif text-4xl font-semibold tracking-tight">From messy audio to <span className="text-primary">clean insight.</span></h2>
            <p className="text-muted mt-4 text-base leading-relaxed">Every lecture becomes a searchable, structured knowledge base.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="bg-surface rounded-xl border border-border overflow-hidden">
              <div className="flex items-center gap-2 px-5 py-3 border-b border-border bg-surface2">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-error/60" />
                  <div className="w-2.5 h-2.5 rounded-full bg-warning/60" />
                  <div className="w-2.5 h-2.5 rounded-full bg-primary/60" />
                </div>
                <span className="label-caps text-muted mx-auto">Transcript · ML Lecture · Speaker Diarization</span>
              </div>
              <div className="p-5 space-y-2 max-h-64 overflow-hidden relative">
                {[
                  { speaker: 'Prof. Ahmed', time: '00:12', text: 'So, the key concept in gradient descent is the learning rate…', active: false },
                  { speaker: 'Prof. Ahmed', time: '00:28', text: 'If it\'s too high, you overshoot the minimum. Too low, and convergence takes forever.', active: true },
                  { speaker: 'Student', time: '00:41', text: 'Sir, what\'s the typical range for the learning rate?', active: false },
                  { speaker: 'Prof. Ahmed', time: '00:48', text: 'Usually 0.001 to 0.1 for most neural networks. We start with 0.01 as a rule of thumb.', active: false },
                  { speaker: 'Prof. Ahmed', time: '01:02', text: 'Now, adaptive methods like Adam adjust this automatically per parameter…', active: false },
                ].map((seg, i) => (
                  <div key={i} className={cn(
                    'flex gap-3 px-3 py-2 rounded-lg text-sm transition-colors',
                    seg.active ? 'bg-primary-light' : ''
                  )}>
                    <span className={cn('font-semibold shrink-0 text-xs mt-0.5', seg.active ? 'text-primary-dark' : seg.speaker === 'Student' ? 'text-accent' : 'text-primary')}>{seg.speaker}</span>
                    <span className={cn('text-xs tabular-nums shrink-0 mt-0.5', seg.active ? 'text-primary-dark/70' : 'text-muted')}>{seg.time}</span>
                    <span className={seg.active ? 'text-primary-dark' : 'text-text'}>{seg.text}</span>
                  </div>
                ))}
                {/* Fade out at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-surface to-transparent pointer-events-none" />
              </div>
              <div className="px-5 py-4 border-t border-border flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full bg-primary-light text-primary-dark font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" /> 2 speakers detected
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full bg-surface2 text-muted font-medium">
                    98.4% confidence
                  </span>
                </div>
                <Link to="/app/upload" className="text-xs font-semibold text-primary hover:underline flex items-center gap-1">
                  Try it free <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 border-t border-border text-center">
        <div className="max-w-2xl mx-auto px-8 sm:px-10">
          <Reveal>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold tracking-tight mb-6">Your next exam starts with one upload.</h2>
            <p className="text-lg text-muted mb-10">Sign up in seconds, upload your lecture, and get clean transcripts, notes, and quizzes.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <ShimmerLink to="/app/upload" className="w-full sm:w-auto px-8">
                Upload Now
              </ShimmerLink>
              <Link
                to="/signup"
                className="w-full sm:w-auto border border-border hover:bg-surface2 text-text px-8 py-3.5 rounded-lg font-medium transition-colors"
              >
                Create Free Account
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
