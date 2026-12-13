
-- =====================================================
-- YOGA STUDIO SEED DATA
-- Migration: 002_seed_data
-- =====================================================


-- 1. INSTRUCTORS
INSERT INTO public.instructors (name)
VALUES
    ('Maya'),
    ('Jordan'),
    ('Avery');


-- 2. CLASSES
INSERT INTO public.classes (
    name,
    duration_minutes,
    description,
    category,
    level,
    art_key
)
VALUES
(
    'Slow Flow',
    60,
    'A gentle, grounding flow to reconnect breath and movement.',
    'Yoga',
    'Beginner',
    'class-art-slow'
),
(
    'Mat Pilates',
    50,
    'Build deep, steady strength with thoughtful, low-impact movement.',
    'Pilates',
    'Intermediate',
    'class-art-pilates'
),
(
    'Hatha Yoga',
    60,
    'Find balance and space through classic postures and mindful breath.',
    'Yoga',
    'Beginner',
    'class-art-hatha'
),
(
    'Rise & Flow',
    45,
    'A bright, energizing practice to meet the morning with intention.',
    'Yoga',
    'Intermediate',
    'class-art-rise'
);


-- 3. PRICING PACKAGES
INSERT INTO public.pricing_packages (
    name,
    description,
    price,
    billing_interval,
    class_credits,
    is_unlimited,
    validity_days,
    rollover_credits,
    features,
    cta_text,
    is_featured,
    display_order
)
VALUES
(
    'A first ripple',
    'Your first little taste of the studio.',
    29.00,
    'one_time',
    3,
    FALSE,
    14,
    0,
    ARRAY[
        'Try any class on the schedule',
        'A little time to find your flow',
        'No experience needed'
    ],
    'Start with three',
    FALSE,
    1
),
(
    'The steady flow',
    'A rhythm you can come back to.',
    89.00,
    'monthly',
    8,
    FALSE,
    NULL,
    1,
    ARRAY[
        'Any regular studio class',
        'One class can roll over',
        'Bring a friend once a month'
    ],
    'Find your rhythm',
    TRUE,
    2
),
(
    'The open current',
    'For when you want to move a little more.',
    149.00,
    'monthly',
    NULL,
    TRUE,
    NULL,
    0,
    ARRAY[
        'Join as many classes as you like',
        'Priority workshop booking',
        'Bring a friend once a month'
    ],
    'Go with the flow',
    FALSE,
    3
);


-- 4. WEEKLY SCHEDULE
-- Day numbers: Monday = 1, Sunday = 7

INSERT INTO public.weekly_schedule (
    class_id,
    instructor_id,
    day_of_week,
    start_time,
    color
)
SELECT
    (
        SELECT c.id
        FROM public.classes c
        WHERE c.name = s.class_name
    ),
    (
        SELECT i.id
        FROM public.instructors i
        WHERE i.name = s.instructor_name
    ),
    s.day_of_week,
    s.start_time::TIME,
    s.color
FROM (
    VALUES
        ('Rise & Flow', 'Maya', 1, '07:30', 'sage'),
        ('Mat Pilates', 'Jordan', 1, '18:00', 'clay'),

        ('Slow Flow', 'Maya', 2, '09:00', 'lavender'),
        ('Hatha Yoga', 'Avery', 2, '17:30', 'sand'),

        ('Mat Pilates', 'Jordan', 3, '07:30', 'clay'),
        ('Slow Flow', 'Maya', 3, '18:00', 'lavender'),

        ('Hatha Yoga', 'Avery', 4, '09:00', 'sand'),
        ('Rise & Flow', 'Maya', 4, '17:30', 'sage'),

        ('Slow Flow', 'Maya', 5, '08:00', 'lavender'),
        ('Mat Pilates', 'Jordan', 5, '17:00', 'clay'),

        ('Hatha Yoga', 'Avery', 6, '09:30', 'sand'),
        ('Slow Flow', 'Maya', 6, '11:00', 'lavender'),

        ('Rise & Flow', 'Maya', 7, '10:00', 'sage')

) AS s(class_name, instructor_name, day_of_week, start_time, color);
