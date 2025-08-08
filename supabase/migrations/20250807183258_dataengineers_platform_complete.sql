-- Location: supabase/migrations/20250807183258_dataengineers_platform_complete.sql
-- Schema Analysis: Fresh project - no existing schema
-- Integration Type: Complete new platform
-- Dependencies: None - fresh start

-- 1. Extensions & Types
CREATE TYPE public.user_role AS ENUM ('user', 'admin');
CREATE TYPE public.question_status AS ENUM ('pending', 'approved', 'rejected');
CREATE TYPE public.blog_status AS ENUM ('draft', 'pending', 'published', 'archived');
CREATE TYPE public.question_difficulty AS ENUM ('beginner', 'intermediate', 'advanced');
CREATE TYPE public.tech_stack AS ENUM ('sql', 'snowflake', 'python', 'data_warehousing', 'spark', 'airflow', 'tableau', 'powerbi', 'aws', 'azure', 'gcp');

-- 2. Core User Tables
CREATE TABLE public.user_profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id),
    email TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    role public.user_role DEFAULT 'user'::public.user_role,
    bio TEXT,
    years_experience INTEGER DEFAULT 0,
    preferred_tech_stacks public.tech_stack[] DEFAULT '{}',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 3. Categories for Questions and Blogs
CREATE TABLE public.categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    description TEXT,
    tech_stack public.tech_stack NOT NULL,
    color_code TEXT DEFAULT '#6366f1',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 4. Interview Questions System
CREATE TABLE public.questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    question_text TEXT NOT NULL,
    answer_text TEXT NOT NULL,
    difficulty public.question_difficulty DEFAULT 'intermediate'::public.question_difficulty,
    tech_stack public.tech_stack NOT NULL,
    category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
    author_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    status public.question_status DEFAULT 'pending'::public.question_status,
    upvotes INTEGER DEFAULT 0,
    downvotes INTEGER DEFAULT 0,
    is_premium BOOLEAN DEFAULT false,
    approved_by UUID REFERENCES public.user_profiles(id) ON DELETE SET NULL,
    approved_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 5. Question Voting System
CREATE TABLE public.question_votes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question_id UUID REFERENCES public.questions(id) ON DELETE CASCADE,
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    vote_type TEXT CHECK (vote_type IN ('upvote', 'downvote')) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(question_id, user_id)
);

-- 6. Blog System
CREATE TABLE public.blogs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    content TEXT NOT NULL,
    excerpt TEXT,
    featured_image TEXT,
    tech_stack public.tech_stack NOT NULL,
    category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
    author_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    status public.blog_status DEFAULT 'draft'::public.blog_status,
    is_featured BOOLEAN DEFAULT false,
    read_time INTEGER DEFAULT 5,
    likes_count INTEGER DEFAULT 0,
    views_count INTEGER DEFAULT 0,
    approved_by UUID REFERENCES public.user_profiles(id) ON DELETE SET NULL,
    approved_at TIMESTAMPTZ,
    published_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 7. Blog Comments System
CREATE TABLE public.blog_comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    blog_id UUID REFERENCES public.blogs(id) ON DELETE CASCADE,
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    parent_comment_id UUID REFERENCES public.blog_comments(id) ON DELETE CASCADE,
    is_approved BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 8. Blog Likes System
CREATE TABLE public.blog_likes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    blog_id UUID REFERENCES public.blogs(id) ON DELETE CASCADE,
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(blog_id, user_id)
);

-- 9. Contact Form Submissions
CREATE TABLE public.contact_submissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    submission_type TEXT CHECK (submission_type IN ('contact', 'feedback')) DEFAULT 'contact',
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE SET NULL,
    is_resolved BOOLEAN DEFAULT false,
    admin_notes TEXT,
    resolved_by UUID REFERENCES public.user_profiles(id) ON DELETE SET NULL,
    resolved_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 10. Question View Tracking (for analytics)
CREATE TABLE public.question_views (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question_id UUID REFERENCES public.questions(id) ON DELETE CASCADE,
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE SET NULL,
    ip_address INET,
    viewed_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 11. Essential Indexes
CREATE INDEX idx_user_profiles_email ON public.user_profiles(email);
CREATE INDEX idx_user_profiles_role ON public.user_profiles(role);
CREATE INDEX idx_categories_tech_stack ON public.categories(tech_stack);
CREATE INDEX idx_questions_tech_stack ON public.questions(tech_stack);
CREATE INDEX idx_questions_status ON public.questions(status);
CREATE INDEX idx_questions_difficulty ON public.questions(difficulty);
CREATE INDEX idx_questions_author_id ON public.questions(author_id);
CREATE INDEX idx_questions_category_id ON public.questions(category_id);
CREATE INDEX idx_question_votes_question_id ON public.question_votes(question_id);
CREATE INDEX idx_question_votes_user_id ON public.question_votes(user_id);
CREATE INDEX idx_blogs_tech_stack ON public.blogs(tech_stack);
CREATE INDEX idx_blogs_status ON public.blogs(status);
CREATE INDEX idx_blogs_author_id ON public.blogs(author_id);
CREATE INDEX idx_blogs_published_at ON public.blogs(published_at);
CREATE INDEX idx_blog_comments_blog_id ON public.blog_comments(blog_id);
CREATE INDEX idx_blog_comments_user_id ON public.blog_comments(user_id);
CREATE INDEX idx_blog_likes_blog_id ON public.blog_likes(blog_id);
CREATE INDEX idx_contact_submissions_resolved ON public.contact_submissions(is_resolved);
CREATE INDEX idx_question_views_question_id ON public.question_views(question_id);

-- 12. Enable RLS on all tables
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_votes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_views ENABLE ROW LEVEL SECURITY;

-- 13. Helper Functions (MUST BE BEFORE RLS POLICIES)
CREATE OR REPLACE FUNCTION public.is_admin_from_auth()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
SELECT EXISTS (
    SELECT 1 FROM auth.users au
    WHERE au.id = auth.uid() 
    AND (au.raw_user_meta_data->>'role' = 'admin' 
         OR au.raw_app_meta_data->>'role' = 'admin')
)
$$;

CREATE OR REPLACE FUNCTION public.has_user_role(required_role TEXT)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
SELECT EXISTS (
    SELECT 1 FROM public.user_profiles up
    WHERE up.id = auth.uid() AND up.role::TEXT = required_role
)
$$;

-- 14. RLS Policies

-- Pattern 1: Core User Tables (user_profiles)
CREATE POLICY "users_manage_own_user_profiles"
ON public.user_profiles
FOR ALL
TO authenticated
USING (id = auth.uid())
WITH CHECK (id = auth.uid());

-- Admin access to all user profiles
CREATE POLICY "admin_full_access_user_profiles"
ON public.user_profiles
FOR ALL
TO authenticated
USING (public.is_admin_from_auth())
WITH CHECK (public.is_admin_from_auth());

-- Pattern 4: Public Read, Private Write (categories)
CREATE POLICY "public_can_read_categories"
ON public.categories
FOR SELECT
TO public
USING (true);

CREATE POLICY "admin_manage_categories"
ON public.categories
FOR ALL
TO authenticated
USING (public.has_user_role('admin'))
WITH CHECK (public.has_user_role('admin'));

-- Questions policies
CREATE POLICY "public_can_read_approved_questions"
ON public.questions
FOR SELECT
TO public
USING (status = 'approved'::public.question_status);

CREATE POLICY "users_manage_own_questions"
ON public.questions
FOR ALL
TO authenticated
USING (author_id = auth.uid())
WITH CHECK (author_id = auth.uid());

CREATE POLICY "admin_full_access_questions"
ON public.questions
FOR ALL
TO authenticated
USING (public.has_user_role('admin'))
WITH CHECK (public.has_user_role('admin'));

-- Question votes policies
CREATE POLICY "users_manage_own_question_votes"
ON public.question_votes
FOR ALL
TO authenticated
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

-- Blog policies
CREATE POLICY "public_can_read_published_blogs"
ON public.blogs
FOR SELECT
TO public
USING (status = 'published'::public.blog_status);

CREATE POLICY "users_manage_own_blogs"
ON public.blogs
FOR ALL
TO authenticated
USING (author_id = auth.uid())
WITH CHECK (author_id = auth.uid());

CREATE POLICY "admin_full_access_blogs"
ON public.blogs
FOR ALL
TO authenticated
USING (public.has_user_role('admin'))
WITH CHECK (public.has_user_role('admin'));

-- Blog comments policies
CREATE POLICY "public_can_read_approved_comments"
ON public.blog_comments
FOR SELECT
TO public
USING (is_approved = true);

CREATE POLICY "users_manage_own_blog_comments"
ON public.blog_comments
FOR ALL
TO authenticated
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

CREATE POLICY "admin_manage_all_comments"
ON public.blog_comments
FOR ALL
TO authenticated
USING (public.has_user_role('admin'))
WITH CHECK (public.has_user_role('admin'));

-- Blog likes policies
CREATE POLICY "users_manage_own_blog_likes"
ON public.blog_likes
FOR ALL
TO authenticated
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

-- Contact submissions policies
CREATE POLICY "users_view_own_contact_submissions"
ON public.contact_submissions
FOR SELECT
TO authenticated
USING (user_id = auth.uid());

CREATE POLICY "users_create_contact_submissions"
ON public.contact_submissions
FOR INSERT
TO public
WITH CHECK (true);

CREATE POLICY "admin_manage_contact_submissions"
ON public.contact_submissions
FOR ALL
TO authenticated
USING (public.has_user_role('admin'))
WITH CHECK (public.has_user_role('admin'));

-- Question views policies
CREATE POLICY "question_views_insert_only"
ON public.question_views
FOR INSERT
TO public
WITH CHECK (true);

CREATE POLICY "admin_view_question_analytics"
ON public.question_views
FOR SELECT
TO authenticated
USING (public.has_user_role('admin'));

-- 15. Triggers and Functions
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
SECURITY DEFINER
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO public.user_profiles (id, email, full_name, role)
  VALUES (
    NEW.id, 
    NEW.email, 
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    COALESCE(NEW.raw_user_meta_data->>'role', 'user')::public.user_role
  );
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update question votes count
CREATE OR REPLACE FUNCTION public.update_question_votes_count()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF NEW.vote_type = 'upvote' THEN
      UPDATE public.questions SET upvotes = upvotes + 1 WHERE id = NEW.question_id;
    ELSE
      UPDATE public.questions SET downvotes = downvotes + 1 WHERE id = NEW.question_id;
    END IF;
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    IF OLD.vote_type = 'upvote' THEN
      UPDATE public.questions SET upvotes = upvotes - 1 WHERE id = OLD.question_id;
    ELSE
      UPDATE public.questions SET downvotes = downvotes - 1 WHERE id = OLD.question_id;
    END IF;
    RETURN OLD;
  ELSIF TG_OP = 'UPDATE' THEN
    IF OLD.vote_type != NEW.vote_type THEN
      IF OLD.vote_type = 'upvote' THEN
        UPDATE public.questions SET upvotes = upvotes - 1, downvotes = downvotes + 1 WHERE id = NEW.question_id;
      ELSE
        UPDATE public.questions SET downvotes = downvotes - 1, upvotes = upvotes + 1 WHERE id = NEW.question_id;
      END IF;
    END IF;
    RETURN NEW;
  END IF;
END;
$$;

CREATE TRIGGER question_votes_count_trigger
  AFTER INSERT OR UPDATE OR DELETE ON public.question_votes
  FOR EACH ROW EXECUTE FUNCTION public.update_question_votes_count();

-- Function to update blog likes count
CREATE OR REPLACE FUNCTION public.update_blog_likes_count()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE public.blogs SET likes_count = likes_count + 1 WHERE id = NEW.blog_id;
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE public.blogs SET likes_count = likes_count - 1 WHERE id = OLD.blog_id;
    RETURN OLD;
  END IF;
END;
$$;

CREATE TRIGGER blog_likes_count_trigger
  AFTER INSERT OR DELETE ON public.blog_likes
  FOR EACH ROW EXECUTE FUNCTION public.update_blog_likes_count();

-- 16. Mock Data
DO $$
DECLARE
    admin_uuid UUID := gen_random_uuid();
    user_uuid UUID := gen_random_uuid();
    sql_category_id UUID := gen_random_uuid();
    python_category_id UUID := gen_random_uuid();
    snowflake_category_id UUID := gen_random_uuid();
    question1_id UUID := gen_random_uuid();
    question2_id UUID := gen_random_uuid();
    question3_id UUID := gen_random_uuid();
    blog1_id UUID := gen_random_uuid();
    blog2_id UUID := gen_random_uuid();
BEGIN
    -- Create auth users with complete field structure
    INSERT INTO auth.users (
        id, instance_id, aud, role, email, encrypted_password, email_confirmed_at,
        created_at, updated_at, raw_user_meta_data, raw_app_meta_data,
        is_sso_user, is_anonymous, confirmation_token, confirmation_sent_at,
        recovery_token, recovery_sent_at, email_change_token_new, email_change,
        email_change_sent_at, email_change_token_current, email_change_confirm_status,
        reauthentication_token, reauthentication_sent_at, phone, phone_change,
        phone_change_token, phone_change_sent_at
    ) VALUES
        (admin_uuid, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'admin@dataengineershub.com', crypt('admin123', gen_salt('bf', 10)), now(), now(), now(),
         '{"full_name": "Admin User", "role": "admin"}'::jsonb, '{"provider": "email", "providers": ["email"]}'::jsonb,
         false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null),
        (user_uuid, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'user@dataengineershub.com', crypt('user123', gen_salt('bf', 10)), now(), now(), now(),
         '{"full_name": "John Data Engineer", "role": "user"}'::jsonb, '{"provider": "email", "providers": ["email"]}'::jsonb,
         false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null);

    -- Insert categories
    INSERT INTO public.categories (id, name, description, tech_stack, color_code) VALUES
        (sql_category_id, 'SQL Fundamentals', 'Basic to advanced SQL interview questions', 'sql'::public.tech_stack, '#3b82f6'),
        (python_category_id, 'Python for Data', 'Python programming questions for data engineers', 'python'::public.tech_stack, '#10b981'),
        (snowflake_category_id, 'Snowflake Cloud', 'Snowflake data warehouse questions', 'snowflake'::public.tech_stack, '#06b6d4');

    -- Insert approved questions
    INSERT INTO public.questions (id, title, question_text, answer_text, difficulty, tech_stack, category_id, author_id, status, upvotes, downvotes) VALUES
        (question1_id, 'What is the difference between INNER JOIN and LEFT JOIN?', 
         'Explain the difference between INNER JOIN and LEFT JOIN in SQL with examples.',
         'INNER JOIN returns only matching rows from both tables, while LEFT JOIN returns all rows from the left table and matching rows from the right table. If no match is found, NULL values are returned for right table columns. Example: SELECT * FROM users u INNER JOIN orders o ON u.id = o.user_id; vs SELECT * FROM users u LEFT JOIN orders o ON u.id = o.user_id;',
         'beginner'::public.question_difficulty, 'sql'::public.tech_stack, sql_category_id, admin_uuid, 'approved'::public.question_status, 15, 2),
        
        (question2_id, 'How do you handle missing values in pandas DataFrame?',
         'What are the different methods to handle missing values in a pandas DataFrame?',
         'Several methods: 1) dropna() - removes rows/columns with NaN values, 2) fillna() - fills NaN with specific value or method (forward fill, backward fill, mean, etc.), 3) interpolate() - fills using interpolation, 4) isnull() and notnull() for detecting missing values. Example: df.fillna(df.mean()) fills with column mean.',
         'intermediate'::public.question_difficulty, 'python'::public.tech_stack, python_category_id, admin_uuid, 'approved'::public.question_status, 23, 1),
        
        (question3_id, 'What are Snowflake virtual warehouses?',
         'Explain Snowflake virtual warehouses and their scaling capabilities.',
         'Virtual warehouses are compute clusters in Snowflake that execute queries and DML operations. They can be resized (scaled up/down) and auto-suspended when not in use. Multi-cluster warehouses can scale out by adding clusters. Sizes range from X-Small to 6X-Large, with each size doubling the compute power. They are independent of storage, enabling separate scaling.',
         'intermediate'::public.question_difficulty, 'snowflake'::public.tech_stack, snowflake_category_id, admin_uuid, 'approved'::public.question_status, 18, 0);

    -- Insert sample blogs
    INSERT INTO public.blogs (id, title, slug, content, excerpt, tech_stack, category_id, author_id, status, is_featured, read_time, likes_count, views_count, published_at) VALUES
        (blog1_id, 'Getting Started with Modern Data Stack', 'getting-started-modern-data-stack',
         'The modern data stack has revolutionized how we handle data engineering. In this comprehensive guide, we will explore the key components including cloud data warehouses, ETL tools, and analytics platforms. We will cover Snowflake, dbt, Airflow, and Tableau integration patterns.',
         'Learn about the modern data stack components and how they work together to create scalable data pipelines.',
         'data_warehousing'::public.tech_stack, sql_category_id, admin_uuid, 'published'::public.blog_status, true, 8, 45, 234, now() - interval '2 days'),
        
        (blog2_id, 'Python Best Practices for Data Engineers', 'python-best-practices-data-engineers',
         'Python is the lingua franca of data engineering. This article covers essential best practices including code structure, error handling, testing, and performance optimization for data pipelines. We will explore pandas optimization, memory management, and parallel processing techniques.',
         'Essential Python best practices every data engineer should know for building robust data pipelines.',
         'python'::public.tech_stack, python_category_id, admin_uuid, 'published'::public.blog_status, false, 12, 67, 456, now() - interval '1 day');

    -- Insert sample blog comments
    INSERT INTO public.blog_comments (blog_id, user_id, content) VALUES
        (blog1_id, user_uuid, 'Great article! The modern data stack explanation was very clear.'),
        (blog2_id, user_uuid, 'Thanks for the Python tips. The memory optimization section was particularly helpful.');

    -- Insert sample contact submissions
    INSERT INTO public.contact_submissions (name, email, subject, message, submission_type) VALUES
        ('Sarah Johnson', 'sarah@example.com', 'Feature Request', 'Would love to see more Apache Spark questions on the platform!', 'feedback'),
        ('Mike Chen', 'mike@example.com', 'General Inquiry', 'How can I contribute questions to the platform?', 'contact');

EXCEPTION
    WHEN foreign_key_violation THEN
        RAISE NOTICE 'Foreign key error: %', SQLERRM;
    WHEN unique_violation THEN
        RAISE NOTICE 'Unique constraint error: %', SQLERRM;
    WHEN OTHERS THEN
        RAISE NOTICE 'Unexpected error: %', SQLERRM;
END $$;