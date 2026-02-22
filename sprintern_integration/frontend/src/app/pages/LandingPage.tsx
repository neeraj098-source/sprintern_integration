import React from 'react';
import HeroSection from '@/app/components/HeroSection';
import ProblemSolution from '@/app/components/ProblemSolution';
import CourseCatalog from '@/app/components/CourseCatalog';
import Timeline from '@/app/components/Timeline';
import ReferralSection from '@/app/components/ReferralSection';

const LandingPage = () => (
    <>
        <HeroSection />
        <ProblemSolution />
        <CourseCatalog />
        <Timeline />
        <ReferralSection />
    </>
);

export default LandingPage;
