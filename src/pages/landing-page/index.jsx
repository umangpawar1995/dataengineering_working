import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import MainHeader from '../../components/ui/MainHeader';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import TestimonialsSection from './components/TestimonialsSection';
import TechStackSection from './components/TechStackSection';
import NewsletterSection from './components/NewsletterSection';
import FooterSection from './components/FooterSection';

const LandingPage = () => {
  useEffect(() => {
    // Smooth scroll behavior for anchor links
    const handleSmoothScroll = (e) => {
      const target = e?.target?.getAttribute('href');
      if (target && target?.startsWith('#')) {
        e?.preventDefault();
        const element = document.querySelector(target);
        if (element) {
          element?.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    document.addEventListener('click', handleSmoothScroll);
    return () => document.removeEventListener('click', handleSmoothScroll);
  }, []);

  return (
    <>
      <Helmet>
        <title>DataEngineers Hub - Master Data Engineering Interviews</title>
        <meta 
          name="description" 
          content="Join thousands of data engineers who've landed their dream jobs. Access 500+ curated interview questions, expert solutions, and community insights across SQL, Python, Snowflake, and Data Warehousing." 
        />
        <meta name="keywords" content="data engineering, interview questions, SQL, Python, Snowflake, data warehouse, interview preparation, tech jobs" />
        <meta property="og:title" content="DataEngineers Hub - Master Data Engineering Interviews" />
        <meta property="og:description" content="The ultimate platform for data engineering interview preparation with 500+ questions and expert insights." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://dataengineershub.com" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="DataEngineers Hub - Master Data Engineering Interviews" />
        <meta name="twitter:description" content="Join thousands of successful data engineers. Access curated questions and expert solutions." />
        <link rel="canonical" href="https://dataengineershub.com" />
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* Navigation */}
        <MainHeader />

        {/* Main Content */}
        <main className="relative">
          {/* Hero Section */}
          <HeroSection />

          {/* Features Section */}
          <FeaturesSection />

          {/* Testimonials Section */}
          <TestimonialsSection />

          {/* Tech Stack Section */}
          <TechStackSection />

          {/* Newsletter Section */}
          <div id="newsletter">
            <NewsletterSection />
          </div>
        </main>

        {/* Footer */}
        <FooterSection />
      </div>
    </>
  );
};

export default LandingPage;