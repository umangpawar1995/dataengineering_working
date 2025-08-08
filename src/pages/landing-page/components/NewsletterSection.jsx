import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = async (e) => {
    e?.preventDefault();
    if (!email) return;

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubscribed(true);
      setIsLoading(false);
      setEmail('');
    }, 1500);
  };

  const benefits = [
    {
      icon: "Mail",
      title: "Weekly Question Digest",
      description: "Get 5 new interview questions delivered to your inbox every week"
    },
    {
      icon: "TrendingUp",
      title: "Industry Insights",
      description: "Stay updated with the latest trends in data engineering and tech hiring"
    },
    {
      icon: "Users",
      title: "Community Highlights",
      description: "Success stories, tips, and insights from our community members"
    },
    {
      icon: "Zap",
      title: "Exclusive Content",
      description: "Early access to new features, courses, and premium content"
    }
  ];

  if (isSubscribed) {
    return (
      <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="glass-card p-12 rounded-3xl"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-success to-success/80 rounded-full flex items-center justify-center mx-auto mb-6">
              <Icon name="CheckCircle" size={40} color="white" />
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Welcome to the Community! 🎉
            </h2>
            <p className="text-lg text-text-secondary mb-8">
              Thank you for subscribing! You'll receive your first weekly digest with 5 curated interview questions this Sunday.
            </p>
            <div className="flex items-center justify-center space-x-6 text-sm text-text-secondary">
              <div className="flex items-center space-x-2">
                <Icon name="Shield" size={16} className="text-success" />
                <span>No spam, ever</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={16} className="text-primary" />
                <span>Weekly delivery</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="X" size={16} className="text-text-secondary" />
                <span>Unsubscribe anytime</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
              <Icon name="Mail" size={16} className="text-primary" />
              <span className="text-sm font-medium text-primary">Stay Updated</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Never Miss a
              <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                New Question
              </span>
            </h2>
            
            <p className="text-lg text-text-secondary mb-8 leading-relaxed">
              Join 15,000+ data engineers who receive our weekly digest with the latest interview questions, industry insights, and community success stories.
            </p>

            {/* Newsletter Form */}
            <form onSubmit={handleSubscribe} className="mb-8">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e?.target?.value)}
                    required
                    className="h-12"
                  />
                </div>
                <Button
                  type="submit"
                  variant="default"
                  size="lg"
                  loading={isLoading}
                  iconName="ArrowRight"
                  iconPosition="right"
                  className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 h-12 px-8"
                >
                  Subscribe Free
                </Button>
              </div>
            </form>

            {/* Trust Indicators */}
            <div className="flex items-center space-x-6 text-sm text-text-secondary">
              <div className="flex items-center space-x-2">
                <Icon name="Shield" size={16} className="text-success" />
                <span>No spam, ever</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Users" size={16} className="text-primary" />
                <span>15,000+ subscribers</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="X" size={16} className="text-text-secondary" />
                <span>Unsubscribe anytime</span>
              </div>
            </div>
          </motion.div>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {benefits?.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-start space-x-4 glass-card p-6 rounded-xl hover:border-primary/30 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name={benefit?.icon} size={20} color="white" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">{benefit?.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{benefit?.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="glass-card p-8 rounded-2xl max-w-4xl mx-auto">
            <h3 className="text-xl font-bold text-foreground mb-6">
              What Our Subscribers Say
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-2">4.9★</div>
                <div className="text-sm text-text-secondary">Newsletter Rating</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-2">92%</div>
                <div className="text-sm text-text-secondary">Open Rate</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-2">15K+</div>
                <div className="text-sm text-text-secondary">Active Subscribers</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;