/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Layout } from './components/Layout';
import { AppLayout } from './components/AppLayout';
import { Home } from './pages/Home';
import { App as DemoApp } from './pages/App';
import { Features } from './pages/Features';
import { Docs } from './pages/Docs';
import { About } from './pages/About';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { Dashboard } from './pages/Dashboard';
import { Library } from './pages/Library';
import { Quiz } from './pages/Quiz';
import { Analytics } from './pages/Analytics';
import { Chat } from './pages/Chat';
import { Lecture } from './pages/Lecture';
import { NotFound } from './pages/NotFound';
import { getToken } from './lib/api';

// The only public routes are /login and /signup. Everything else (marketing
// pages included) needs a session token; AppLayout then verifies it against
// the server and bounces back to /login if it has expired.
function RequireAuth() {
  const location = useLocation();
  if (!getToken()) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return <Outlet />;
}

// Already signed in? Skip the login/signup screens.
function GuestOnly() {
  if (getToken()) return <Navigate to="/app/dashboard" replace />;
  return <Outlet />;
}

function AnimatedRoutes() {
  const location = useLocation();
  // Using location.pathname.split('/')[1] allows Layout routes to share a key
  // and AppLayout routes to share a key, so we only animate the top-level shell 
  // when switching between the main website and the app layout.
  const layoutKey = location.pathname.startsWith('/app') ? 'app' : 'public';

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={layoutKey}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
        className="w-full min-h-screen"
      >
        <Routes location={location}>
          {/* Public: sign-in screens only */}
          <Route element={<GuestOnly />}>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Route>

          {/* Everything else requires a signed-in student */}
          <Route element={<RequireAuth />}>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />

              <Route path="features" element={<Features />} />
              <Route path="docs" element={<Docs />} />
              <Route path="about" element={<About />} />

              {/* Info pages */}
              <Route path="use-cases" element={
                <div className="max-w-4xl mx-auto px-8 py-24">
                  <h1 className="font-serif text-4xl font-semibold mb-6">Use Cases</h1>
                  <p className="text-muted leading-relaxed mb-6">
                    Lectra AI is tailored for STEM lectures, computer science theory sessions, language seminars, and recorded medical courses.
                  </p>
                </div>
              } />
              <Route path="privacy" element={
                <div className="max-w-4xl mx-auto px-8 py-24">
                  <h1 className="font-serif text-4xl font-semibold mb-6">Privacy Policy</h1>
                  <p className="text-muted leading-relaxed mb-4">
                    At Lectra AI, we respect your academic data. Audio recordings are processed securely on dedicated instances and are never sold or shared with third-party advertisers.
                  </p>
                  <p className="text-muted leading-relaxed">
                    Transcripts and student progress metrics belong strictly to your account workspace.
                  </p>
                </div>
              } />
              <Route path="terms" element={
                <div className="max-w-4xl mx-auto px-8 py-24">
                  <h1 className="font-serif text-4xl font-semibold mb-6">Terms of Service</h1>
                  <p className="text-muted leading-relaxed mb-4">
                    Lectra AI is provided free for university students and academic institutions during the active beta period.
                  </p>
                  <p className="text-muted leading-relaxed">
                    Users are responsible for ensuring they have permission to record and upload lecture materials from their respective universities.
                  </p>
                </div>
              } />

              <Route path="*" element={<NotFound />} />
            </Route>

            <Route path="/app" element={<AppLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="upload" element={<DemoApp />} />
              <Route path="library" element={<Library />} />
              <Route path="lecture/:id" element={<Lecture />} />
              <Route path="quiz" element={<Quiz />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="chat" element={<Chat />} />
            </Route>
          </Route>
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  );
}

