// Counter-specific JavaScript
document.addEventListener('DOMContentLoaded', function() {
    updateDashboard();
    loadAllBookings();
    setCounterMinDate();
    updateClock();
    setInterval(updateClock, 1000);
});

function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('th-TH', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    const dateString = now.toLocaleDateString('th-TH', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    document.getElementById('currentTime').textContent = `${dateString} ${timeString}`;
}

function setCounterMinDate() {
    const today = new Date().toISOString().split('T')[0];
    const dateInput = document.getElementById('counterDate');
    if(dateInput) {
        dateInput.setAttribute('min', today);
        dateInput.value = today;
    }
}

function updateDashboard() {
    const bookings = db.getAllBookings();
    const today = new Date().toISOString().split('T')[0];
    
    // กรองเฉพาะของวันนี้
    const todayBookings = bookings.filter(b => b.date === today);
    
    const paidBookings = todayBookings.filter(b => b.status === 'paid');
    
    // นับรวมทั้ง Pending (รอจ่ายเงินสด) และ Pending Verification (รอตรวจสลิป)
    const pendingCount = todayBookings.filter(b => b.status === 'pending').length;
    const verifyCount = todayBookings.filter(b => b.status === 'pending_verification').length;
    
    const totalRevenue = paidBookings.reduce((sum, b) => sum + b.total, 0);
    
    document.getElementById('totalBookingsToday').textContent = todayBookings.length;
    document.getElementById('paidBookingsToday').textContent = paidBookings.length;
    
    // แสดงผลช่องรอชำระ (ถ้ารอตรวจสลิปมีค่า > 0 ให้โชว์วงเล็บ)
    const pendingElem = document.getElementById('pendingBookingsToday');
    if (verifyCount > 0) {
        pendingElem.innerHTML = `${(pendingCount + verifyCount)} <span style="font-size:0.6rem; display:block;">(รอตรวจ ${verifyCount})</span>`;
    } else {
        pendingElem.textContent = pendingCount;
    }

    document.getElementById('totalRevenueToday').textContent = totalRevenue.toLocaleString();
}

function showAdminTab(tabId) {
    // Remove active class from all buttons
    document.querySelectorAll('.admin-tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Hide all sections
    document.querySelectorAll('.admin-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(tabId).classList.add('active');
    
    // Add active class to clicked button
    event.target.classList.add('active');
    
    // Load data for specific tabs
    if (tabId === 'allBookings') {
        loadAllBookings();
    } else if (tabId === 'scheduleManagement') {
        loadSchedulesByRoute();
    }
}

// --- Counter Booking Functions (จองหน้างาน) ---
function updateCounterRouteInfo() {
    const select = document.getElementById('counterRoute');
    const option = select.options[select.selectedIndex];
    
    if (option.value) {
        document.getElementById('counterSummaryFrom').textContent = option.dataset.from;
        document.getElementById('counterSummaryTo').textContent = option.dataset.to;
        loadCounterSchedules();
    } else {
        document.getElementById('counterSummaryFrom').textContent = '-';
        document.getElementById('counterSummaryTo').textContent = '-';
        document.getElementById('counterSchedule').innerHTML = '<option value="">-- เลือกเวลา --</option>';
    }
    
    calculateCounterTotal();
}

function loadCounterSchedules() {
    const routeId = document.getElementById('counterRoute').value;
    const date = document.getElementById('counterDate').value;
    
    if (!routeId || !date) return;
    
    const schedules = db.getSchedulesByRoute(routeId, date);
    const scheduleSelect = document.getElementById('counterSchedule');
    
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

function updateCounterBookingInfo() {
    const scheduleSelect = document.getElementById('counterSchedule');
    const option = scheduleSelect.options[scheduleSelect.selectedIndex];
    
    if (option.value) {
        document.getElementById('counterSummaryTime').textContent = option.dataset.time + ' น.';
        document.getElementById('counterAvailableSeats').textContent = option.dataset.available + ' ที่นั่ง';
    } else {
        document.getElementById('counterSummaryTime').textContent = '-';
        document.getElementById('counterAvailableSeats').textContent = '-';
    }
    
    updateCounterSummaryDate();
    calculateCounterTotal();
}

function updateCounterSummaryDate() {
    const date = document.getElementById('counterDate').value;
    if (date) {
        const dateObj = new Date(date);
        const thaiDate = dateObj.toLocaleDateString('th-TH', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        document.getElementById('counterSummaryDate').textContent = thaiDate;
    }
}

function calculateCounterTotal() {
    const routeSelect = document.getElementById('counterRoute');
    const option = routeSelect.options[routeSelect.selectedIndex];
    const passengers = parseInt(document.getElementById('counterPassengers').value) || 0;
    const passengerType = parseFloat(document.getElementById('counterPassengerType').value);
    
    if (option.value && passengers > 0) {
        const basePrice = parseInt(option.dataset.price);
        const total = basePrice * passengers * passengerType;
        document.getElementById('counterTotalPrice').textContent = total.toFixed(0) + ' บาท';
    } else {
        document.getElementById('counterTotalPrice').textContent = '0 บาท';
    }
}

function bookCounterTicket() {
    const name = document.getElementById('counterName').value.trim();
    const phone = document.getElementById('counterPhone').value.trim();
    const routeSelect = document.getElementById('counterRoute');
    const scheduleSelect = document.getElementById('counterSchedule');
    const date = document.getElementById('counterDate').value;
    const passengers = parseInt(document.getElementById('counterPassengers').value);
    const passengerType = document.getElementById('counterPassengerType');
    
    // Validation
    if (!name) { alert('กรุณาระบุชื่อผู้โดยสาร'); return; }
    if (!phone) { alert('กรุณาระบุเบอร์โทรศัพท์'); return; }
    if (!routeSelect.value || !scheduleSelect.value || !date || !passengers) {
        alert('กรุณากรอกข้อมูลให้ครบถ้วน');
        return;
    }
    
    const routeOption = routeSelect.options[routeSelect.selectedIndex];
    const scheduleOption = scheduleSelect.options[scheduleSelect.selectedIndex];
    
    // Check schedule
    const schedule = db.schedules.find(s => s.id === scheduleSelect.value);
    if (!schedule) { alert('ไม่พบรอบเดินทางที่เลือก'); return; }
    
    const availableSeats = schedule.capacity - schedule.booked;
    if (availableSeats < passengers) { alert('ที่นั่งไม่เพียงพอ'); return; }
    
    const bookingData = {
        id: 'C' + Date.now(), // C = Counter booking
        userId: 'COUNTER',
        userName: name,
        userPhone: phone,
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
        total: parseFloat(document.getElementById('counterTotalPrice').textContent),
        status: 'paid', // จ่ายเงินสดหน้าเคาน์เตอร์ ถือว่าจ่ายแล้วทันที
        createdAt: new Date().toISOString(),
        bookingType: 'counter'
    };
    
    // Update schedule
    schedule.booked += passengers;
    db.saveData('schedules', db.schedules);
    
    // Save booking
    db.bookings.push(bookingData);
    db.saveData('bookings', db.bookings);
    
    // Show receipt
    showReceipt(bookingData);
    
    // Reset form and update dashboard
    resetCounterForm();
    updateDashboard();
    loadAllBookings(); // Refresh table if on All Bookings tab
}

function resetCounterForm() {
    document.getElementById('counterName').value = '';
    document.getElementById('counterPhone').value = '';
    document.getElementById('counterRoute').value = '';
    document.getElementById('counterSchedule').innerHTML = '<option value="">-- เลือกเวลา --</option>';
    document.getElementById('counterPassengers').value = '1';
    document.getElementById('counterPassengerType').selectedIndex = 0;
    
    document.getElementById('counterSummaryFrom').textContent = '-';
    document.getElementById('counterSummaryTo').textContent = '-';
    document.getElementById('counterSummaryDate').textContent = '-';
    document.getElementById('counterSummaryTime').textContent = '-';
    document.getElementById('counterAvailableSeats').textContent = '-';
    document.getElementById('counterTotalPrice').textContent = '0 บาท';
}

function showReceipt(booking) {
    const dateObj = new Date(booking.date);
    const thaiDate = dateObj.toLocaleDateString('th-TH', {
        year: 'numeric', month: 'long', day: 'numeric'
    });
    
    const issueDate = new Date().toLocaleString('th-TH', {
        year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });
    
    document.getElementById('receiptBookingId').textContent = booking.id;
    document.getElementById('receiptName').textContent = booking.userName;
    document.getElementById('receiptPhone').textContent = booking.userPhone || '-';
    document.getElementById('receiptRoute').textContent = booking.routeName;
    document.getElementById('receiptDate').textContent = thaiDate;
    document.getElementById('receiptTime').textContent = booking.time + ' น.';
    document.getElementById('receiptPassengers').textContent = booking.passengers + ' คน';
    document.getElementById('receiptPassengerType').textContent = booking.passengerType || '-';
    document.getElementById('receiptTotal').textContent = booking.total.toFixed(0) + ' บาท';
    document.getElementById('receiptIssueDate').textContent = issueDate;
    
    openModal('receiptModal');
}

function printReceipt() {
    window.print();
}

// --- Search Functions ---
function searchBookings() {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    if (!query) { alert('กรุณาใส่ข้อมูลที่ต้องการค้นหา'); return; }
    
    const allBookings = db.getAllBookings();
    const results = allBookings.filter(b => 
        b.id.toLowerCase().includes(query) ||
        b.userName.toLowerCase().includes(query) ||
        (b.userPhone && b.userPhone.includes(query))
    );
    
    displaySearchResults(results);
}

function displaySearchResults(results) {
    const container = document.getElementById('searchResults');
    
    if (results.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="text-align:center; padding: 2rem;">
                <div style="font-size: 3rem;">🔍</div>
                <p>ไม่พบการจองที่ค้นหา</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = `
        <h3 style="margin-bottom: 1rem;">พบ ${results.length} รายการ</h3>
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>รหัส</th>
                        <th>ชื่อ</th>
                        <th>เบอร์โทร</th>
                        <th>เส้นทาง</th>
                        <th>วันที่</th>
                        <th>เวลา</th>
                        <th>ที่นั่ง</th>
                        <th>ราคา</th>
                        <th>สถานะ</th>
                        <th>จัดการ</th>
                    </tr>
                </thead>
                <tbody>
                    ${results.map(booking => createBookingRow(booking)).join('')}
                </tbody>
            </table>
        </div>
    `;
}

// --- All Bookings Functions ---
function loadAllBookings() {
    const bookings = db.getAllBookings();
    const today = new Date().toISOString().split('T')[0];
    
    // โหลดเฉพาะของวันนี้ แต่เรียงเอาล่าสุดขึ้นก่อน
    const todayBookings = bookings.filter(b => b.date === today).reverse();
    
    const tbody = document.getElementById('allBookingsTable');
    
    if (todayBookings.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="10" style="text-align: center; padding: 3rem;">
                    ยังไม่มีการจองในวันนี้
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = todayBookings.map(booking => createBookingRow(booking)).join('');
}

function createBookingRow(booking) {
    const dateObj = new Date(booking.date);
    const thaiDate = dateObj.toLocaleDateString('th-TH', { day: 'numeric', month: 'short' });
    
    const statusConfig = {
        'pending': { text: 'รอชำระเงิน', class: 'status-pending', color: '#f59e0b' },
        'pending_verification': { text: 'รอตรวจสอบสลิป', class: 'status-info', color: '#3b82f6' },
        'paid': { text: 'ชำระแล้ว', class: 'status-paid', color: '#10b981' },
        'cancelled': { text: 'ยกเลิก', class: 'status-cancelled', color: '#ef4444' }
    };

    const config = statusConfig[booking.status] || { text: booking.status, class: '', color: 'gray' };
    
    // สร้างปุ่ม Action ตามสถานะ
    let actionButtons = '';
    
    if (booking.status === 'pending') {
        // รอชำระเงิน -> ปุ่มรับเงินสด / ยกเลิก
        actionButtons = `
            <button class="btn-small btn-pay" onclick="payCounterBooking('${booking.id}')" title="รับชำระเงินสด">💰 รับเงิน</button>
            <button class="btn-small btn-cancel" onclick="cancelCounterBooking('${booking.id}')" title="ยกเลิก">❌</button>
        `;
    } else if (booking.status === 'pending_verification') {
        // รอตรวจสอบสลิป -> ปุ่มตรวจสอบสลิป
        actionButtons = `
            <button class="btn-small" style="background:${config.color}; color:white;" onclick="checkPaymentSlip('${booking.id}')" title="ตรวจสอบสลิป">📄 ตรวจสลิป</button>
        `;
    } else if (booking.status === 'paid') {
        // จ่ายแล้ว -> ดูใบเสร็จ
        actionButtons = `
            <button class="btn-small btn-view" onclick="viewBookingReceipt('${booking.id}')" title="พิมพ์ใบเสร็จ">🖨️ ใบเสร็จ</button>
        `;
    }

    return `
        <tr>
            <td><strong>${booking.id}</strong></td>
            <td>${booking.userName}</td>
            <td>${booking.routeName}</td>
            <td>${thaiDate}</td>
            <td>${booking.time} น.</td>
            <td>${booking.passengers} คน</td>
            <td>${booking.total.toFixed(0)} บาท</td>
            <td>
                <span style="padding: 4px 8px; border-radius: 4px; background: ${config.color}20; color: ${config.color}; font-weight: bold; font-size: 0.9em;">
                    ${config.text}
                </span>
            </td>
            <td>
                <div class="action-buttons">
                    ${actionButtons}
                </div>
            </td>
        </tr>
    `;
}

// --- Payment & Slip Verification Logic ---

// 1. จ่ายเงินสดหน้าเคาน์เตอร์
function payCounterBooking(bookingId) {
    if (confirm('ยืนยันได้รับเงินเรียบร้อยแล้ว?')) {
        db.updateBookingStatus(bookingId, 'paid');
        updateDashboard();
        loadAllBookings();
        
        // ถามเพื่อพิมพ์ใบเสร็จทันที
        if(confirm('บันทึกสำเร็จ! ต้องการพิมพ์ใบเสร็จเลยหรือไม่?')) {
            viewBookingReceipt(bookingId);
        }
    }
}

// 2. ยกเลิกการจอง
function cancelCounterBooking(bookingId) {
    if (confirm('คุณแน่ใจหรือไม่ที่จะยกเลิกการจองนี้?')) {
        const result = db.cancelBooking(bookingId);
        alert(result.message);
        updateDashboard();
        loadAllBookings();
    }
}

// 3. ดูใบเสร็จ (สำหรับคนที่จ่ายแล้ว)
function viewBookingReceipt(bookingId) {
    const booking = db.bookings.find(b => b.id === bookingId);
    if (booking) {
        showReceipt(booking);
    }
}

// 4. ตรวจสอบสลิป (เหมือน Admin แต่ปรับให้เหมาะกับเคาน์เตอร์)
function checkPaymentSlip(bookingId) {
    const booking = db.bookings.find(b => b.id === bookingId);
    if (!booking || !booking.paymentSlip) {
        alert('ไม่พบข้อมูลสลิป');
        return;
    }

    // สร้าง Modal ชั่วคราว
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.style.zIndex = '9999';
    
    const slipData = booking.paymentSlip;
    const uploadTime = slipData.uploadDate ? new Date(slipData.uploadDate).toLocaleString('th-TH') : 'ไม่ระบุ';

    modal.innerHTML = `
        <div class="modal-content" style="max-width: 500px; text-align: center;">
            <span class="modal-close" onclick="this.closest('.modal').remove()">&times;</span>
            
            <h3 style="margin-bottom: 1rem;">ตรวจสอบหลักฐานการโอน</h3>
            <div style="text-align:left; background:#f3f4f6; padding:10px; border-radius:8px; font-size:0.9rem; margin-bottom:10px;">
                <p><strong>Booking ID:</strong> ${booking.id}</p>
                <p><strong>ลูกค้า:</strong> ${booking.userName}</p>
                <p><strong>ยอดเงิน:</strong> <span style="color:#0284c7; font-weight:bold; font-size:1.1em;">${booking.total.toFixed(2)} บาท</span></p>
                <p><strong>เวลาส่ง:</strong> ${uploadTime}</p>
            </div>
            
            <div style="background:#e5e7eb; padding:10px; border-radius:8px; margin-bottom:15px; min-height:200px; display:flex; align-items:center; justify-content:center;">
                <img src="${slipData.data}" alt="Slip" style="max-width:100%; max-height:50vh; box-shadow:0 2px 4px rgba(0,0,0,0.1);">
            </div>

            <div style="display: flex; gap: 10px; justify-content: center;">
                <button onclick="approveSlipCounter('${bookingId}')" style="background:#10b981; color:white; border:none; padding:10px 20px; border-radius:6px; cursor:pointer; font-weight:bold; flex:1;">
                    ✅ ยืนยันถูกต้อง
                </button>
                <button onclick="rejectSlipCounter('${bookingId}')" style="background:#ef4444; color:white; border:none; padding:10px 20px; border-radius:6px; cursor:pointer; font-weight:bold; flex:1;">
                    ❌ ปฏิเสธ
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
}

function approveSlipCounter(bookingId) {
    if (confirm('ยืนยันว่าสลิปถูกต้อง? สถานะจะเปลี่ยนเป็น "ชำระแล้ว"')) {
        document.querySelector('.modal.active').remove(); // ปิด Modal
        
        db.updateBookingStatus(bookingId, 'paid');
        updateDashboard();
        loadAllBookings();
        
        // Auto show receipt logic
        setTimeout(() => {
            if(confirm('อนุมัติเรียบร้อย! ต้องการพิมพ์ตั๋วเลยหรือไม่?')) {
                viewBookingReceipt(bookingId);
            }
        }, 300);
    }
}

function rejectSlipCounter(bookingId) {
    if (confirm('ปฏิเสธสลิปนี้? ลูกค้าจะต้องทำการชำระเงินใหม่')) {
        document.querySelector('.modal.active').remove(); // ปิด Modal
        
        const booking = db.bookings.find(b => b.id === bookingId);
        if (booking) {
            booking.status = 'pending';
            delete booking.paymentSlip; // ลบสลิปที่ไม่ผ่านออก
            db.saveData('bookings', db.bookings);
        }
        
        updateDashboard();
        loadAllBookings();
    }
}

// --- Schedule Management (เหมือนเดิม) ---
function loadSchedulesByRoute() {
    const routeId = document.getElementById('scheduleRouteSelect').value;
    const tbody = document.getElementById('scheduleTable');
    
    let schedules = routeId ? db.schedules.filter(s => s.routeId === routeId) : db.schedules;
    
    const routeNames = {
        '1': 'มหาสารคาม - กันทรวิชัย',
        '2': 'มหาสารคาม - ร้อยเอ็ด',
        '3': 'มหาสารคาม - ขอนแก่น',
        '4': 'มหาสารคาม - นาดูน',
        '5': 'วนรอบในเมืองมหาสารคาม'
    };
    
    tbody.innerHTML = schedules.map(schedule => {
        const available = schedule.capacity - schedule.booked;
        const percentage = ((schedule.booked / schedule.capacity) * 100).toFixed(0);
        const percentageColor = percentage >= 80 ? 'var(--danger-color)' : 
                                percentage >= 50 ? 'var(--warning-color)' : 
                                'var(--success-color)';
        
        return `
            <tr>
                <td>${schedule.id}</td>
                <td>${routeNames[schedule.routeId]}</td>
                <td>${schedule.time} น.</td>
                <td>${schedule.capacity}</td>
                <td>${schedule.booked}</td>
                <td style="color: ${available > 0 ? 'var(--success-color)' : 'var(--danger-color)'}; font-weight: 700;">
                    ${available}
                </td>
                <td>
                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                        <div style="flex: 1; background: #e5e7eb; height: 20px; border-radius: 10px; overflow: hidden;">
                            <div style="width: ${percentage}%; height: 100%; background: ${percentageColor}; transition: all 0.3s;"></div>
                        </div>
                        <span style="color: ${percentageColor}; font-weight: 700;">${percentage}%</span>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

// Modal Utility Functions
function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}
function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}