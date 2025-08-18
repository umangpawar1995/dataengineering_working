import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import { adminService } from '../../services/adminService';
import { questionService } from '../../services/questionService';
import { blogService } from '../../services/blogService';

 import MetricsCard from'./components/MetricsCard';
 import ActivityChart from'./components/ActivityChart';
 import PendingApprovalCard from'./components/PendingApprovalCard';
 import UserManagementTable from'./components/UserManagementTable';
 import BulkUploadSection from'./components/BulkUploadSection';
 import QuickActions from'./components/QuickActions';
import SystemHealthPanel from'./components/SystemHealthPanel';
import SettingsPanel from './components/SettingsPanel';
import NotificationPanel from './components/NotificationPanel';
import AdminNavigation from '../../components/ui/AdminNavigation';
import ContentTable from './components/ContentTable';
import ContentFilters from './components/ContentFilters';
import AddQuestionModal from './components/AddQuestionModal';
import ModerationPreviewModal from './components/ModerationPreviewModal';
import UserQuestionsAdmin from './components/UserQuestionsAdmin';

const AdminDashboard = () => {
  const { user, userProfile, loading: authLoading } = useAuth()
  const [stats, setStats] = useState(null)
  const [pendingContent, setPendingContent] = useState({
    questions: [],
    blogs: [],
    comments: []
  })
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [qFilters, setQFilters] = useState({ search: '', techStack: 'all', status: 'all' })
  const [bFilters, setBFilters] = useState({ search: '', techStack: 'all', status: 'all' })
  const [questions, setQuestions] = useState([])
  const [blogs, setBlogs] = useState([])
  const [techAnalytics, setTechAnalytics] = useState({ q: [], b: [] })
  const [showAddQuestion, setShowAddQuestion] = useState(false)
  const [preview, setPreview] = useState({ open: false, type: null, item: null })

  useEffect(() => {
    if (!authLoading && userProfile) {
      if (userProfile.role !== 'admin') {
        setError('Access denied. Admin privileges required.')
        return
      }
      loadDashboardData()
      // wire logout from sidebar
      const handler = async () => {
        try { await adminSignOut() } catch(_) {}
      }
      window.addEventListener('admin-signout', handler)
      return () => window.removeEventListener('admin-signout', handler)
    }
  }, [authLoading, userProfile])

  const loadDashboardData = async () => {
    try {
      setLoading(true)
      const [
        dashboardStats,
        moderationQueue,
        allUsers
      ] = await Promise.all([
        adminService.getDashboardStats(),
        adminService.getModerationQueue(),
        adminService.getAllUsers()
      ])

      setStats(dashboardStats)
      setPendingContent(moderationQueue)
      setUsers(allUsers)
      // analytics by tech
      adminService.getCountsByTech().then(({ qCounts, bCounts }) => {
        const techs = ['sql','python','snowflake','data_warehousing','spark','airflow']
        setTechAnalytics({
          q: techs.map(t => ({ name: t.replace('_',' '), value: qCounts[t] || 0 })),
          b: techs.map(t => ({ name: t.replace('_',' '), value: bCounts[t] || 0 }))
        })
      })
    } catch (err) {
      setError('Failed to load dashboard data. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const adminSignOut = async () => {
    try { await import('../../contexts/AuthContext').then(({ useAuth }) => {}) } catch (_) {}
    // fallback: redirect to home; header signOut handles session elsewhere
    window.location.href = '/'
  }

  const handleApproveQuestion = async (questionId) => {
    try {
      await questionService.moderateQuestion(questionId, 'approve')
      loadDashboardData() // Refresh data
    } catch (err) {
      setError('Failed to approve question.')
    }
  }

  const handleRejectQuestion = async (questionId) => {
    try {
      await questionService.moderateQuestion(questionId, 'reject')
      loadDashboardData() // Refresh data
    } catch (err) {
      setError('Failed to reject question.')
    }
  }

  const handleApproveBlog = async (blogId) => {
    try {
      await blogService.moderateBlog(blogId, 'approve')
      loadDashboardData() // Refresh data
    } catch (err) {
      setError('Failed to approve blog.')
    }
  }

  const handleRejectBlog = async (blogId) => {
    try {
      await blogService.moderateBlog(blogId, 'reject')
      loadDashboardData() // Refresh data
    } catch (err) {
      setError('Failed to reject blog.')
    }
  }

  // Content loaders & actions
  const loadQuestionsAdmin = async () => {
    const data = await adminService.getAllQuestions(qFilters)
    setQuestions(data)
  }
  const loadBlogsAdmin = async () => {
    const data = await adminService.getAllBlogs(bFilters)
    setBlogs(data)
  }

  useEffect(() => { if (activeTab === 'questions') loadQuestionsAdmin() }, [activeTab, qFilters])
  useEffect(() => { if (activeTab === 'blog') loadBlogsAdmin() }, [activeTab, bFilters])

  const handleQToggle = async (item, makeVisible) => { await adminService.toggleQuestionVisibility(item.id, makeVisible); loadQuestionsAdmin() }
  const handleBToggle = async (item, makeVisible) => { await adminService.toggleBlogVisibility(item.id, makeVisible); loadBlogsAdmin() }
  const handleQDelete = async (item) => { await adminService.deleteQuestion(item.id); loadQuestionsAdmin() }
  const handleBDelete = async (item) => { await adminService.deleteBlog(item.id); loadBlogsAdmin() }

  const handleUserUpdate = async (userId, updates) => {
    try {
      await adminService.updateUser(userId, updates)
      loadDashboardData() // Refresh data
    } catch (err) {
      setError('Failed to update user.')
    }
  }

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600 mx-auto"></div>
          <p className="text-white mt-4">Loading admin dashboard...</p>
        </div>
      </div>
    )
  }

  if (error || !userProfile || userProfile.role !== 'admin') {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-400 text-6xl mb-4">🚫</div>
          <h1 className="text-2xl font-bold text-white mb-2">Access Denied</h1>
          <p className="text-gray-400 mb-6">
            {error || 'You need admin privileges to access this page.'}
          </p>
          <button
            onClick={() => window.history.back()}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
          <p className="text-gray-400">
            Welcome back, {userProfile?.full_name}. Manage your platform from here.
          </p>
        </motion.div>

        {/* Navigation */}
        <AdminNavigation activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Dashboard Content */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Metrics Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              <MetricsCard
                title="Total Users"
                value={stats?.totalUsers || 0}
                change={`+${stats?.newUsersThisMonth || 0} this month`}
                icon="👥"
                color="blue"
              />
              <MetricsCard
                title="Questions"
                value={stats?.approvedQuestions || 0}
                change={`${stats?.pendingQuestions || 0} pending`}
                icon="❓"
                color="green"
              />
              <MetricsCard
                title="Blog Posts"
                value={stats?.publishedBlogs || 0}
                change={`${stats?.pendingBlogs || 0} pending`}
                icon="📝"
                color="purple"
              />
              <MetricsCard
                title="Contact Forms"
                value={stats?.totalContacts || 0}
                change={`${stats?.unresolvedContacts || 0} unresolved`}
                icon="📧"
                color="orange"
              />
            </motion.div>

            {/* Activity Chart */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ActivityChart title="Questions by Tech" type="bar" data={techAnalytics.q} />
                <ActivityChart title="Blogs by Tech" type="bar" data={techAnalytics.b} />
              </div>
            </motion.div>

            {/* Quick Actions & System Health */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <QuickActions onAction={(id) => {
                  switch (id) {
                    case 'add_question':
                      setShowAddQuestion(true);
                      break;
                    case 'bulk_upload':
                      setActiveTab('bulk-upload');
                      break;
                    case 'manage_users':
                      setActiveTab('users');
                      break;
                    case 'content_review':
                      setActiveTab('moderation');
                      break;
                    case 'analytics':
                      setActiveTab('dashboard');
                      break;
                    case 'settings':
                      setActiveTab('settings');
                      break;
                    default:
                      break;
                  }
                }} />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <SystemHealthPanel />
              </motion.div>
            </div>
          </div>
        )}

        {activeTab === 'user-questions' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h2 className="text-xl text-white font-semibold mb-4">User Questions</h2>
            <UserQuestionsAdmin />
          </motion.div>
        )}

        {/* Content Moderation */}
        {activeTab === 'moderation' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Pending Questions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-xl font-bold text-white mb-4">Pending Questions ({pendingContent?.questions?.length || 0})</h2>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {pendingContent?.questions?.map((question) => (
                    <PendingApprovalCard
                      key={question.id}
                      type="question"
                      item={question}
                      onApprove={handleApproveQuestion}
                      onReject={handleRejectQuestion}
                      onView={(t, q) => setPreview({ open: true, type: 'question', item: q })}
                    />
                  ))}
                  {pendingContent?.questions?.length === 0 && (
                    <p className="text-gray-400 text-center py-8">No pending questions</p>
                  )}
                </div>
              </motion.div>

              {/* Pending Blogs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <h2 className="text-xl font-bold text-white mb-4">Pending Blogs ({pendingContent?.blogs?.length || 0})</h2>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {pendingContent?.blogs?.map((blog) => (
                    <PendingApprovalCard
                      key={blog.id}
                      type="blog"
                      item={blog}
                      onApprove={handleApproveBlog}
                      onReject={handleRejectBlog}
                      onView={(t, b) => setPreview({ open: true, type: 'blog', item: b })}
                    />
                  ))}
                  {pendingContent?.blogs?.length === 0 && (
                    <p className="text-gray-400 text-center py-8">No pending blogs</p>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        )}

        {/* Questions Management */}
        {activeTab === 'questions' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white">Manage Questions</h2>
            <ContentFilters filters={qFilters} onChange={(f) => setQFilters(prev => ({ ...prev, ...f }))} showDifficulty />
            <ContentTable
              type="question"
              items={questions}
              onEdit={() => {}}
              onDelete={handleQDelete}
              onToggleVisibility={handleQToggle}
            />
          </div>
        )}

        {/* Blogs Management */}
        {activeTab === 'blog' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white">Manage Blogs</h2>
            <ContentFilters filters={bFilters} onChange={(f) => setBFilters(prev => ({ ...prev, ...f }))} />
            <ContentTable
              type="blog"
              items={blogs}
              onEdit={() => {}}
              onDelete={handleBDelete}
              onToggleVisibility={handleBToggle}
            />
          </div>
        )}

        {/* User Management */}
        {activeTab === 'users' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <UserManagementTable
              users={users}
              onUserUpdate={handleUserUpdate}
            />
          </motion.div>
        )}

        {/* Bulk Upload */}
        {activeTab === 'bulk-upload' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <BulkUploadSection onUploadComplete={loadDashboardData} />
          </motion.div>
        )}

        {/* Settings */}
        {activeTab === 'settings' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <SettingsPanel />
          </motion.div>
        )}

        {/* Notifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8"
        >
          <NotificationPanel />
        </motion.div>

        {/* Add Question Modal */}
        {showAddQuestion && (
          <AddQuestionModal open={showAddQuestion} onClose={() => setShowAddQuestion(false)} onCreated={() => { setShowAddQuestion(false); loadQuestionsAdmin(); }} />)
        }
        <ModerationPreviewModal open={preview.open} type={preview.type} item={preview.item} onClose={() => setPreview({ open: false, type: null, item: null })} />
      </div>
    </div>
  )
}

export default AdminDashboard