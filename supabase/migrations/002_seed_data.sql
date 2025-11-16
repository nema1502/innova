-- Seed data for Takenos Influencer CRM

-- Insert admin user (password: Admin123!)
-- Note: This user must be created through Supabase Auth
-- The password hash below is for: Admin123!
-- You need to create this user through Supabase Dashboard or Auth Admin API first

-- Insert sample campaigns
INSERT INTO public.campaigns (name, description, start_date, end_date, status, created_by) VALUES
('Campaña Verano 2024', 'Campaña de verano para promocionar nuevos productos', '2024-06-01', '2024-08-31', 'active', (SELECT id FROM auth.users WHERE email = 'admin@takenos.com' LIMIT 1)),
('Black Friday 2024', 'Promoción especial de Black Friday', '2024-11-15', '2024-11-30', 'draft', (SELECT id FROM auth.users WHERE email = 'admin@takenos.com' LIMIT 1)),
('Navidad 2024', 'Campaña navideña de fin de año', '2024-12-01', '2024-12-31', 'draft', (SELECT id FROM auth.users WHERE email = 'admin@takenos.com' LIMIT 1));

-- Insert sample influencers
INSERT INTO public.influencers (name, email, category) VALUES
('María González', 'maria.gonzalez@example.com', 'Lifestyle'),
('Carlos Rodríguez', 'carlos.rodriguez@example.com', 'Tech'),
('Ana Martínez', 'ana.martinez@example.com', 'Fashion'),
('Pedro Sánchez', 'pedro.sanchez@example.com', 'Food'),
('Laura Fernández', 'laura.fernandez@example.com', 'Travel');

-- Insert sample metrics
INSERT INTO public.metrics (campaign_id, influencer_id, platform, views, likes, shares, date)
SELECT 
  c.id as campaign_id,
  i.id as influencer_id,
  platform,
  floor(random() * 50000 + 10000)::int as views,
  floor(random() * 5000 + 500)::int as likes,
  floor(random() * 1000 + 100)::int as shares,
  date
FROM 
  (SELECT id FROM public.campaigns LIMIT 1) c,
  public.influencers i,
  (VALUES ('facebook'), ('instagram'), ('tiktok')) as platforms(platform),
  generate_series(
    CURRENT_DATE - INTERVAL '30 days',
    CURRENT_DATE,
    INTERVAL '5 days'
  ) as date
LIMIT 30;

-- Additional metrics for more variety
INSERT INTO public.metrics (campaign_id, influencer_id, platform, views, likes, shares, date)
SELECT 
  c.id as campaign_id,
  i.id as influencer_id,
  'instagram' as platform,
  floor(random() * 100000 + 20000)::int as views,
  floor(random() * 10000 + 1000)::int as likes,
  floor(random() * 2000 + 200)::int as shares,
  CURRENT_DATE - (floor(random() * 15)::int || ' days')::interval as date
FROM 
  public.campaigns c,
  public.influencers i
WHERE c.status = 'active'
LIMIT 15;
