-- =====================================================
-- ระบบฐานข้อมูลจองตั๋วขนส่งมวลชน จังหวัดมหาสารคาม
-- Database Schema for Migration to MySQL/PostgreSQL
-- =====================================================

-- สำหรับการย้ายจาก LocalStorage ไปยัง Database จริง
-- ไฟล์นี้แสดง Schema ที่แนะนำสำหรับการพัฒนาต่อ

-- =====================================================
-- ตารางผู้ใช้ (Users)
-- =====================================================
CREATE TABLE users (
    id VARCHAR(20) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20) NOT NULL,
    password VARCHAR(255) NOT NULL, -- ควรเข้ารหัสด้วย bcrypt
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL,
    status ENUM('active', 'inactive', 'suspended') DEFAULT 'active',
    
    INDEX idx_email (email),
    INDEX idx_phone (phone),
    INDEX idx_status (status)
);

-- =====================================================
-- ตารางเส้นทาง (Routes)
-- =====================================================
CREATE TABLE routes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    route_number VARCHAR(10) NOT NULL,
    route_name VARCHAR(255) NOT NULL,
    origin VARCHAR(100) NOT NULL,
    destination VARCHAR(100) NOT NULL,
    distance_km DECIMAL(10, 2) NOT NULL,
    duration_minutes INT NOT NULL,
    base_price DECIMAL(10, 2) NOT NULL,
    description TEXT,
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_route_number (route_number),
    INDEX idx_status (status)
);

-- ตัวอย่างข้อมูลเส้นทาง
INSERT INTO routes (route_number, route_name, origin, destination, distance_km, duration_minutes, base_price, status) VALUES
('1', 'มหาสารคาม - กันทรวิชัย', 'มหาสารคาม', 'กันทรวิชัย', 25, 45, 25, 'active'),
('2', 'มหาสารคาม - ร้อยเอ็ด', 'มหาสารคาม', 'ร้อยเอ็ด', 45, 75, 50, 'active'),
('3', 'มหาสารคาม - ขอนแก่น', 'มหาสารคาม', 'ขอนแก่น', 60, 90, 70, 'active'),
('4', 'มหาสารคาม - นาดูน', 'มหาสารคาม', 'นาดูน', 35, 60, 40, 'active'),
('5', 'ในเมืองมหาสารคาม', 'ในเมือง', 'มหาสารคาม', 15, 30, 15, 'active');

-- =====================================================
-- ตารางรอบเดินรถ (Schedules)
-- =====================================================
CREATE TABLE schedules (
    id VARCHAR(20) PRIMARY KEY,
    route_id INT NOT NULL,
    departure_time TIME NOT NULL,
    arrival_time TIME,
    capacity INT NOT NULL,
    bus_type ENUM('standard', 'air_conditioned') DEFAULT 'standard',
    days_of_week VARCHAR(20) DEFAULT '1,2,3,4,5,6,7', -- 1=จันทร์, 7=อาทิตย์
    status ENUM('active', 'inactive', 'cancelled') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (route_id) REFERENCES routes(id) ON DELETE CASCADE,
    INDEX idx_route_id (route_id),
    INDEX idx_departure_time (departure_time),
    INDEX idx_status (status)
);

-- ตัวอย่างข้อมูลรอบเดินรถ (สาย 1)
INSERT INTO schedules (id, route_id, departure_time, capacity, status) VALUES
('s1-1', 1, '06:00:00', 40, 'active'),
('s1-2', 1, '08:00:00', 40, 'active'),
('s1-3', 1, '10:00:00', 40, 'active'),
('s1-4', 1, '12:00:00', 40, 'active'),
('s1-5', 1, '14:00:00', 40, 'active'),
('s1-6', 1, '16:00:00', 40, 'active'),
('s1-7', 1, '18:00:00', 40, 'active');

-- =====================================================
-- ตารางประเภทผู้โดยสาร (Passenger Types)
-- =====================================================
CREATE TABLE passenger_types (
    id INT PRIMARY KEY AUTO_INCREMENT,
    type_name VARCHAR(50) NOT NULL,
    discount_percent DECIMAL(5, 2) NOT NULL DEFAULT 0,
    description TEXT,
    requires_proof BOOLEAN DEFAULT FALSE,
    status ENUM('active', 'inactive') DEFAULT 'active',
    
    INDEX idx_status (status)
);

-- ตัวอย่างข้อมูลประเภทผู้โดยสาร
INSERT INTO passenger_types (type_name, discount_percent, requires_proof, status) VALUES
('ผู้ใหญ่', 0, FALSE, 'active'),
('เด็ก', 50, FALSE, 'active'),
('ผู้สูงอายุ', 50, TRUE, 'active'),
('นักเรียน/นักศึกษา', 20, TRUE, 'active'),
('ผู้พิการ', 50, TRUE, 'active'),
('พระสงฆ์', 100, FALSE, 'active');

-- =====================================================
-- ตารางการจอง (Bookings)
-- =====================================================
CREATE TABLE bookings (
    id VARCHAR(20) PRIMARY KEY,
    user_id VARCHAR(20) NULL, -- NULL สำหรับการจองหน้าเคาน์เตอร์
    customer_name VARCHAR(255) NOT NULL,
    customer_phone VARCHAR(20) NOT NULL,
    customer_email VARCHAR(255) NULL,
    
    schedule_id VARCHAR(20) NOT NULL,
    route_id INT NOT NULL,
    
    travel_date DATE NOT NULL,
    num_passengers INT NOT NULL DEFAULT 1,
    passenger_type_id INT NOT NULL,
    
    base_price DECIMAL(10, 2) NOT NULL,
    discount_amount DECIMAL(10, 2) NOT NULL DEFAULT 0,
    total_price DECIMAL(10, 2) NOT NULL,
    
    booking_type ENUM('online', 'counter') NOT NULL,
    status ENUM('pending', 'paid', 'cancelled', 'completed', 'expired') DEFAULT 'pending',
    
    payment_method ENUM('cash', 'online', 'card', 'bank_transfer') NULL,
    payment_date TIMESTAMP NULL,
    payment_reference VARCHAR(100) NULL,
    
    notes TEXT NULL,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    payment_deadline TIMESTAMP NULL,
    
    created_by VARCHAR(20) NULL, -- ID ของพนักงาน (สำหรับการจองหน้าเคาน์เตอร์)
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (schedule_id) REFERENCES schedules(id) ON DELETE RESTRICT,
    FOREIGN KEY (route_id) REFERENCES routes(id) ON DELETE RESTRICT,
    FOREIGN KEY (passenger_type_id) REFERENCES passenger_types(id) ON DELETE RESTRICT,
    
    INDEX idx_user_id (user_id),
    INDEX idx_travel_date (travel_date),
    INDEX idx_status (status),
    INDEX idx_booking_type (booking_type),
    INDEX idx_schedule_id (schedule_id),
    INDEX idx_created_at (created_at)
);

-- =====================================================
-- ตารางที่นั่ง (Seats) - สำหรับการจัดการที่นั่งแบบละเอียด
-- =====================================================
CREATE TABLE seats (
    id INT PRIMARY KEY AUTO_INCREMENT,
    schedule_id VARCHAR(20) NOT NULL,
    travel_date DATE NOT NULL,
    booking_id VARCHAR(20) NULL,
    seat_status ENUM('available', 'booked', 'blocked') DEFAULT 'available',
    
    FOREIGN KEY (schedule_id) REFERENCES schedules(id) ON DELETE CASCADE,
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE SET NULL,
    
    UNIQUE KEY unique_seat (schedule_id, travel_date),
    INDEX idx_schedule_date (schedule_id, travel_date),
    INDEX idx_status (seat_status)
);

-- =====================================================
-- ตารางการชำระเงิน (Payments)
-- =====================================================
CREATE TABLE payments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    booking_id VARCHAR(20) NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    payment_method ENUM('cash', 'online', 'card', 'bank_transfer', 'promptpay') NOT NULL,
    payment_status ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'pending',
    transaction_id VARCHAR(100) NULL,
    payment_gateway VARCHAR(50) NULL,
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    receipt_number VARCHAR(50) NULL,
    notes TEXT NULL,
    
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
    
    INDEX idx_booking_id (booking_id),
    INDEX idx_payment_status (payment_status),
    INDEX idx_payment_date (payment_date)
);

-- =====================================================
-- ตารางพนักงาน (Staff)
-- =====================================================
CREATE TABLE staff (
    id VARCHAR(20) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20) NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'counter_staff', 'supervisor') NOT NULL,
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL,
    
    INDEX idx_email (email),
    INDEX idx_role (role),
    INDEX idx_status (status)
);

-- =====================================================
-- ตารางบันทึกการทำงาน (Activity Logs)
-- =====================================================
CREATE TABLE activity_logs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id VARCHAR(20) NULL,
    staff_id VARCHAR(20) NULL,
    action VARCHAR(50) NOT NULL,
    entity_type VARCHAR(50) NOT NULL,
    entity_id VARCHAR(50) NOT NULL,
    details TEXT NULL,
    ip_address VARCHAR(45) NULL,
    user_agent TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (staff_id) REFERENCES staff(id) ON DELETE SET NULL,
    
    INDEX idx_user_id (user_id),
    INDEX idx_staff_id (staff_id),
    INDEX idx_action (action),
    INDEX idx_entity (entity_type, entity_id),
    INDEX idx_created_at (created_at)
);

-- =====================================================
-- Views สำหรับรายงาน
-- =====================================================

-- View: สรุปการจองรายวัน
CREATE VIEW daily_booking_summary AS
SELECT 
    DATE(created_at) as booking_date,
    COUNT(*) as total_bookings,
    SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END) as paid_bookings,
    SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending_bookings,
    SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) as cancelled_bookings,
    SUM(CASE WHEN status = 'paid' THEN total_price ELSE 0 END) as total_revenue,
    SUM(num_passengers) as total_passengers
FROM bookings
GROUP BY DATE(created_at);

-- View: ที่นั่งว่างตามรอบเดินรถ
CREATE VIEW schedule_availability AS
SELECT 
    s.id as schedule_id,
    r.route_name,
    s.departure_time,
    s.capacity,
    COUNT(b.id) as booked_seats,
    (s.capacity - COUNT(b.id)) as available_seats,
    ROUND((COUNT(b.id) / s.capacity * 100), 2) as occupancy_rate
FROM schedules s
LEFT JOIN routes r ON s.route_id = r.id
LEFT JOIN bookings b ON s.id = b.schedule_id 
    AND b.status IN ('paid', 'pending')
    AND b.travel_date = CURRENT_DATE
WHERE s.status = 'active'
GROUP BY s.id, r.route_name, s.departure_time, s.capacity;

-- View: รายงานรายได้ตามเส้นทาง
CREATE VIEW revenue_by_route AS
SELECT 
    r.route_number,
    r.route_name,
    COUNT(b.id) as total_bookings,
    SUM(b.total_price) as total_revenue,
    AVG(b.total_price) as avg_booking_value,
    SUM(b.num_passengers) as total_passengers
FROM routes r
LEFT JOIN bookings b ON r.id = b.route_id
    AND b.status = 'paid'
GROUP BY r.id, r.route_number, r.route_name
ORDER BY total_revenue DESC;

-- =====================================================
-- Stored Procedures
-- =====================================================

-- ตรวจสอบที่นั่งว่าง
DELIMITER //
CREATE PROCEDURE check_availability(
    IN p_schedule_id VARCHAR(20),
    IN p_travel_date DATE,
    IN p_num_passengers INT
)
BEGIN
    DECLARE v_capacity INT;
    DECLARE v_booked INT;
    DECLARE v_available INT;
    
    -- หาความจุของรอบเดินรถ
    SELECT capacity INTO v_capacity
    FROM schedules
    WHERE id = p_schedule_id;
    
    -- นับจำนวนที่จองแล้ว
    SELECT COALESCE(SUM(num_passengers), 0) INTO v_booked
    FROM bookings
    WHERE schedule_id = p_schedule_id
        AND travel_date = p_travel_date
        AND status IN ('paid', 'pending');
    
    -- คำนวณที่นั่งว่าง
    SET v_available = v_capacity - v_booked;
    
    -- คืนค่า
    SELECT 
        v_capacity as capacity,
        v_booked as booked,
        v_available as available,
        (v_available >= p_num_passengers) as is_available;
END //
DELIMITER ;

-- สร้างการจอง
DELIMITER //
CREATE PROCEDURE create_booking(
    IN p_booking_id VARCHAR(20),
    IN p_user_id VARCHAR(20),
    IN p_customer_name VARCHAR(255),
    IN p_customer_phone VARCHAR(20),
    IN p_schedule_id VARCHAR(20),
    IN p_route_id INT,
    IN p_travel_date DATE,
    IN p_num_passengers INT,
    IN p_passenger_type_id INT,
    IN p_booking_type VARCHAR(20),
    OUT p_success BOOLEAN,
    OUT p_message VARCHAR(255)
)
BEGIN
    DECLARE v_capacity INT;
    DECLARE v_booked INT;
    DECLARE v_available INT;
    DECLARE v_base_price DECIMAL(10,2);
    DECLARE v_discount DECIMAL(5,2);
    DECLARE v_total DECIMAL(10,2);
    
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        SET p_success = FALSE;
        SET p_message = 'เกิดข้อผิดพลาดในการจอง';
    END;
    
    START TRANSACTION;
    
    -- ตรวจสอบที่นั่งว่าง
    CALL check_availability(p_schedule_id, p_travel_date, p_num_passengers);
    
    -- คำนวณราคา
    SELECT r.base_price, pt.discount_percent
    INTO v_base_price, v_discount
    FROM routes r, passenger_types pt
    WHERE r.id = p_route_id
        AND pt.id = p_passenger_type_id;
    
    SET v_total = v_base_price * p_num_passengers * (1 - v_discount / 100);
    
    -- สร้างการจอง
    INSERT INTO bookings (
        id, user_id, customer_name, customer_phone,
        schedule_id, route_id, travel_date,
        num_passengers, passenger_type_id,
        base_price, discount_amount, total_price,
        booking_type, status,
        payment_deadline
    ) VALUES (
        p_booking_id, p_user_id, p_customer_name, p_customer_phone,
        p_schedule_id, p_route_id, p_travel_date,
        p_num_passengers, p_passenger_type_id,
        v_base_price, v_base_price * p_num_passengers - v_total, v_total,
        p_booking_type, 
        IF(p_booking_type = 'counter', 'paid', 'pending'),
        IF(p_booking_type = 'online', DATE_ADD(NOW(), INTERVAL 2 HOUR), NULL)
    );
    
    COMMIT;
    
    SET p_success = TRUE;
    SET p_message = 'จองตั๋วสำเร็จ';
END //
DELIMITER ;

-- ยกเลิกการจอง
DELIMITER //
CREATE PROCEDURE cancel_booking(
    IN p_booking_id VARCHAR(20),
    OUT p_success BOOLEAN,
    OUT p_message VARCHAR(255)
)
BEGIN
    DECLARE v_status VARCHAR(20);
    
    -- ตรวจสอบสถานะ
    SELECT status INTO v_status
    FROM bookings
    WHERE id = p_booking_id;
    
    IF v_status IS NULL THEN
        SET p_success = FALSE;
        SET p_message = 'ไม่พบการจอง';
    ELSEIF v_status = 'cancelled' THEN
        SET p_success = FALSE;
        SET p_message = 'การจองถูกยกเลิกแล้ว';
    ELSEIF v_status = 'completed' THEN
        SET p_success = FALSE;
        SET p_message = 'ไม่สามารถยกเลิกการจองที่เสร็จสิ้นแล้ว';
    ELSE
        UPDATE bookings
        SET status = 'cancelled',
            updated_at = CURRENT_TIMESTAMP
        WHERE id = p_booking_id;
        
        SET p_success = TRUE;
        SET p_message = 'ยกเลิกการจองสำเร็จ';
    END IF;
END //
DELIMITER ;

-- =====================================================
-- Triggers
-- =====================================================

-- บันทึก Activity Log เมื่อมีการจอง
DELIMITER //
CREATE TRIGGER after_booking_insert
AFTER INSERT ON bookings
FOR EACH ROW
BEGIN
    INSERT INTO activity_logs (
        user_id, action, entity_type, entity_id, details
    ) VALUES (
        NEW.user_id,
        'CREATE_BOOKING',
        'booking',
        NEW.id,
        CONCAT('Created booking for ', NEW.num_passengers, ' passengers')
    );
END //
DELIMITER ;

-- อัพเดทสถานะเป็น expired หากเลยเวลาชำระเงิน
DELIMITER //
CREATE EVENT expire_pending_bookings
ON SCHEDULE EVERY 1 HOUR
DO
BEGIN
    UPDATE bookings
    SET status = 'expired'
    WHERE status = 'pending'
        AND payment_deadline < NOW()
        AND booking_type = 'online';
END //
DELIMITER ;

-- =====================================================
-- Indexes for Performance
-- =====================================================

-- Composite indexes สำหรับ queries ที่ใช้บ่อย
CREATE INDEX idx_booking_date_status ON bookings(travel_date, status);
CREATE INDEX idx_schedule_date_status ON bookings(schedule_id, travel_date, status);
CREATE INDEX idx_user_created ON bookings(user_id, created_at);

-- =====================================================
-- Sample Queries
-- =====================================================

-- Query 1: ดูการจองทั้งหมดในวันนี้
SELECT 
    b.id,
    b.customer_name,
    r.route_name,
    s.departure_time,
    b.num_passengers,
    b.total_price,
    b.status
FROM bookings b
JOIN routes r ON b.route_id = r.id
JOIN schedules s ON b.schedule_id = s.id
WHERE b.travel_date = CURRENT_DATE
ORDER BY s.departure_time;

-- Query 2: รายงานรายได้รายวัน
SELECT 
    DATE(created_at) as date,
    COUNT(*) as total_bookings,
    SUM(total_price) as revenue,
    SUM(num_passengers) as total_passengers
FROM bookings
WHERE status = 'paid'
    AND created_at >= DATE_SUB(CURRENT_DATE, INTERVAL 30 DAY)
GROUP BY DATE(created_at)
ORDER BY date DESC;

-- Query 3: ตรวจสอบที่นั่งว่างสำหรับเส้นทางเฉพาะ
SELECT 
    s.id,
    r.route_name,
    s.departure_time,
    s.capacity,
    COALESCE(SUM(b.num_passengers), 0) as booked,
    (s.capacity - COALESCE(SUM(b.num_passengers), 0)) as available
FROM schedules s
JOIN routes r ON s.route_id = r.id
LEFT JOIN bookings b ON s.id = b.schedule_id
    AND b.travel_date = CURRENT_DATE
    AND b.status IN ('paid', 'pending')
WHERE r.id = 1
    AND s.status = 'active'
GROUP BY s.id, r.route_name, s.departure_time, s.capacity
ORDER BY s.departure_time;

-- =====================================================
-- Database Maintenance
-- =====================================================

-- ล้างข้อมูลการจองที่หมดอายุเก่ากว่า 1 ปี
DELETE FROM bookings
WHERE status IN ('cancelled', 'expired')
    AND created_at < DATE_SUB(NOW(), INTERVAL 1 YEAR);

-- ล้างข้อมูล Activity Logs เก่ากว่า 6 เดือน
DELETE FROM activity_logs
WHERE created_at < DATE_SUB(NOW(), INTERVAL 6 MONTH);

-- =====================================================
-- Backup Script
-- =====================================================
/*
-- Linux/Mac
mysqldump -u username -p database_name > backup_$(date +%Y%m%d).sql

-- Windows
mysqldump -u username -p database_name > backup_%date:~-4,4%%date:~-7,2%%date:~-10,2%.sql

-- Restore
mysql -u username -p database_name < backup_file.sql
*/

-- =====================================================
-- Notes
-- =====================================================
/*
1. แก้ไข charset เป็น utf8mb4 สำหรับภาษาไทย:
   ALTER DATABASE database_name CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

2. ตั้งค่า timezone:
   SET GLOBAL time_zone = '+07:00'; -- Thailand timezone

3. Performance tuning:
   - เพิ่ม indexes ตามการใช้งานจริง
   - ใช้ EXPLAIN เพื่อวิเคราะห์ queries
   - พิจารณาใช้ Redis สำหรับ caching

4. Security:
   - ใช้ prepared statements
   - Encrypt sensitive data
   - Regular security audits
   - Implement rate limiting
*/