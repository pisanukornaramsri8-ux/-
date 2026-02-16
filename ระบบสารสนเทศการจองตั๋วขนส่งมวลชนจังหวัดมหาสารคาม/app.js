// ฐานข้อมูลจำลอง (LocalStorage)
class Database {
    constructor() {
        this.users = this.loadData('users') || [];
        this.bookings = this.loadData('bookings') || [];
        this.schedules = this.loadData('schedules') || this.initializeSchedules();
        this.currentUser = this.loadData('currentUser') || null;
    }

    loadData(key) {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    }

    saveData(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    }

    initializeSchedules() {
        const schedules = [
            // สาย 1: มหาสารคาม - กันทรวิชัย
            { id: 's1-1', routeId: '1', time: '06:00', capacity: 40, booked: 0 },
            { id: 's1-2', routeId: '1', time: '08:00', capacity: 40, booked: 0 },
            { id: 's1-3', routeId: '1', time: '10:00', capacity: 40, booked: 0 },
            { id: 's1-4', routeId: '1', time: '12:00', capacity: 40, booked: 0 },
            { id: 's1-5', routeId: '1', time: '14:00', capacity: 40, booked: 0 },
            { id: 's1-6', routeId: '1', time: '16:00', capacity: 40, booked: 0 },
            { id: 's1-7', routeId: '1', time: '18:00', capacity: 40, booked: 0 },
            
            // สาย 2: มหาสารคาม - ร้อยเอ็ด
            { id: 's2-1', routeId: '2', time: '05:30', capacity: 45, booked: 0 },
            { id: 's2-2', routeId: '2', time: '07:00', capacity: 45, booked: 0 },
            { id: 's2-3', routeId: '2', time: '09:00', capacity: 45, booked: 0 },
            { id: 's2-4', routeId: '2', time: '11:00', capacity: 45, booked: 0 },
            { id: 's2-5', routeId: '2', time: '13:00', capacity: 45, booked: 0 },
            { id: 's2-6', routeId: '2', time: '15:00', capacity: 45, booked: 0 },
            { id: 's2-7', routeId: '2', time: '17:00', capacity: 45, booked: 0 },
            { id: 's2-8', routeId: '2', time: '19:00', capacity: 45, booked: 0 },
            
            // สาย 3: มหาสารคาม - ขอนแก่น
            { id: 's3-1', routeId: '3', time: '05:00', capacity: 50, booked: 0 },
            { id: 's3-2', routeId: '3', time: '06:30', capacity: 50, booked: 0 },
            { id: 's3-3', routeId: '3', time: '08:00', capacity: 50, booked: 0 },
            { id: 's3-4', routeId: '3', time: '10:00', capacity: 50, booked: 0 },
            { id: 's3-5', routeId: '3', time: '12:00', capacity: 50, booked: 0 },
            { id: 's3-6', routeId: '3', time: '14:00', capacity: 50, booked: 0 },
            { id: 's3-7', routeId: '3', time: '16:00', capacity: 50, booked: 0 },
            { id: 's3-8', routeId: '3', time: '18:00', capacity: 50, booked: 0 },
            { id: 's3-9', routeId: '3', time: '20:00', capacity: 50, booked: 0 },
            
            // สาย 4: มหาสารคาม - นาดูน
            { id: 's4-1', routeId: '4', time: '06:00', capacity: 35, booked: 0 },
            { id: 's4-2', routeId: '4', time: '08:30', capacity: 35, booked: 0 },
            { id: 's4-3', routeId: '4', time: '11:00', capacity: 35, booked: 0 },
            { id: 's4-4', routeId: '4', time: '13:30', capacity: 35, booked: 0 },
            { id: 's4-5', routeId: '4', time: '16:00', capacity: 35, booked: 0 },
            
            // สาย 5: ในเมืองมหาสารคาม
            { id: 's5-1', routeId: '5', time: '06:00', capacity: 30, booked: 0 },
            { id: 's5-2', routeId: '5', time: '07:00', capacity: 30, booked: 0 },
            { id: 's5-3', routeId: '5', time: '08:00', capacity: 30, booked: 0 },
            { id: 's5-4', routeId: '5', time: '09:00', capacity: 30, booked: 0 },
            { id: 's5-5', routeId: '5', time: '10:00', capacity: 30, booked: 0 },
            { id: 's5-6', routeId: '5', time: '11:00', capacity: 30, booked: 0 },
            { id: 's5-7', routeId: '5', time: '12:00', capacity: 30, booked: 0 },
            { id: 's5-8', routeId: '5', time: '13:00', capacity: 30, booked: 0 },
            { id: 's5-9', routeId: '5', time: '14:00', capacity: 30, booked: 0 },
            { id: 's5-10', routeId: '5', time: '15:00', capacity: 30, booked: 0 },
            { id: 's5-11', routeId: '5', time: '16:00', capacity: 30, booked: 0 },
            { id: 's5-12', routeId: '5', time: '17:00', capacity: 30, booked: 0 },
            { id: 's5-13', routeId: '5', time: '18:00', capacity: 30, booked: 0 },
            { id: 's5-14', routeId: '5', time: '19:00', capacity: 30, booked: 0 },
            { id: 's5-15', routeId: '5', time: '20:00', capacity: 30, booked: 0 },
        ];
        
        this.saveData('schedules', schedules);
        return schedules;
    }

    // User Management
    registerUser(userData) {
        const existingUser = this.users.find(u => u.email === userData.email);
        if (existingUser) {
            return { success: false, message: 'อีเมลนี้ถูกใช้งานแล้ว' };
        }

        const newUser = {
            id: 'U' + Date.now(),
            ...userData,
            createdAt: new Date().toISOString()
        };

        this.users.push(newUser);
        this.saveData('users', this.users);
        return { success: true, message: 'สมัครสมาชิกสำเร็จ', user: newUser };
    }

    loginUser(email, password) {
        const user = this.users.find(u => u.email === email && u.password === password);
        if (user) {
            this.currentUser = user;
            this.saveData('currentUser', user);
            return { success: true, message: 'เข้าสู่ระบบสำเร็จ', user };
        }
        return { success: false, message: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง' };
    }

    logoutUser() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
    }

    getCurrentUser() {
        return this.currentUser;
    }

    // Booking Management
    createBooking(bookingData) {
        if (!this.currentUser) {
            return { success: false, message: 'กรุณาเข้าสู่ระบบก่อนจองตั๋ว' };
        }

        const schedule = this.schedules.find(s => s.id === bookingData.scheduleId);
        if (!schedule) {
            return { success: false, message: 'ไม่พบรอบเดินทางที่เลือก' };
        }

        const availableSeats = schedule.capacity - schedule.booked;
        if (availableSeats < bookingData.passengers) {
            return { success: false, message: 'ที่นั่งไม่เพียงพอ' };
        }

        const newBooking = {
            id: 'B' + Date.now(),
            userId: this.currentUser.id,
            userName: this.currentUser.name,
            ...bookingData,
            status: 'pending',
            createdAt: new Date().toISOString(),
            paymentDeadline: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString()
        };

        // อัพเดทจำนวนที่จอง
        schedule.booked += bookingData.passengers;
        this.saveData('schedules', this.schedules);

        this.bookings.push(newBooking);
        this.saveData('bookings', this.bookings);

        return { success: true, message: 'จองตั๋วสำเร็จ', booking: newBooking };
    }

    getUserBookings(userId) {
        return this.bookings.filter(b => b.userId === userId);
    }

    updateBookingStatus(bookingId, status) {
        const booking = this.bookings.find(b => b.id === bookingId);
        if (booking) {
            booking.status = status;
            this.saveData('bookings', this.bookings);
            return { success: true, message: 'อัพเดทสถานะสำเร็จ' };
        }
        return { success: false, message: 'ไม่พบการจอง' };
    }

    cancelBooking(bookingId) {
        const booking = this.bookings.find(b => b.id === bookingId);
        if (!booking) {
            return { success: false, message: 'ไม่พบการจอง' };
        }

        // คืนที่นั่ง
        const schedule = this.schedules.find(s => s.id === booking.scheduleId);
        if (schedule) {
            schedule.booked -= booking.passengers;
            this.saveData('schedules', this.schedules);
        }

        booking.status = 'cancelled';
        this.saveData('bookings', this.bookings);
        return { success: true, message: 'ยกเลิกการจองสำเร็จ' };
    }

    getSchedulesByRoute(routeId, date) {
        return this.schedules
            .filter(s => s.routeId === routeId)
            .map(s => ({
                ...s,
                available: s.capacity - s.booked
            }));
    }

    getAllBookings() {
        return this.bookings;
    }
}

// สร้าง instance ของ Database
const db = new Database();

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    setupEventListeners();
    setMinDate();
});

function setupEventListeners() {
    // Navigation
    document.querySelectorAll('nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            const target = this.getAttribute('href').substring(1);
            document.getElementById(target).scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Auth buttons
    document.getElementById('btnLogin').addEventListener('click', () => openModal('loginModal'));
    document.getElementById('btnRegister').addEventListener('click', () => openModal('registerModal'));
    document.getElementById('btnLogout').addEventListener('click', logout);

    // Close modal on outside click
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.classList.remove('active');
        }
    });
}

function setMinDate() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('travelDate').setAttribute('min', today);
    document.getElementById('travelDate').value = today;
}

// Authentication Functions
function checkAuth() {
    const user = db.getCurrentUser();
    if (user) {
        document.getElementById('btnLogin').style.display = 'none';
        document.getElementById('btnRegister').style.display = 'none';
        document.getElementById('userProfile').style.display = 'flex';
        document.getElementById('userName').textContent = user.name;
        loadUserBookings();
    } else {
        document.getElementById('btnLogin').style.display = 'block';
        document.getElementById('btnRegister').style.display = 'block';
        document.getElementById('userProfile').style.display = 'none';
    }
}

function login(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    const result = db.loginUser(email, password);
    
    if (result.success) {
        closeModal('loginModal');
        showNotification(result.message, 'success');
        checkAuth();
        document.getElementById('loginForm').reset();
    } else {
        showNotification(result.message, 'error');
    }
}

function register(event) {
    event.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const phone = document.getElementById('registerPhone').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    
    if (password !== confirmPassword) {
        showNotification('รหัสผ่านไม่ตรงกัน', 'error');
        return;
    }
    
    const result = db.registerUser({ name, email, phone, password });
    
    if (result.success) {
        closeModal('registerModal');
        showNotification(result.message + ' กรุณาเข้าสู่ระบบ', 'success');
        document.getElementById('registerForm').reset();
        openModal('loginModal');
    } else {
        showNotification(result.message, 'error');
    }
}

function logout() {
    db.logoutUser();
    showNotification('ออกจากระบบสำเร็จ', 'success');
    checkAuth();
    document.getElementById('bookingsList').innerHTML = `
        <div class="empty-state">
            <div class="empty-icon">📭</div>
            <p>ยังไม่มีการจองตั๋ว</p>
            <button class="btn-primary" onclick="scrollToBooking()">จองตั๋วเลย</button>
        </div>
    `;
}

// Modal Functions
function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

function switchModal(closeId, openId) {
    closeModal(closeId);
    setTimeout(() => openModal(openId), 300);
}

// Booking Functions
function updateRouteInfo() {
    const select = document.getElementById('routeSelect');
    const option = select.options[select.selectedIndex];
    
    if (option.value) {
        document.getElementById('summaryFrom').textContent = option.dataset.from;
        document.getElementById('summaryTo').textContent = option.dataset.to;
        loadSchedules();
    } else {
        document.getElementById('summaryFrom').textContent = '-';
        document.getElementById('summaryTo').textContent = '-';
        document.getElementById('scheduleSelect').innerHTML = '<option value="">-- เลือกเวลา --</option>';
    }
    
    calculateTotal();
}

function loadSchedules() {
    const routeId = document.getElementById('routeSelect').value;
    const date = document.getElementById('travelDate').value;
    
    if (!routeId || !date) return;
    
    const schedules = db.getSchedulesByRoute(routeId, date);
    const scheduleSelect = document.getElementById('scheduleSelect');
    
    scheduleSelect.innerHTML = '<option value="">-- เลือกเวลา --</option>';
    
    schedules.forEach(schedule => {
        const option = document.createElement('option');
        option.value = schedule.id;
        option.textContent = `${schedule.time} น. (เหลือ ${schedule.available} ที่นั่ง)`;
        option.dataset.time = schedule.time;
        option.dataset.available = schedule.available;
        
        if (schedule.available === 0) {
            option.disabled = true;
            option.textContent += ' - เต็ม';
        }
        
        scheduleSelect.appendChild(option);
    });
}

function updateBookingInfo() {
    const scheduleSelect = document.getElementById('scheduleSelect');
    const option = scheduleSelect.options[scheduleSelect.selectedIndex];
    
    if (option.value) {
        document.getElementById('summaryTime').textContent = option.dataset.time + ' น.';
        document.getElementById('availableSeats').textContent = option.dataset.available + ' ที่นั่ง';
    } else {
        document.getElementById('summaryTime').textContent = '-';
        document.getElementById('availableSeats').textContent = '-';
    }
    
    updateSummaryDate();
    calculateTotal();
}

function updateSummaryDate() {
    const date = document.getElementById('travelDate').value;
    if (date) {
        const dateObj = new Date(date);
        const thaiDate = dateObj.toLocaleDateString('th-TH', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        document.getElementById('summaryDate').textContent = thaiDate;
    }
}

function calculateTotal() {
    const routeSelect = document.getElementById('routeSelect');
    const option = routeSelect.options[routeSelect.selectedIndex];
    const passengers = parseInt(document.getElementById('passengerCount').value) || 0;
    const passengerType = parseFloat(document.getElementById('passengerType').value);
    
    if (option.value && passengers > 0) {
        const basePrice = parseInt(option.dataset.price);
        const total = basePrice * passengers * passengerType;
        document.getElementById('totalPrice').textContent = total.toFixed(0) + ' บาท';
    } else {
        document.getElementById('totalPrice').textContent = '0 บาท';
    }
}

function bookTicket() {
    const user = db.getCurrentUser();
    if (!user) {
        showNotification('กรุณาเข้าสู่ระบบก่อนจองตั๋ว', 'error');
        openModal('loginModal');
        return;
    }
    
    const routeSelect = document.getElementById('routeSelect');
    const scheduleSelect = document.getElementById('scheduleSelect');
    const date = document.getElementById('travelDate').value;
    const passengers = parseInt(document.getElementById('passengerCount').value);
    const passengerType = document.getElementById('passengerType');
    
    if (!routeSelect.value || !scheduleSelect.value || !date || !passengers) {
        showNotification('กรุณากรอกข้อมูลให้ครบถ้วน', 'error');
        return;
    }
    
    const routeOption = routeSelect.options[routeSelect.selectedIndex];
    const scheduleOption = scheduleSelect.options[scheduleSelect.selectedIndex];
    
    const bookingData = {
        scheduleId: scheduleSelect.value,
        routeId: routeSelect.value,
        routeName: routeOption.text.split(' (')[0],
        from: routeOption.dataset.from,
        to: routeOption.dataset.to,
        date: date,
        time: scheduleOption.dataset.time,
        passengers: passengers,
        passengerType: passengerType.options[passengerType.selectedIndex].text,
        price: parseInt(routeOption.dataset.price),
        total: parseFloat(document.getElementById('totalPrice').textContent)
    };
    
    const result = db.createBooking(bookingData);
    
    if (result.success) {
        showConfirmation(result.booking);
        loadSchedules(); // รีเฟรชตารางเวลา
        loadUserBookings(); // รีเฟรชรายการจอง
        
        // รีเซ็ตฟอร์ม
        document.getElementById('routeSelect').value = '';
        document.getElementById('scheduleSelect').innerHTML = '<option value="">-- เลือกเวลา --</option>';
        document.getElementById('passengerCount').value = '1';
        document.getElementById('passengerType').selectedIndex = 0;
        updateRouteInfo();
    } else {
        showNotification(result.message, 'error');
    }
}

function showConfirmation(booking) {
    document.getElementById('confirmBookingId').textContent = booking.id;
    document.getElementById('confirmRoute').textContent = booking.routeName;
    
    const dateObj = new Date(booking.date);
    const thaiDate = dateObj.toLocaleDateString('th-TH', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    document.getElementById('confirmDate').textContent = thaiDate;
    document.getElementById('confirmTime').textContent = booking.time + ' น.';
    document.getElementById('confirmPassengers').textContent = booking.passengers;
    document.getElementById('confirmTotal').textContent = booking.total.toFixed(0);
    
    openModal('confirmModal');
}

function payAtCounter() {
    showNotification('กรุณามาชำระเงินที่เคาน์เตอร์ก่อนเวลาเดินทาง 30 นาที', 'info');
    closeModal('confirmModal');
}

function payOnline() {
    const bookingId = document.getElementById('confirmBookingId').textContent;
    db.updateBookingStatus(bookingId, 'paid');
    showNotification('ชำระเงินสำเร็จ! ขอบคุณที่ใช้บริการ', 'success');
    closeModal('confirmModal');
    loadUserBookings();
}

function loadUserBookings() {
    const user = db.getCurrentUser();
    if (!user) return;
    
    const bookings = db.getUserBookings(user.id);
    const container = document.getElementById('bookingsList');
    
    if (bookings.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📭</div>
                <p>ยังไม่มีการจองตั๋ว</p>
                <button class="btn-primary" onclick="scrollToBooking()">จองตั๋วเลย</button>
            </div>
        `;
        return;
    }
    
    container.innerHTML = bookings.reverse().map(booking => {
        const dateObj = new Date(booking.date);
        const thaiDate = dateObj.toLocaleDateString('th-TH', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        const statusClass = `status-${booking.status}`;
        const statusText = {
            'pending': 'รอชำระเงิน',
            'paid': 'ชำระแล้ว',
            'cancelled': 'ยกเลิกแล้ว'
        };
        
        return `
            <div class="booking-item">
                <div class="booking-header">
                    <span class="booking-id">${booking.id}</span>
                    <span class="booking-status ${statusClass}">${statusText[booking.status]}</span>
                </div>
                <div class="booking-details">
                    <div class="booking-detail-row">
                        <span>เส้นทาง:</span>
                        <strong>${booking.routeName}</strong>
                    </div>
                    <div class="booking-detail-row">
                        <span>วันที่:</span>
                        <strong>${thaiDate}</strong>
                    </div>
                    <div class="booking-detail-row">
                        <span>เวลา:</span>
                        <strong>${booking.time} น.</strong>
                    </div>
                    <div class="booking-detail-row">
                        <span>จำนวนผู้โดยสาร:</span>
                        <strong>${booking.passengers} คน</strong>
                    </div>
                    <div class="booking-detail-row">
                        <span>ราคารวม:</span>
                        <strong>${booking.total.toFixed(0)} บาท</strong>
                    </div>
                </div>
                ${booking.status === 'pending' ? `
                    <div class="booking-actions">
                        <button class="btn-secondary" onclick="payBooking('${booking.id}')">ชำระเงิน</button>
                        <button class="btn-danger" onclick="cancelBookingConfirm('${booking.id}')">ยกเลิก</button>
                    </div>
                ` : ''}
            </div>
        `;
    }).join('');
}

function payBooking(bookingId) {
    if (confirm('ยืนยันการชำระเงิน?')) {
        db.updateBookingStatus(bookingId, 'paid');
        showNotification('ชำระเงินสำเร็จ!', 'success');
        loadUserBookings();
    }
}

function cancelBookingConfirm(bookingId) {
    if (confirm('คุณแน่ใจหรือไม่ที่จะยกเลิกการจอง?')) {
        const result = db.cancelBooking(bookingId);
        showNotification(result.message, result.success ? 'success' : 'error');
        loadUserBookings();
        loadSchedules(); // รีเฟรชตารางเวลาเพื่อแสดงที่นั่งที่คืนกลับมา
    }
}

// Utility Functions
function scrollToBooking() {
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 3000;
        animation: slideInRight 0.3s ease-out;
        max-width: 400px;
        font-weight: 600;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Admin Functions (สำหรับหน้าเคาน์เตอร์)
function getAllBookingsForAdmin() {
    return db.getAllBookings();
}

function searchBooking(bookingId) {
    return db.bookings.find(b => b.id === bookingId);
}