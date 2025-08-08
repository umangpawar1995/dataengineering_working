import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import UserLogin from './pages/user-login';
import AdminDashboard from './pages/admin-dashboard';
import LandingPage from './pages/landing-page';
import Blog from './pages/blog';
import UserRegistration from './pages/user-registration';
import QuestionsPreparationHub from './pages/questions-preparation-hub';
import ContactUs from './pages/contact-us';
import BlogDetail from './pages/blog/BlogDetail';
import QuestionDetail from './pages/questions-preparation-hub/QuestionDetail';
import UserContributionPortal from './pages/user-contribution';
import ProfilePage from './pages/profile';
import { useAuth } from './contexts/AuthContext';

const AdminGuard = ({ children }) => {
  const { userProfile, user } = useAuth();
  const isAdmin = userProfile?.role === 'admin' || user?.user_metadata?.role === 'admin';
  if (!isAdmin) {
    return <NotFound />
  }
  return children;
}

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/user-login" element={<QuestionsPreparationHub />} />
        <Route path="/admin-dashboard" element={<AdminGuard><AdminDashboard /></AdminGuard>} />
        <Route path="/landing-page" element={<LandingPage />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogDetail />} />
        <Route path="/user-registration" element={<QuestionsPreparationHub />} />
        <Route path="/questions-preparation-hub" element={<QuestionsPreparationHub />} />
        <Route path="/questions/:id" element={<QuestionDetail />} />
        <Route path="/contribute" element={<UserContributionPortal />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
