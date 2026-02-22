import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import ErrorBoundary from '@/app/components/ErrorBoundary';
import LoadingFallback from '@/app/components/LoadingFallback';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';

// Pages
import LandingPage from '@/app/pages/LandingPage';
import CourseDetail from '@/app/pages/CourseDetail';
import StudentDashboard from '@/app/pages/StudentDashboard';
import LearnDay from '@/app/pages/LearnDay';
import Quiz from '@/app/pages/Quiz';
import Submit from '@/app/pages/Submit';
import ReferralDashboard from '@/app/pages/ReferralDashboard';
import VerifyCertificate from '@/app/pages/VerifyCertificate';
import Notifications from '@/app/pages/Notifications';
import WalletPage from '@/app/pages/WalletPage';

function App() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<LoadingFallback />}>
        <div className="min-h-screen bg-gradient-to-b from-white via-purple-50/30 to-white overflow-x-hidden">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/course/:slug" element={<CourseDetail />} />
              <Route path="/dashboard" element={<StudentDashboard />} />
              <Route path="/learn/:enrollmentId/day/:dayNumber" element={<LearnDay />} />
              <Route path="/quiz/:moduleId" element={<Quiz />} />
              <Route path="/submit" element={<Submit />} />
              <Route path="/referrals" element={<ReferralDashboard />} />
              <Route path="/verify/:certificateId" element={<VerifyCertificate />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/wallet" element={<WalletPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Suspense>
    </ErrorBoundary>
  );
}

export default App;
