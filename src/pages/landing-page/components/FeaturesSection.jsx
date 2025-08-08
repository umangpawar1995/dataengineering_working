import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const FeaturesSection = () => {
  const features = [
    {
      id: 1,
      icon: "Database",
      title: "Comprehensive Question Bank",
      description: "Access 500+ carefully curated interview questions covering SQL, Python, Snowflake, Data Warehousing, and emerging technologies in data engineering.",
      highlights: ["Real interview questions", "Multiple difficulty levels", "Regular updates", "Industry-relevant scenarios"]
    },
    {
      id: 2,
      icon: "Users",
      title: "Community-Driven Content",
      description: "Learn from the collective wisdom of thousands of data engineers who share their interview experiences and insights from top tech companies.",
      highlights: ["Peer contributions", "Company-specific insights", "Interview experiences", "Networking opportunities"]
    },
    {
      id: 3,
      icon: "Shield",
      title: "Expert-Approved Answers",
      description: "Every solution is reviewed and approved by senior data engineers and industry experts to ensure accuracy and best practices.",
      highlights: ["Expert validation", "Best practices", "Multiple approaches", "Performance optimization tips"]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
            <Icon name="Sparkles" size={16} className="text-primary" />
            <span className="text-sm font-medium text-primary">Why Choose DataEngineers Hub</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Everything You Need to
            <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Ace Your Interview
            </span>
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto leading-relaxed">
            Our platform combines comprehensive resources, community insights, and expert validation to give you the competitive edge in data engineering interviews.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features?.map((feature) => (
            <motion.div
              key={feature?.id}
              variants={itemVariants}
              className="group glass-card p-8 rounded-2xl hover:border-primary/30 transition-all duration-300 hover-lift"
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Icon name={feature?.icon} size={28} color="white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                {feature?.title}
              </h3>
              <p className="text-text-secondary mb-6 leading-relaxed">
                {feature?.description}
              </p>

              {/* Highlights */}
              <ul className="space-y-2">
                {feature?.highlights?.map((highlight, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm text-text-secondary">{highlight}</span>
                  </li>
                ))}
              </ul>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="glass-card p-8 rounded-2xl max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Ready to Transform Your Career?
            </h3>
            <p className="text-text-secondary mb-6">
              Join thousands of successful data engineers who started their journey with us.
            </p>
            <div className="flex items-center justify-center space-x-6">
              <div className="flex items-center space-x-2">
                <Icon name="CheckCircle" size={20} className="text-success" />
                <span className="text-sm text-text-secondary">Free to start</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={20} className="text-primary" />
                <span className="text-sm text-text-secondary">Instant access</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Trophy" size={20} className="text-warning" />
                <span className="text-sm text-text-secondary">Proven results</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;