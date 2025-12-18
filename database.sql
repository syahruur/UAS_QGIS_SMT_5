-- 1. Create Database
CREATE DATABASE IF NOT EXISTS sig_desa;
USE sig_desa;

-- 2. Create Table
CREATE TABLE IF NOT EXISTS infrastruktur (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(50) NOT NULL,
    lat DECIMAL(10, 8) NOT NULL,
    lng DECIMAL(11, 8) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Insert Dummy Data
INSERT INTO infrastruktur (name, category, lat, lng) VALUES 
('Kantor Desa Pecangaan', 'Pemerintahan', -6.6523, 110.7432),
('Puskesmas Pecangaan', 'Kesehatan', -6.6550, 110.7450),
('Pasar Tradisional', 'Ekonomi', -6.6500, 110.7460),
('SDN 1 Pecangaan', 'Sekolah', -6.6530, 110.7445),
('Masjid Raya', 'Masjid', -6.6540, 110.7420);
