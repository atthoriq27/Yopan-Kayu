-- ==============================================================================
-- DAFTARKAN ADMIN PENGELOLA KE TABEL ADMIN_USERS SECARA OTOMATIS BERDASARKAN EMAIL
-- Yopan Kayu Management (Supabase SQL Editor)
-- ==============================================================================

-- 1. Masukkan akun admin langsung dengan mencocokkan email dari auth.users
-- (Tidak perlu menyalin UUID secara manual karena UUID dicari otomatis)
INSERT INTO public.admin_users (user_id, role)
SELECT id, 'admin'
FROM auth.users
WHERE LOWER(email) IN ('heryadjah@gmail.com', 'autoruns27@gmail.com')
ON CONFLICT (user_id) DO UPDATE 
SET role = 'admin';

-- 2. Buat trigger otomatis agar jika akun didaftarkan ulang/diupdate di kemudian hari,
-- hak akses admin langsung otomatis terpasang tanpa perlu input manual lagi
CREATE OR REPLACE FUNCTION public.handle_admin_user_registration()
RETURNS TRIGGER AS $$
BEGIN
  IF LOWER(NEW.email) IN ('heryadjah@gmail.com', 'autoruns27@gmail.com') THEN
    INSERT INTO public.admin_users (user_id, role)
    VALUES (NEW.id, 'admin')
    ON CONFLICT (user_id) DO UPDATE SET role = 'admin';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created_admin ON auth.users;
CREATE TRIGGER on_auth_user_created_admin
  AFTER INSERT OR UPDATE ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_admin_user_registration();

-- 3. Verifikasi hasil pendaftaran akun pengelola:
SELECT 
    au.user_id,
    u.email,
    au.role,
    au.created_at
FROM public.admin_users au
JOIN auth.users u ON u.id = au.user_id;
