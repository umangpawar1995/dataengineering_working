import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { useState } from 'react';
import AuthModal from '../../../components/ui/AuthModal';

const TechStackSection = () => {
  const techStacks = [
    {
      id: 1,
      name: "SQL",
      icon: "Database",
      description: "Master complex queries, window functions, and database optimization techniques",
      questionCount: 150,
      difficulty: "Beginner to Advanced",
      topics: ["Complex Joins", "Window Functions", "Query Optimization", "Stored Procedures"],
      color: "from-blue-500 to-blue-600"
    },
    {
      id: 2,
      name: "Python",
      icon: "Code",
      description: "Data processing, ETL pipelines, and Python libraries for data engineering",
      questionCount: 120,
      difficulty: "Intermediate to Advanced",
      topics: ["Pandas", "PySpark", "Data Processing", "ETL Pipelines"],
      color: "from-green-500 to-green-600"
    },
    {
      id: 3,
      name: "Snowflake",
      icon: "Cloud",
      description: "Cloud data warehouse architecture, optimization, and best practices",
      questionCount: 80,
      difficulty: "Intermediate to Expert",
      topics: ["Data Modeling", "Performance Tuning", "Security", "Cost Optimization"],
      color: "from-cyan-500 to-cyan-600"
    },
    {
      id: 4,
      name: "Data Warehousing",
      icon: "Server",
      description: "Design patterns, dimensional modeling, and data warehouse architecture",
      questionCount: 100,
      difficulty: "Intermediate to Advanced",
      topics: ["Star Schema", "ETL Design", "Data Modeling", "Performance"],
      color: "from-purple-500 to-purple-600"
    },
    {
      id: 5,
      name: "Apache Spark",
      icon: "Zap",
      description: "Big data processing, RDDs, DataFrames, and Spark optimization",
      questionCount: 90,
      difficulty: "Advanced",
      topics: ["RDDs", "DataFrames", "Spark SQL", "Performance Tuning"],
      color: "from-orange-500 to-orange-600"
    },
    {
      id: 6,
      name: "Apache Kafka",
      icon: "Activity",
      description: "Stream processing, event-driven architecture, and real-time data pipelines",
      questionCount: 70,
      difficulty: "Advanced",
      topics: ["Producers", "Consumers", "Stream Processing", "Kafka Connect"],
      color: "from-red-500 to-red-600"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const [authOpen, setAuthOpen] = useState(false)
  const navigate = useNavigate()
  const openTech = (stack) => {
    const key = stack.name.toLowerCase().replace(' ', '_')
    navigate(`/questions-preparation-hub?tech=${encodeURIComponent(key)}`)
  }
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
            <Icon name="Code2" size={16} className="text-primary" />
            <span className="text-sm font-medium text-primary">Popular Tech Stacks</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Master Every
            <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Technology Stack
            </span>
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto leading-relaxed">
            Comprehensive interview questions covering all major data engineering technologies. From SQL fundamentals to advanced distributed systems.
          </p>
        </motion.div>

        {/* Tech Stack Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
        >
          {techStacks?.map((stack) => (
            <motion.div
              key={stack?.id}
              variants={itemVariants}
              className="group glass-card p-6 rounded-2xl hover:border-primary/30 transition-all duration-300 hover-lift cursor-pointer"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${stack?.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <Icon name={stack?.icon} size={24} color="white" />
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-primary">{stack?.questionCount}+ Questions</div>
                  <div className="text-xs text-text-secondary">{stack?.difficulty}</div>
                </div>
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                {stack?.name}
              </h3>
              <p className="text-text-secondary mb-4 leading-relaxed text-sm">
                {stack?.description}
              </p>

              {/* Topics */}
              <div className="space-y-2 mb-6">
                <div className="text-xs font-medium text-foreground mb-2">Key Topics:</div>
                <div className="flex flex-wrap gap-1">
                  {stack?.topics?.map((topic, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 text-xs bg-muted text-text-secondary rounded-md"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="flex items-center justify-between">
                <button className="flex-1" onClick={() => openTech(stack)}>
                  <Button variant="ghost" size="sm" className="w-full justify-start">
                    <Icon name="ArrowRight" size={16} className="mr-2" />
                    Explore Questions
                  </Button>
                </button>
              </div>

              {/* Hover Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${stack?.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300 pointer-events-none`}></div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <div className="glass-card p-8 rounded-2xl max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Can't Find Your Tech Stack?
            </h3>
            <p className="text-text-secondary mb-6 max-w-2xl mx-auto">
              We're constantly adding new technologies and frameworks. Join our community to request specific topics or contribute your own questions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/questions-preparation-hub">
                <Button variant="default" iconName="Search" iconPosition="left">
                  Browse All Questions
                </Button>
              </Link>
              <button onClick={() => setAuthOpen(true)}>
                <Button variant="outline" iconName="Plus" iconPosition="left">
                  Contribute Questions
                </Button>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
      {authOpen && <AuthModal open={authOpen} initialMode="register" onClose={() => setAuthOpen(false)} />}
    </section>
  );
};

export default TechStackSection;