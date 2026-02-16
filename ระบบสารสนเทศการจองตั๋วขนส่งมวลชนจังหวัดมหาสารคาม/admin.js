// Admin Panel JavaScript - Updated for Payment Verification
document.addEventListener('DOMContentLoaded', function() {
    updateDateTime();
    setInterval(updateDateTime, 1000);
    loadDashboardStats();
    loadRecentActivity();
    loadBookings();
    loadUsers();
    loadSchedules();
});

function updateDateTime() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    };
    document.getElementById('currentDateTime').textContent = now.toLocaleString('th-TH', options);
}

function showAdminSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.admin-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active from all menu items
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(sectionId).classList.add('active');
    
    // Add active to clicked menu item
    event.currentTarget.classList.add('active');
    
    // Load data for specific sections
    switch(sectionId) {
        case 'dashboard':
            loadDashboardStats();
            loadRecentActivity();
            break;
        case 'bookings':
            loadBookings();
            break;
        case 'users':
            loadUsers();
            break;
        case 'schedules':
            loadSchedules();
            break;
    }
}

function loadDashboardStats() {
    const allBookings = db.getAllBookings();
    const allUsers = db.users;
    
    const totalBookings = allBookings.length;
    const paidBookings = allBookings.filter(b => b.status === 'paid').length;
    
    // นับรวม Pending และ Pending Verification
    const pendingCount = allBookings.filter(b => b.status === 'pending').length;
    const verifyCount = allBookings.filter(b => b.status === 'pending_verification').length;
    const totalPending = pendingCount + verifyCount;
    
    const totalUsers = allUsers.length;
    
    const revenue = allBookings
        .filter(b => b.status === 'paid')
        .reduce((sum, b) => sum + b.total, 0);
    
    document.getElementById('statTotalBookings').textContent = totalBookings.toLocaleString();
    document.getElementById('statPaidBookings').textContent = paidBookings.toLocaleString();
    
    // แสดงจำนวนรอชำระ และวงเล็บรอตรวจสอบถ้ามี
    const pendingElem = document.getElementById('statPendingBookings');
    if (verifyCount > 0) {
        pendingElem.innerHTML = `${totalPending.toLocaleString()} <span style="font-size:0.6em; color:#f59e0b; display:block;">(รอตรวจ ${verifyCount})</span>`;
    } else {
        pendingElem.textContent = totalPending.toLocaleString();
    }
    
    document.getElementById('statTotalUsers').textContent = totalUsers.toLocaleString();
    document.getElementById('statRevenue').textContent = revenue.toLocaleString();
}

function loadRecentActivity() {
    const bookings = db.getAllBookings().slice(-10).reverse();
    const container = document.getElementById('activityFeed');
    
    if (bookings.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #6b7280;">ยังไม่มีกิจกรรม</p>';
        return;
    }
    
    container.innerHTML = bookings.map(booking => {
        const time = new Date(booking.createdAt).toLocaleString('th-TH', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        const statusText = {
            'paid': 'ชำระเงินแล้ว',
            'pending': 'รอชำระเงิน',
            'pending_verification': 'รอตรวจสอบสลิป',
            'cancelled': 'ยกเลิก'
        };
        
        const icon = {
            'paid': '✅',
            'pending': '⏳',
            'pending_verification': '📄',
            'cancelled': '❌'
        };
        
        return `
            <div class="activity-item">
                <div style="display: flex; justify-content: space-between; align-items: start;">
                    <div>
                        <strong>${icon[booking.status] || '❓'} ${booking.userName}</strong> 
                        ${statusText[booking.status] || booking.status} - ${booking.routeName}
                        <div class="activity-time">${time}</div>
                    </div>
                    <span style="font-weight: 700; color: #3b82f6;">${booking.total.toFixed(0)} บาท</span>
                </div>
            </div>
        `;
    }).join('');
}

// ปรับปรุงฟังก์ชัน loadBookings ให้รับ parameter optional เพื่อใช้ร่วมกับ filter ได้
function loadBookings(filteredData = null) {
    const bookings = filteredData || db.getAllBookings();
    const tbody = document.getElementById('bookingsTableBody');
    
    if (bookings.length === 0) {
        tbody.innerHTML = '<tr><td colspan="10" style="text-align: center; padding: 3rem;">ยังไม่มีการจอง</td></tr>';
        return;
    }
    
    // เรียงลำดับล่าสุดขึ้นก่อน ถ้าไม่ได้ผ่านการ filter
    const displayBookings = filteredData ? bookings : [...bookings].reverse();
    
    tbody.innerHTML = displayBookings.map(booking => {
        const dateObj = new Date(booking.date);
        const thaiDate = dateObj.toLocaleDateString('th-TH', {
            day: 'numeric',
            month: 'short',
            year: '2-digit'
        });
        
        const statusClass = {
            'paid': 'badge-success',
            'pending': 'badge-warning',
            'pending_verification': 'badge-info', // สีฟ้า
            'cancelled': 'badge-danger'
        };
        
        const statusText = {
            'paid': 'ชำระแล้ว',
            'pending': 'รอชำระ',
            'pending_verification': 'รอตรวจสอบ',
            'cancelled': 'ยกเลิก'
        };

        // Logic ปุ่ม Action
        let actionButtons = '';
        
        if (booking.status === 'pending_verification') {
            // กรณีรอตรวจสอบสลิป
            actionButtons = `
                <button class="btn-icon" onclick="checkPaymentSlip('${booking.id}')" title="ตรวจสอบสลิป" style="background-color: #3b82f6; color: white;">📄 ตรวจสอบ</button>
            `;
        } else if (booking.status === 'pending') {
            // กรณีรอชำระปกติ (ไม่มีสลิป)
            actionButtons = `
                <button class="btn-icon" onclick="updateBookingStatus('${booking.id}', 'paid')" title="อนุมัติชำระเงิน (เงินสด/อื่นๆ)">✅</button>
                <button class="btn-icon" onclick="updateBookingStatus('${booking.id}', 'cancelled')" title="ยกเลิก">❌</button>
            `;
        } else if (booking.status === 'paid') {
            // กรณีจ่ายแล้ว
            actionButtons = `
                <button class="btn-icon" onclick="viewBookingDetails('${booking.id}')" title="ดูรายละเอียด">👁️</button>
                ${booking.paymentSlip ? `<button class="btn-icon" onclick="checkPaymentSlip('${booking.id}')" title="ดูสลิปย้อนหลัง">📄</button>` : ''}
            `;
        } else {
            // กรณียกเลิกแล้ว
            actionButtons = `
                <button class="btn-icon" onclick="deleteBooking('${booking.id}')" title="ลบ">🗑️</button>
            `;
        }
        
        return `
            <tr>
                <td><strong>${booking.id}</strong></td>
                <td>${booking.userName}</td>
                <td>${booking.userPhone || '-'}</td>
                <td>${booking.routeName}</td>
                <td>${thaiDate}</td>
                <td>${booking.time} น.</td>
                <td>${booking.passengers} คน</td>
                <td><strong>${booking.total.toFixed(0)}</strong> บาท</td>
                <td><span class="badge ${statusClass[booking.status] || 'badge-secondary'}">${statusText[booking.status] || booking.status}</span></td>
                <td>
                    <div style="display: flex; gap: 5px;">
                        ${actionButtons}
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

function filterBookings() {
    const searchTerm = document.getElementById('bookingSearch').value.toLowerCase();
    const statusFilter = document.getElementById('bookingStatusFilter').value;
    
    let bookings = db.getAllBookings();
    
    // Filter by search term
    if (searchTerm) {
        bookings = bookings.filter(b => 
            b.id.toLowerCase().includes(searchTerm) ||
            b.userName.toLowerCase().includes(searchTerm) ||
            (b.userPhone && b.userPhone.includes(searchTerm))
        );
    }
    
    // Filter by status
    if (statusFilter) {
        bookings = bookings.filter(b => b.status === statusFilter);
    }
    
    // Re-render table with filtered data using the updated main function
    loadBookings(bookings.reverse());
}

function refreshBookings() {
    loadBookings();
    showNotification('รีเฟรชข้อมูลสำเร็จ', 'success');
}

function updateBookingStatus(bookingId, newStatus) {
    const message = newStatus === 'paid' ? 'อนุมัติการชำระเงิน' : 'ยกเลิกการจอง';
    
    if (confirm(`คุณแน่ใจหรือไม่ที่จะ${message}?`)) {
        if (newStatus === 'cancelled') {
            db.cancelBooking(bookingId);
        } else {
            db.updateBookingStatus(bookingId, newStatus);
        }
        
        loadBookings();
        loadDashboardStats();
        loadRecentActivity();
        showNotification(`${message}สำเร็จ`, 'success');
    }
}

// --- NEW FUNCTION: Check Payment Slip ---
function checkPaymentSlip(bookingId) {
    const booking = db.bookings.find(b => b.id === bookingId);
    if (!booking || !booking.paymentSlip) {
        showNotification('ไม่พบข้อมูลสลิป หรือสลิปถูกลบไปแล้ว', 'error');
        return;
    }

    // สร้าง Modal
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.style.zIndex = '9999';
    
    const slipData = booking.paymentSlip;
    const uploadTime = slipData.uploadDate ? new Date(slipData.uploadDate).toLocaleString('th-TH') : 'ไม่ระบุเวลา';

    modal.innerHTML = `
        <div class="modal-content" style="max-width: 500px; text-align: center; animation: slideUp 0.3s ease-out;">
            <span class="modal-close" onclick="this.closest('.modal').remove()">&times;</span>
            
            <h3 style="margin-bottom: 1rem;">ตรวจสอบหลักฐานการโอนเงิน</h3>
            <div style="text-align: left; background: #f9fafb; padding: 10px; border-radius: 8px; font-size: 0.9rem; margin-bottom: 15px;">
                <p><strong>Booking ID:</strong> ${booking.id}</p>
                <p><strong>ลูกค้า:</strong> ${booking.userName}</p>
                <p><strong>ยอดที่ต้องชำระ:</strong> <span style="color: #0284c7; font-weight: bold; font-size: 1.1em;">${booking.total.toFixed(2)} บาท</span></p>
                <p><strong>เวลาอัปโหลด:</strong> ${uploadTime}</p>
            </div>
            
            <div style="background: #e5e7eb; padding: 10px; border-radius: 8px; margin-bottom: 20px; display: flex; align-items: center; justify-content: center; min-height: 200px;">
                <img src="${slipData.data}" alt="Payment Slip" style="max-width: 100%; max-height: 60vh; border-radius: 4px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
            </div>

            ${booking.status === 'pending_verification' ? `
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                <button onclick="approveSlip('${bookingId}')" class="btn-primary" style="background: #10b981; justify-content: center;">
                    ✅ อนุมัติ (ถูกต้อง)
                </button>
                <button onclick="rejectSlip('${bookingId}')" class="btn-primary" style="background: #ef4444; justify-content: center;">
                    ❌ ปฏิเสธ (ไม่ถูกต้อง)
                </button>
            </div>
            ` : `
            <button onclick="this.closest('.modal').remove()" class="btn-secondary" style="width: 100%;">
                ปิดหน้าต่าง
            </button>
            `}
        </div>
    `;

    document.body.appendChild(modal);
}

function approveSlip(bookingId) {
    if (confirm('ยืนยันว่าสลิปถูกต้อง และต้องการเปลี่ยนสถานะเป็น "ชำระแล้ว"?')) {
        document.querySelector('.modal.active').remove();
        
        // อัปเดตสถานะ
        db.updateBookingStatus(bookingId, 'paid');
        
        loadBookings();
        loadDashboardStats();
        loadRecentActivity();
        showNotification('อนุมัติการชำระเงินเรียบร้อย ✅', 'success');
    }
}

function rejectSlip(bookingId) {
    const reason = prompt('กรุณาระบุเหตุผลที่ปฏิเสธ (เพื่อให้ลูกค้าทราบ):', 'ยอดเงินไม่ถูกต้อง / สลิปซ้ำ');
    if (reason) {
        document.querySelector('.modal.active').remove();
        
        const booking = db.bookings.find(b => b.id === bookingId);
        if (booking) {
            // กลับสถานะเป็น pending เพื่อให้ลูกค้าจ่ายใหม่
            booking.status = 'pending';
            // บันทึกเหตุผล (ถ้าต้องการทำระบบแจ้งเตือนลูกค้าในอนาคต)
            booking.rejectReason = reason;
            
            // ลบสลิปเดิมออกเพื่อให้ลูกค้าอัปใหม่
            delete booking.paymentSlip; 
            
            db.saveData('bookings', db.bookings);
        }
        
        loadBookings();
        loadDashboardStats();
        loadRecentActivity();
        showNotification('ปฏิเสธสลิปเรียบร้อย สถานะกลับเป็น "รอชำระ" ❌', 'info');
    }
}
// --- END NEW FUNCTION ---

function deleteBooking(bookingId) {
    if (confirm('คุณแน่ใจหรือไม่ที่จะลบการจองนี้?')) {
        const index = db.bookings.findIndex(b => b.id === bookingId);
        if (index > -1) {
            db.bookings.splice(index, 1);
            db.saveData('bookings', db.bookings);
            loadBookings();
            loadDashboardStats();
            showNotification('ลบการจองสำเร็จ', 'success');
        }
    }
}

function viewBookingDetails(bookingId) {
    const booking = db.bookings.find(b => b.id === bookingId);
    if (booking) {
        alert(`รายละเอียดการจอง\n\nรหัส: ${booking.id}\nชื่อ: ${booking.userName}\nเส้นทาง: ${booking.routeName}\nวันที่: ${booking.date}\nเวลา: ${booking.time}\nผู้โดยสาร: ${booking.passengers} คน\nราคา: ${booking.total} บาท\nสถานะ: ${booking.status}`);
    }
}

function loadUsers() {
    const users = db.users;
    const tbody = document.getElementById('usersTableBody');
    
    if (users.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 3rem;">ยังไม่มีสมาชิก</td></tr>';
        return;
    }
    
    tbody.innerHTML = users.map(user => {
        const createdDate = new Date(user.createdAt).toLocaleDateString('th-TH', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
        
        const userBookings = db.bookings.filter(b => b.userId === user.id);
        
        return `
            <tr>
                <td><strong>${user.id}</strong></td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.phone}</td>
                <td>${createdDate}</td>
                <td><span class="badge badge-info">${userBookings.length}</span></td>
                <td>
                    <button class="btn-icon" onclick="viewUserDetails('${user.id}')" title="ดูรายละเอียด">👁️</button>
                    <button class="btn-icon" onclick="deleteUser('${user.id}')" title="ลบ">🗑️</button>
                </td>
            </tr>
        `;
    }).join('');
}

function filterUsers() {
    const searchTerm = document.getElementById('userSearch').value.toLowerCase();
    
    if (!searchTerm) {
        loadUsers();
        return;
    }
    
    const users = db.users.filter(u => 
        u.name.toLowerCase().includes(searchTerm) ||
        u.email.toLowerCase().includes(searchTerm) ||
        u.phone.includes(searchTerm)
    );
    
    const tbody = document.getElementById('usersTableBody');
    
    if (users.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 3rem;">ไม่พบข้อมูล</td></tr>';
        return;
    }
    
    // Render filtered users logic (simplified for this update)
    // For full implementation, loadUsers should also accept filteredData like loadBookings
    // But keeping existing logic for Users section
    tbody.innerHTML = users.map(user => {
        // ... (duplicate rendering logic, or refactor loadUsers similar to loadBookings)
        // For brevity in this answer, assuming original logic works or user can copy render part
        const createdDate = new Date(user.createdAt).toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' });
        const userBookings = db.bookings.filter(b => b.userId === user.id);
        return `
            <tr>
                <td><strong>${user.id}</strong></td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.phone}</td>
                <td>${createdDate}</td>
                <td><span class="badge badge-info">${userBookings.length}</span></td>
                <td>
                    <button class="btn-icon" onclick="viewUserDetails('${user.id}')" title="ดูรายละเอียด">👁️</button>
                    <button class="btn-icon" onclick="deleteUser('${user.id}')" title="ลบ">🗑️</button>
                </td>
            </tr>
        `;
    }).join('');
}

function refreshUsers() {
    loadUsers();
    showNotification('รีเฟรชข้อมูลสำเร็จ', 'success');
}

function viewUserDetails(userId) {
    const user = db.users.find(u => u.id === userId);
    const userBookings = db.bookings.filter(b => b.userId === userId);
    
    if (user) {
        alert(`รายละเอียดสมาชิก\n\nID: ${user.id}\nชื่อ: ${user.name}\nอีเมล: ${user.email}\nเบอร์โทร: ${user.phone}\nสมัครเมื่อ: ${new Date(user.createdAt).toLocaleString('th-TH')}\n\nจำนวนการจอง: ${userBookings.length} ครั้ง`);
    }
}

function deleteUser(userId) {
    if (confirm('คุณแน่ใจหรือไม่ที่จะลบสมาชิกนี้?\n(การจองของสมาชิกจะไม่ถูกลบ)')) {
        const index = db.users.findIndex(u => u.id === userId);
        if (index > -1) {
            db.users.splice(index, 1);
            db.saveData('users', db.users);
            loadUsers();
            loadDashboardStats();
            showNotification('ลบสมาชิกสำเร็จ', 'success');
        }
    }
}

function exportUsers() {
    const users = db.users;
    const csv = 'ID,ชื่อ,อีเมล,เบอร์โทร,วันที่สมัคร\n' + 
                users.map(u => `${u.id},${u.name},${u.email},${u.phone},${u.createdAt}`).join('\n');
    
    downloadCSV(csv, 'users.csv');
    showNotification('Export ข้อมูลสมาชิกสำเร็จ', 'success');
}

function loadSchedules() {
    const schedules = db.schedules;
    const tbody = document.getElementById('schedulesTableBody');
    
    const routeNames = {
        '1': 'มหาสารคาม - กันทรวิชัย',
        '2': 'มหาสารคาม - ร้อยเอ็ด',
        '3': 'มหาสารคาม - ขอนแก่น',
        '4': 'มหาสารคาม - นาดูน',
        '5': 'ในเมืองมหาสารคาม'
    };
    
    const durations = { '1': 45, '2': 75, '3': 90, '4': 60, '5': 30 };
    
    tbody.innerHTML = schedules.map(schedule => {
        const available = schedule.capacity - schedule.booked;
        const percentage = ((schedule.booked / schedule.capacity) * 100).toFixed(0);
        
        const [hours, minutes] = schedule.time.split(':');
        const departTime = new Date();
        departTime.setHours(parseInt(hours), parseInt(minutes));
        const arrivalTime = new Date(departTime.getTime() + durations[schedule.routeId] * 60000);
        const arrivalTimeStr = arrivalTime.toTimeString().substring(0, 5);
        
        const percentageColor = percentage >= 80 ? '#ef4444' : percentage >= 50 ? '#f59e0b' : '#10b981';
        const statusClass = available > 0 ? 'badge-success' : 'badge-danger';
        const statusText = available > 0 ? 'ว่าง' : 'เต็ม';
        
        return `
            <tr>
                <td><strong>${schedule.id}</strong></td>
                <td>${routeNames[schedule.routeId]}</td>
                <td><strong>${schedule.time}</strong> น.</td>
                <td>${arrivalTimeStr} น.</td>
                <td>${schedule.capacity}</td>
                <td>${schedule.booked}</td>
                <td style="color: ${available > 0 ? '#10b981' : '#ef4444'}; font-weight: 700;">
                    ${available}
                </td>
                <td><span class="badge ${statusClass}">${statusText}</span></td>
                <td>
                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                        <div style="flex: 1; background: #e5e7eb; height: 20px; border-radius: 10px; overflow: hidden;">
                            <div style="width: ${percentage}%; height: 100%; background: ${percentageColor}; transition: all 0.3s;"></div>
                        </div>
                        <span style="color: ${percentageColor}; font-weight: 700; min-width: 45px;">${percentage}%</span>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

function loadSchedulesByRoute() {
    const routeId = document.getElementById('scheduleRouteFilter').value;
    
    if (!routeId) {
        loadSchedules();
        return;
    }
    
    const schedules = db.schedules.filter(s => s.routeId === routeId);
    const tbody = document.getElementById('schedulesTableBody');
    
    if (schedules.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9" style="text-align: center; padding: 3rem;">ไม่พบข้อมูล</td></tr>';
        return;
    }
    
    // Using manual render to avoid complexity with loadSchedules argument
    // Ideally refactor loadSchedules like loadBookings
    // For now, reusing loadSchedules but replacing data source temporarily (hacky but works for copy-paste)
    const originalSchedules = db.schedules;
    db.schedules = schedules;
    loadSchedules();
    db.schedules = originalSchedules; // Restore
}

function generateReport() {
    const reportType = document.getElementById('reportType').value;
    const startDate = document.getElementById('reportStartDate').value;
    const endDate = document.getElementById('reportEndDate').value;
    
    if (!startDate || !endDate) {
        showNotification('กรุณาเลือกวันที่', 'error');
        return;
    }
    
    const bookings = db.bookings.filter(b => {
        const bookingDate = new Date(b.date);
        const start = new Date(startDate);
        const end = new Date(endDate);
        return bookingDate >= start && bookingDate <= end;
    });
    
    const totalBookings = bookings.length;
    const paidBookings = bookings.filter(b => b.status === 'paid');
    const totalRevenue = paidBookings.reduce((sum, b) => sum + b.total, 0);
    const totalPassengers = bookings.reduce((sum, b) => sum + b.passengers, 0);
    
    const reportContent = `
        <div class="content-card">
            <h3>รายงาน${reportType === 'daily' ? 'รายวัน' : reportType === 'weekly' ? 'รายสัปดาห์' : reportType === 'monthly' ? 'รายเดือน' : 'รายปี'}</h3>
            <p>ช่วงเวลา: ${new Date(startDate).toLocaleDateString('th-TH')} - ${new Date(endDate).toLocaleDateString('th-TH')}</p>
            
            <div class="stats-grid" style="margin-top: 2rem;">
                <div class="stat-card blue">
                    <div class="stat-value">${totalBookings}</div>
                    <div class="stat-label">การจองทั้งหมด</div>
                </div>
                <div class="stat-card green">
                    <div class="stat-value">${paidBookings.length}</div>
                    <div class="stat-label">ชำระแล้ว</div>
                </div>
                <div class="stat-card yellow">
                    <div class="stat-value">${totalPassengers}</div>
                    <div class="stat-label">ผู้โดยสารทั้งหมด</div>
                </div>
                <div class="stat-card red">
                    <div class="stat-value">${totalRevenue.toLocaleString()}</div>
                    <div class="stat-label">รายได้ (บาท)</div>
                </div>
            </div>
            
            <div style="margin-top: 2rem;">
                <button class="filter-btn" onclick="exportReport()">📥 Export รายงาน</button>
            </div>
        </div>
    `;
    
    document.getElementById('reportContent').innerHTML = reportContent;
    showNotification('สร้างรายงานสำเร็จ', 'success');
}

function exportReport() {
    const bookings = db.bookings;
    const csv = 'รหัส,ชื่อผู้โดยสาร,เส้นทาง,วันที่,เวลา,ผู้โดยสาร,ราคา,สถานะ\n' + 
                bookings.map(b => `${b.id},${b.userName},${b.routeName},${b.date},${b.time},${b.passengers},${b.total},${b.status}`).join('\n');
    
    downloadCSV(csv, 'report.csv');
    showNotification('Export รายงานสำเร็จ', 'success');
}

function exportData() {
    const data = {
        users: db.users,
        bookings: db.bookings,
        schedules: db.schedules,
        exportDate: new Date().toISOString()
    };
    
    const json = JSON.stringify(data, null, 2);
    downloadFile(json, 'backup.json', 'application/json');
    showNotification('Export ข้อมูลสำเร็จ', 'success');
}

function backupData() {
    if (confirm('สำรองข้อมูลทั้งหมด?')) {
        exportData();
    }
}

function resetData() {
    if (confirm('คุณแน่ใจหรือไม่ที่จะรีเซ็ตระบบ?\n\nการกระทำนี้จะลบข้อมูลทั้งหมดและไม่สามารถกู้คืนได้!')) {
        if (confirm('ยืนยันอีกครั้ง: ลบข้อมูลทั้งหมด?')) {
            localStorage.clear();
            db.users = [];
            db.bookings = [];
            db.schedules = db.initializeSchedules();
            
            showNotification('รีเซ็ตระบบสำเร็จ', 'success');
            setTimeout(() => location.reload(), 1500);
        }
    }
}

function clearOldData() {
    if (confirm('ลบข้อมูลการจองที่เก่ากว่า 30 วัน?')) {
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        
        const before = db.bookings.length;
        db.bookings = db.bookings.filter(b => new Date(b.date) > thirtyDaysAgo);
        db.saveData('bookings', db.bookings);
        
        const deleted = before - db.bookings.length;
        showNotification(`ลบข้อมูลเก่า ${deleted} รายการสำเร็จ`, 'success');
        loadBookings();
        loadDashboardStats();
    }
}

// Utility Functions
function downloadCSV(csv, filename) {
    const BOM = '\uFEFF';
    const blob = new Blob([BOM + csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
}

function downloadFile(content, filename, contentType) {
    const blob = new Blob([content], { type: contentType });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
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