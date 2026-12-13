
-- =====================================================
-- YOGA STUDIO DATABASE
-- Migration: 001_initial_schema
-- =====================================================

-- 1. CLASSES
CREATE TABLE public.classes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    name TEXT NOT NULL,
    description TEXT,

    duration_minutes INTEGER NOT NULL
        CHECK (duration_minutes > 0),

    category TEXT NOT NULL,

    level TEXT NOT NULL
        CHECK (level IN (
            'Beginner',
            'Intermediate',
            'Advanced'
        )),

    art_key TEXT,

    is_active BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- 2. INSTRUCTORS
CREATE TABLE public.instructors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    name TEXT NOT NULL,
    bio TEXT,
    image_url TEXT,

    is_active BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- 3. PRICING PACKAGES
CREATE TABLE public.pricing_packages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    name TEXT NOT NULL,
    description TEXT,

    price NUMERIC(10,2) NOT NULL
        CHECK (price >= 0),

    currency TEXT NOT NULL DEFAULT 'MYR',

    billing_interval TEXT NOT NULL
        CHECK (billing_interval IN (
            'one_time',
            'monthly'
        )),

    class_credits INTEGER,

    is_unlimited BOOLEAN NOT NULL DEFAULT FALSE,

    validity_days INTEGER,

    rollover_credits INTEGER NOT NULL DEFAULT 0
        CHECK (rollover_credits >= 0),

    features TEXT[] NOT NULL DEFAULT '{}',

    cta_text TEXT,

    is_featured BOOLEAN NOT NULL DEFAULT FALSE,

    is_active BOOLEAN NOT NULL DEFAULT TRUE,

    display_order INTEGER NOT NULL DEFAULT 0,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT pricing_credit_rules CHECK (
        (is_unlimited = TRUE AND class_credits IS NULL)
        OR
        (
            is_unlimited = FALSE
            AND class_credits IS NOT NULL
            AND class_credits > 0
        )
    ),

    CONSTRAINT pricing_validity_rules CHECK (
        (
            billing_interval = 'one_time'
            AND (validity_days IS NULL OR validity_days > 0)
        )
        OR
        (
            billing_interval = 'monthly'
            AND validity_days IS NULL
        )
    )
);


-- 4. WEEKLY SCHEDULE
CREATE TABLE public.weekly_schedule (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    class_id UUID NOT NULL
        REFERENCES public.classes(id),

    instructor_id UUID NOT NULL
        REFERENCES public.instructors(id),

    day_of_week SMALLINT NOT NULL
        CHECK (day_of_week BETWEEN 1 AND 7),

    start_time TIME NOT NULL,

    duration_override INTEGER
        CHECK (
            duration_override IS NULL
            OR duration_override > 0
        ),

    color TEXT,

    is_active BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- 5. CLASS SESSIONS
CREATE TABLE public.class_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    class_id UUID NOT NULL
        REFERENCES public.classes(id),

    instructor_id UUID NOT NULL
        REFERENCES public.instructors(id),

    source_schedule_id UUID
        REFERENCES public.weekly_schedule(id)
        ON DELETE SET NULL,

    session_date DATE NOT NULL,

    starts_at TIMESTAMPTZ NOT NULL,
    ends_at TIMESTAMPTZ NOT NULL,

    capacity INTEGER NOT NULL DEFAULT 15
        CHECK (capacity > 0),

    status TEXT NOT NULL DEFAULT 'scheduled'
        CHECK (status IN (
            'scheduled',
            'cancelled'
        )),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT session_time_rules CHECK (
        ends_at > starts_at
    ),

    CONSTRAINT session_date_rules CHECK (
        session_date = (starts_at AT TIME ZONE 'Asia/Kuala_Lumpur')::DATE
    ),

    CONSTRAINT unique_schedule_occurrence
        UNIQUE (source_schedule_id, session_date)
);


-- 6. USER PROFILES
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id)
        ON DELETE CASCADE,

    full_name TEXT NOT NULL,

    role TEXT NOT NULL DEFAULT 'customer'
        CHECK (role IN (
            'admin',
            'staff',
            'customer'
        )),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- =====================================================
-- INDEXES
-- =====================================================

CREATE INDEX idx_classes_active
ON public.classes(is_active);

CREATE INDEX idx_instructors_active
ON public.instructors(is_active);

CREATE INDEX idx_pricing_active
ON public.pricing_packages(is_active);

CREATE INDEX idx_weekly_schedule_day
ON public.weekly_schedule(day_of_week);

CREATE INDEX idx_sessions_date
ON public.class_sessions(session_date);

CREATE INDEX idx_sessions_class
ON public.class_sessions(class_id);

CREATE INDEX idx_sessions_instructor
ON public.class_sessions(instructor_id);


-- =====================================================
-- UPDATED_AT TRIGGER
-- =====================================================

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$;


CREATE TRIGGER set_classes_updated_at
BEFORE UPDATE ON public.classes
FOR EACH ROW
EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER set_instructors_updated_at
BEFORE UPDATE ON public.instructors
FOR EACH ROW
EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER set_pricing_updated_at
BEFORE UPDATE ON public.pricing_packages
FOR EACH ROW
EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER set_weekly_schedule_updated_at
BEFORE UPDATE ON public.weekly_schedule
FOR EACH ROW
EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER set_class_sessions_updated_at
BEFORE UPDATE ON public.class_sessions
FOR EACH ROW
EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER set_profiles_updated_at
BEFORE UPDATE ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.set_updated_at();


-- =====================================================
-- ENABLE ROW LEVEL SECURITY
-- =====================================================

ALTER TABLE public.classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.instructors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pricing_packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.weekly_schedule ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.class_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;


-- =====================================================
-- PUBLIC READ POLICIES
-- =====================================================

CREATE POLICY "Public can view active classes"
ON public.classes
FOR SELECT
TO anon, authenticated
USING (is_active = TRUE);


CREATE POLICY "Public can view active instructors"
ON public.instructors
FOR SELECT
TO anon, authenticated
USING (is_active = TRUE);


CREATE POLICY "Public can view active pricing"
ON public.pricing_packages
FOR SELECT
TO anon, authenticated
USING (is_active = TRUE);


CREATE POLICY "Public can view active weekly schedule"
ON public.weekly_schedule
FOR SELECT
TO anon, authenticated
USING (
    is_active = TRUE
    AND EXISTS (
        SELECT 1
        FROM public.classes c
        WHERE c.id = weekly_schedule.class_id
          AND c.is_active = TRUE
    )
    AND EXISTS (
        SELECT 1
        FROM public.instructors i
        WHERE i.id = weekly_schedule.instructor_id
          AND i.is_active = TRUE
    )
);


CREATE POLICY "Public can view scheduled sessions"
ON public.class_sessions
FOR SELECT
TO anon, authenticated
USING (
    status = 'scheduled'
    AND EXISTS (
        SELECT 1
        FROM public.classes c
        WHERE c.id = class_sessions.class_id
          AND c.is_active = TRUE
    )
    AND EXISTS (
        SELECT 1
        FROM public.instructors i
        WHERE i.id = class_sessions.instructor_id
          AND i.is_active = TRUE
    )
);


-- =====================================================
-- DATABASE PERMISSIONS
-- =====================================================

GRANT SELECT ON public.classes TO anon, authenticated;
GRANT SELECT ON public.instructors TO anon, authenticated;
GRANT SELECT ON public.pricing_packages TO anon, authenticated;
GRANT SELECT ON public.weekly_schedule TO anon, authenticated;
GRANT SELECT ON public.class_sessions TO anon, authenticated;

-- No public write permissions.
-- Admin write permissions will be introduced
-- in a later migration after authentication setup.
