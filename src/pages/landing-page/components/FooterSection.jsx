import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const FooterSection = () => {
  const currentYear = new Date()?.getFullYear();

  const footerSections = [
    {
      title: "Platform",
      links: [
        { label: "Questions Hub", path: "/questions-preparation-hub" },
        { label: "Blog", path: "/blog" },
        { label: "Community", path: "/questions-preparation-hub" },
        { label: "Success Stories", path: "/blog" }
      ]
    },
    {
      title: "Tech Stacks",
      links: [
        { label: "SQL Questions", path: "/questions-preparation-hub" },
        { label: "Python Questions", path: "/questions-preparation-hub" },
        { label: "Snowflake Questions", path: "/questions-preparation-hub" },
        { label: "Data Warehousing", path: "/questions-preparation-hub" }
      ]
    },
    {
      title: "Resources",
      links: [
        { label: "Interview Tips", path: "/blog" },
        { label: "Career Guide", path: "/blog" },
        { label: "Salary Insights", path: "/blog" },
        { label: "Company Reviews", path: "/blog" }
      ]
    },
    {
      title: "Support",
      links: [
        { label: "Help Center", path: "/contact" },
        { label: "Contact Us", path: "/contact" },
        { label: "Feature Requests", path: "/contact" },
        { label: "Bug Reports", path: "/contact" }
      ]
    }
  ];

  const socialLinks = [
    { name: "Twitter", icon: "Twitter", url: "https://twitter.com/dataengineershub" },
    { name: "LinkedIn", icon: "Linkedin", url: "https://linkedin.com/company/dataengineershub" },
    { name: "GitHub", icon: "Github", url: "https://github.com/dataengineershub" },
    { name: "Discord", icon: "MessageCircle", url: "https://discord.gg/dataengineers" }
  ];

  return (
    <footer className="bg-gradient-to-b from-background to-muted/20 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid lg:grid-cols-6 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <Link to="/landing-page" className="flex items-center space-x-2 mb-6">
                <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg">
                  <Icon name="Database" size={24} color="white" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-bold text-foreground leading-tight">
                    DataEngineers
                  </span>
                  <span className="text-sm font-medium text-primary leading-tight">
                    Hub
                  </span>
                </div>
              </Link>
              
              <p className="text-text-secondary mb-6 leading-relaxed max-w-md">
                The ultimate platform for data engineering interview preparation. Join thousands of engineers who've landed their dream jobs with our comprehensive question bank and community insights.
              </p>

              {/* Social Links */}
              <div className="flex items-center space-x-4">
                {socialLinks?.map((social) => (
                  <a
                    key={social?.name}
                    href={social?.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-muted hover:bg-primary/10 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 group"
                    aria-label={`Follow us on ${social?.name}`}
                  >
                    <Icon 
                      name={social?.icon} 
                      size={18} 
                      className="text-text-secondary group-hover:text-primary transition-colors duration-300" 
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* Footer Links */}
            {footerSections?.map((section) => (
              <div key={section?.title}>
                <h3 className="font-semibold text-foreground mb-4">{section?.title}</h3>
                <ul className="space-y-3">
                  {section?.links?.map((link) => (
                    <li key={link?.label}>
                      <Link
                        to={link?.path}
                        className="text-text-secondary hover:text-primary transition-colors duration-300 text-sm"
                      >
                        {link?.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter CTA */}
        <div className="py-8 border-t border-border">
          <div className="glass-card p-6 rounded-xl">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-center md:text-left">
                <h3 className="font-semibold text-foreground mb-2">
                  Stay ahead in your data engineering career
                </h3>
                <p className="text-sm text-text-secondary">
                  Get weekly interview questions and industry insights delivered to your inbox.
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-sm text-text-secondary">
                  <Icon name="Users" size={16} className="text-primary" />
                  <span>15,000+ subscribers</span>
                </div>
                <Link to="#newsletter">
                  <button className="px-6 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg hover:from-primary/90 hover:to-secondary/90 transition-all duration-300 text-sm font-medium">
                    Subscribe Free
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-6 text-sm text-text-secondary">
              <span>© {currentYear} DataEngineers Hub. All rights reserved.</span>
              <div className="hidden md:flex items-center space-x-4">
                <Link to="/privacy" className="hover:text-primary transition-colors duration-300">
                  Privacy Policy
                </Link>
                <Link to="/terms" className="hover:text-primary transition-colors duration-300">
                  Terms of Service
                </Link>
                <Link to="/cookies" className="hover:text-primary transition-colors duration-300">
                  Cookie Policy
                </Link>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              {/* Trust Badges */}
              <div className="flex items-center space-x-2 text-sm text-text-secondary">
                <Icon name="Shield" size={16} className="text-success" />
                <span>SSL Secured</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-text-secondary">
                <Icon name="Star" size={16} className="text-warning fill-current" />
                <span>4.9/5 Rating</span>
              </div>
            </div>
          </div>

          {/* Mobile Links */}
          <div className="md:hidden mt-4 pt-4 border-t border-border">
            <div className="flex items-center justify-center space-x-6 text-sm text-text-secondary">
              <Link to="/privacy" className="hover:text-primary transition-colors duration-300">
                Privacy
              </Link>
              <Link to="/terms" className="hover:text-primary transition-colors duration-300">
                Terms
              </Link>
              <Link to="/cookies" className="hover:text-primary transition-colors duration-300">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;