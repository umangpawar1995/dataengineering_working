import React from 'react';
import { Link } from 'react-router-dom';
import AuthModal from '../../../components/ui/AuthModal';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HeroSection = () => {
  const [authOpen, setAuthOpen] = useState(false)
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-primary/5 to-secondary/5 rounded-full blur-3xl"></div>
      </div>
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6"
            >
              <Icon name="Zap" size={16} className="text-primary" />
              <span className="text-sm font-medium text-primary">Ace Your Data Engineering Interview</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight"
            >
              Master Data Engineering
              <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Interview Success
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg md:text-xl text-text-secondary mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0"
            >
              Join thousands of data engineers who've landed their dream jobs. Access 500+ curated interview questions, expert solutions, and community insights across SQL, Python, Snowflake, and Data Warehousing.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Link to="/questions-preparation-hub">
                <Button 
                  variant="default" 
                  size="lg"
                  iconName="ArrowRight"
                  iconPosition="right"
                  className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 shadow-lg hover:shadow-xl transition-all duration-300 hover-lift"
                >
                  Start Preparing Now
                </Button>
              </Link>
              <button onClick={() => setAuthOpen(true)}>
                <Button 
                  variant="outline" 
                  size="lg"
                  iconName="UserPlus"
                  iconPosition="left"
                  className="border-primary/30 text-primary hover:bg-primary/10"
                >
                  Create Free Account
                </Button>
              </button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-12 flex items-center justify-center lg:justify-start space-x-8"
            >
              <div className="flex items-center space-x-2">
                <Icon name="Users" size={20} className="text-primary" />
                <span className="text-sm text-text-secondary">10,000+ Engineers</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Star" size={20} className="text-warning fill-current" />
                <span className="text-sm text-text-secondary">4.9/5 Rating</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Shield" size={20} className="text-success" />
                <span className="text-sm text-text-secondary">Expert Verified</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Visual Element */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative glass-card p-8 rounded-2xl">
              {/* Code Preview */}
              <div className="bg-muted rounded-lg p-6 font-mono text-sm">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-3 h-3 bg-destructive rounded-full"></div>
                  <div className="w-3 h-3 bg-warning rounded-full"></div>
                  <div className="w-3 h-3 bg-success rounded-full"></div>
                  <span className="text-text-secondary ml-4">interview_prep.sql</span>
                </div>
                <div className="space-y-2">
                  <div className="text-primary">SELECT</div>
                  <div className="text-foreground ml-4">candidate_name,</div>
                  <div className="text-foreground ml-4">interview_score,</div>
                  <div className="text-foreground ml-4">success_rate</div>
                  <div className="text-primary">FROM data_engineers</div>
                  <div className="text-primary">WHERE preparation = 'DataEngineers Hub'</div>
                  <div className="text-primary">ORDER BY success_rate DESC;</div>
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg"
              >
                <Icon name="Database" size={24} color="white" />
              </motion.div>

              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-br from-secondary to-primary rounded-lg flex items-center justify-center shadow-lg"
              >
                <Icon name="Code" size={16} color="white" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
      {authOpen && <AuthModal open={authOpen} initialMode="register" onClose={() => setAuthOpen(false)} />}
    </section>
  );
};

export default HeroSection;