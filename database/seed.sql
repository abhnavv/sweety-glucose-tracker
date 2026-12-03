
-- SWEETY Demo Data

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Demo user
-- Email: demo@sweety.test
-- Password: Demo@123

INSERT INTO users (name, email, hashed_password)
VALUES (
    'SWEETY Demo',
    'demo@sweety.test',
    crypt('Demo@123', gen_salt('bf', 10))
)
ON CONFLICT (email) DO NOTHING;

-- Sample glucose readings

WITH demo_user AS (
    SELECT id
    FROM users
    WHERE email = 'demo@sweety.test'
),
sample_readings(reading_date, time_slot, glucose_value) AS (
    VALUES
        (CURRENT_DATE, 'Morning fasting', 95),
        (CURRENT_DATE, 'After breakfast', 132),
        (CURRENT_DATE, 'After lunch', 145),
        (CURRENT_DATE - 1, 'Morning fasting', 102),
        (CURRENT_DATE - 1, 'After dinner', 128),
        (CURRENT_DATE - 2, 'Morning fasting', 98)
)
INSERT INTO readings (
    user_id,
    reading_date,
    time_slot,
    glucose_value
)
SELECT
    demo_user.id,
    sample_readings.reading_date,
    sample_readings.time_slot,
    sample_readings.glucose_value
FROM demo_user
CROSS JOIN sample_readings
ON CONFLICT (user_id, reading_date, time_slot)
DO NOTHING;
