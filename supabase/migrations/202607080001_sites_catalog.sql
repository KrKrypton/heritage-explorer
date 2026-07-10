-- CulturApp — catálogo de sitios culturales (derivado del legacy Firestore:
-- colecciones categories/sites/translations en loadTranslations.js)

-- Rol de usuario: reemplaza el `isAdmin = true` hardcodeado del legacy
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT 'user'
  CHECK (role IN ('user', 'admin'));

-- Crear perfil automáticamente al registrarse
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'display_name', split_part(NEW.email, '@', 1)))
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

CREATE TABLE IF NOT EXISTS categories (
  id BIGSERIAL PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  icon_url TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS sites (
  id BIGSERIAL PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  category_id BIGINT REFERENCES categories(id) ON DELETE SET NULL,
  image_url TEXT,
  model_url TEXT,          -- GLTF/GLB para visor 3D y AR
  lat DOUBLE PRECISION,
  lng DOUBLE PRECISION,
  featured BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Traducciones ES/EN por entidad (patrón del legacy: translations/{lang})
CREATE TABLE IF NOT EXISTS translations (
  id BIGSERIAL PRIMARY KEY,
  entity TEXT NOT NULL CHECK (entity IN ('category', 'site', 'ui')),
  entity_id BIGINT,        -- NULL para claves de UI
  lang TEXT NOT NULL CHECK (lang IN ('es', 'en')),
  key TEXT NOT NULL,       -- name | description | <clave ui>
  value TEXT NOT NULL,
  UNIQUE (entity, entity_id, lang, key)
);

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE sites ENABLE ROW LEVEL SECURITY;
ALTER TABLE translations ENABLE ROW LEVEL SECURITY;

-- Lectura pública, escritura solo admin
CREATE POLICY categories_read ON categories FOR SELECT USING (true);
CREATE POLICY sites_read ON sites FOR SELECT USING (true);
CREATE POLICY translations_read ON translations FOR SELECT USING (true);

CREATE POLICY categories_admin ON categories FOR ALL
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));
CREATE POLICY sites_admin ON sites FOR ALL
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));
CREATE POLICY translations_admin ON translations FOR ALL
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- Seed demo
INSERT INTO categories (slug, icon_url, sort_order) VALUES
  ('patrimonio', '/img/Categoria1.svg', 1),
  ('arte', '/img/Categoria2.svg', 2),
  ('historia', '/img/Categoria3.svg', 3),
  ('gastronomia', '/img/Categoria4.svg', 4),
  ('musica', '/img/Categoria5.svg', 5)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO sites (slug, category_id, image_url, model_url, featured) VALUES
  ('casa-de-la-cultura', 1, '/img/site1.jpeg', '/models/demo.glb', true),
  ('malecon-artesanal', 2, '/img/site2.png', '/models/demo.glb', true),
  ('museo-historico', 3, '/img/site3.png', '/models/demo.glb', false)
ON CONFLICT (slug) DO NOTHING;
