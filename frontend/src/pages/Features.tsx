import { BookOpen, Languages, Target, LineChart, Sparkles, FileAudio, Clock, ArrowRight, Mic } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal, StaggerGroup, StaggerItem } from '../components/Reveal';

const FEATURES = [
  {
    icon: <FileAudio className="w-5 h-5 text-primary" />,
    title: 'Noise Removal & Speaker Diarization',
    desc: 'DeepFilterNet3 and MetricGAN+ clean background hums, AC noise, and reverberation. Smart diarization labels each speaker turn with distinct audio tracks.',
  },
  {
    icon: <BookOpen className="w-5 h-5 text-primary" />,
    title: 'Academic-Tuned Transcription',
    desc: 'High-accuracy, timestamped transcripts generated using faster-whisper. Designed to capture technical terminology, formulas, and academic lectures cleanly.',
  },
  {
    icon: <Languages className="w-5 h-5 text-primary" />,
    title: 'Multilingual AI Explanations',
    desc: 'Complex concepts simplified in English, Urdu, and Roman Urdu so no student is left behind due to language barriers.',
  },
  {
    icon: <Target className="w-5 h-5 text-primary" />,
    title: 'Auto-Generated Quizzes',
    desc: 'Instant multiple-choice quizzes created straight from the lecture transcript. Test comprehension immediately and discover gaps before exams.',
  },
  {
    icon: <Clock className="w-5 h-5 text-primary" />,
    title: 'SM-2 Spaced Repetition & Study Plans',
    desc: 'Personalized study schedules powered by the proven SM-2 algorithm. Intelligently schedules revision intervals based on your past quiz scores.',
  },
  {
    icon: <LineChart className="w-5 h-5 text-primary" />,
    title: 'Learning Analytics & Mastery Tracking',
    desc: 'Detailed heatmaps and topic-level matrices identify weak areas across all your recorded courses, optimizing your revision time.',
  },
];

export function Features() {
  return (
    <div className="max-w-5xl mx-auto px-8 sm:px-10 py-24">
      <Reveal>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface text-sm font-medium text-muted mb-6">
          <Sparkles className="w-3.5 h-3.5 text-primary" />
          What Lectra AI does
        </div>
        <h1 className="font-serif text-5xl font-semibold tracking-tight mb-6 text-text">Features</h1>
        <p className="text-lg text-muted max-w-2xl leading-relaxed">
          Deep-dive on what Lectra AI does. Every capability is engineered specifically for students, educators, and university lecture recordings.
        </p>
      </Reveal>

      <StaggerGroup className="grid md:grid-cols-2 gap-5 mt-16">
        {FEATURES.map((f) => (
          <StaggerItem
            key={f.title}
            className="bg-surface rounded-lg p-8 border border-transparent hover:border-primary/25 transition-colors duration-300"
          >
            <div className="w-10 h-10 rounded-lg bg-primary-light flex items-center justify-center mb-5">
              {f.icon}
            </div>
            <h3 className="font-serif text-2xl font-semibold mb-3 tracking-tight text-text">{f.title}</h3>
            <p className="text-muted leading-relaxed">{f.desc}</p>
          </StaggerItem>
        ))}
      </StaggerGroup>

      {/* Feature CTA */}
      <Reveal delay={0.2} className="mt-16 text-center bg-surface border border-border rounded-2xl p-10 sm:p-14">
        <h2 className="font-serif text-3xl font-semibold tracking-tight mb-4 text-text">
          Ready to experience all these features?
        </h2>
        <p className="text-muted mb-8 max-w-md mx-auto leading-relaxed">
          Upload your next recording and let Lectra AI transcribe, summarize, and quiz you automatically.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/app/upload"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white px-7 py-3.5 rounded-lg font-semibold transition-colors"
          >
            <Mic className="w-4 h-4" /> Upload a Lecture
          </Link>
          <Link
            to="/signup"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-border hover:bg-surface2 text-text px-7 py-3.5 rounded-lg font-medium transition-colors"
          >
            Create Free Account <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
