// Payment System Enhancement - เพิ่มในไฟล์ app.js

// เพิ่มฟังก์ชันสำหรับการชำระเงิน

// ข้อมูลบัญชีธนาคาร
const bankAccounts = {
    kbank: {
        name: 'ธนาคารกสิกรไทย',
        accountName: 'สถานีขนส่งจังหวัดมหาสารคาม',
        accountNumber: '123-4-56789-0',
        logo: '🏦'
    },
    scb: {
        name: 'ธนาคารไทยพาณิชย์',
        accountName: 'สถานีขนส่งจังหวัดมหาสารคาม',
        accountNumber: '456-7-89012-3',
        logo: '🏦'
    },
    bbl: {
        name: 'ธนาคารกรุงเทพ',
        accountName: 'สถานีขนส่งจังหวัดมหาสารคาม',
        accountNumber: '789-0-12345-6',
        logo: '🏦'
    },
    promptpay: {
        name: 'พร้อมเพย์',
        accountName: 'สถานีขนส่งจังหวัดมหาสารคาม',
        accountNumber: '0431112340',
        logo: '📱'
    }
}; // <--- สำคัญมาก! ต้องมีตัวนี้ปิดท้ายครับ

// ฟังก์ชันสร้าง QR Code
function generateQRCode(bookingId, amount) {
    // ใช้ API สร้าง QR Code
    const qrData = `|BOOKING:${bookingId}|AMOUNT:${amount}|ACCOUNT:${bankAccounts.promptpay.accountNumber}`;
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(qrData)}`;
    return qrCodeUrl;
}

// ฟังก์ชันแสดงหน้าชำระเงิน
function showPaymentModal(bookingId, amount) {
    const booking = db.bookings.find(b => b.id === bookingId);
    if (!booking) return;

    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.id = 'paymentModal';
    
    const qrCodeUrl = generateQRCode(bookingId, amount);
    
    modal.innerHTML = `
        <div class="modal-content payment-modal" style="max-width: 800px;">
            <span class="modal-close" onclick="closePaymentModal()">&times;</span>
            
            <h2 style="text-align: center; margin-bottom: 2rem;">💳 ชำระเงิน</h2>
            
            <div class="payment-summary" style="background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%); padding: 2rem; border-radius: 15px; margin-bottom: 2rem;">
                <h3 style="text-align: center; margin-bottom: 1rem;">สรุปการจอง</h3>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                    <div><strong>รหัสการจอง:</strong></div><div>${bookingId}</div>
                    <div><strong>เส้นทาง:</strong></div><div>${booking.routeName}</div>
                    <div><strong>วันที่:</strong></div><div>${new Date(booking.date).toLocaleDateString('th-TH')}</div>
                    <div><strong>เวลา:</strong></div><div>${booking.time} น.</div>
                    <div><strong>ผู้โดยสาร:</strong></div><div>${booking.passengers} คน</div>
                </div>
                <div style="text-align: center; margin-top: 1.5rem; padding-top: 1.5rem; border-top: 2px solid #0284c7;">
                    <div style="font-size: 1.2rem; color: #6b7280;">ยอดชำระ</div>
                    <div style="font-size: 2.5rem; font-weight: 700; color: #0284c7;">${amount.toFixed(2)} บาท</div>
                </div>
            </div>

            <div class="payment-methods-tabs" style="display: flex; gap: 1rem; margin-bottom: 2rem; border-bottom: 2px solid #e5e7eb;">
                <button class="payment-tab active" onclick="showPaymentTab('qrcode')" data-tab="qrcode">
                    📱 QR Code
                </button>
                <button class="payment-tab" onclick="showPaymentTab('bank')" data-tab="bank">
                    🏦 โอนผ่านธนาคาร
                </button>
                <button class="payment-tab" onclick="showPaymentTab('counter')" data-tab="counter">
                    🏪 ชำระหน้าเคาน์เตอร์
                </button>
            </div>

            <!-- QR Code Payment -->
            <div class="payment-tab-content active" id="qrcode-content">
                <div style="text-align: center;">
                    <h3 style="margin-bottom: 1rem;">สแกน QR Code เพื่อชำระเงิน</h3>
             

                   <div class="qr-section">
    <!-- แทนที่ QR Code Generator ด้วยรูปจริง -->
    <img src="images/payment/promptpay-qr.jpg" alt="QR Code" style="width: 300px; height: 365px;">
</div>
                    
                    <div style="margin-top: 2rem; background: #fef3c7; padding: 1.5rem; border-radius: 10px;">
                        <p style="font-size: 1.1rem; line-height: 1.8;">
                            <strong>📱 วิธีการชำระ:</strong><br>
                            1. เปิดแอปธนาคารของคุณ<br>
                            2. เลือก "สแกน QR Code"<br>
                            3. สแกน QR Code ด้านบน<br>
                            4. ตรวจสอบยอดเงินและยืนยันการโอน<br>
                            5. แคปหน้าจอสลิปและอัพโหลดด้านล่าง
                        </p>
                    </div>

                    <div style="margin-top: 2rem; padding: 1.5rem; background: #f9fafb; border-radius: 10px;">
                        <h4>อัพโหลดสลิปการโอนเงิน</h4>
                        <input type="file" id="paymentSlip" accept="image/*" style="margin: 1rem 0; padding: 1rem; border: 2px dashed #d1d5db; border-radius: 8px; width: 100%;">
                        <button class="btn-primary" onclick="uploadPaymentSlip('${bookingId}')">
                            📤 อัพโหลดสลิป
                        </button>
                    </div>
                </div>
            </div>

            <!-- Bank Transfer Payment -->
            <div class="payment-tab-content" id="bank-content" style="display: none;">
                <h3 style="text-align: center; margin-bottom: 2rem;">โอนเงินผ่านธนาคาร</h3>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem;">
                    ${Object.keys(bankAccounts).map(key => {
                        const bank = bankAccounts[key];
                        return `
                            <div class="bank-card" style="background: white; padding: 2rem; border-radius: 15px; box-shadow: 0 5px 15px rgba(0,0,0,0.1); cursor: pointer; transition: all 0.3s;" onclick="selectBank('${key}')">
                                <div style="font-size: 3rem; text-align: center; margin-bottom: 1rem;">${bank.logo}</div>
                                



                                <h4 style="text-align: center; margin-bottom: 1rem;">${bank.name}</h4>
                                <div style="text-align: center;">
                                    <p><strong>ชื่อบัญชี:</strong><br>${bank.accountName}</p>
                                    <p style="font-size: 1.5rem; font-weight: 700; color: #0284c7; margin-top: 1rem;">
                                        ${bank.accountNumber}
                                    </p>
                                    <button class="btn-secondary" style="margin-top: 1rem;" onclick="copyAccountNumber('${bank.accountNumber}'); event.stopPropagation();">
                                        📋 คัดลอกเลขบัญชี
                                    </button>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>

                <div style="margin-top: 2rem; background: #fef3c7; padding: 1.5rem; border-radius: 10px;">
                    <p style="font-size: 1.1rem; line-height: 1.8;">
                        <strong>🏦 วิธีการโอนเงิน:</strong><br>
                        1. เลือกธนาคารที่ต้องการโอน<br>
                        2. คัดลอกเลขบัญชี<br>
                        3. โอนเงินจำนวน <strong style="color: #dc2626;">${amount.toFixed(2)} บาท</strong><br>
                        4. ถ่ายภาพสลิปหรือแคปหน้าจอ<br>
                        5. อัพโหลดสลิปด้านล่าง
                    </p>
                </div>

                <div style="margin-top: 2rem; padding: 1.5rem; background: #f9fafb; border-radius: 10px;">
                    <h4>อัพโหลดสลิปการโอนเงิน</h4>
                    <input type="file" id="paymentSlipBank" accept="image/*" style="margin: 1rem 0; padding: 1rem; border: 2px dashed #d1d5db; border-radius: 8px; width: 100%;">
                    <button class="btn-primary" onclick="uploadPaymentSlip('${bookingId}', 'bank')">
                        📤 อัพโหลดสลิป
                    </button>
                </div>
            </div>

            <!-- Counter Payment -->
            <div class="payment-tab-content" id="counter-content" style="display: none;">
                <div style="text-align: center;">
                    <div style="font-size: 5rem; margin-bottom: 2rem;">🏪</div>
                    <h3 style="margin-bottom: 2rem;">ชำระเงินหน้าเคาน์เตอร์</h3>
                    
                    <div style="background: #dbeafe; padding: 2rem; border-radius: 15px; margin-bottom: 2rem;">
                        <h4 style="margin-bottom: 1rem;">รหัสการจอง</h4>
                        <div style="font-size: 3rem; font-weight: 700; color: #0284c7; letter-spacing: 0.5rem;">
                            ${bookingId}
                        </div>
                        <button class="btn-secondary" style="margin-top: 1rem;" onclick="copyBookingId('${bookingId}')">
                            📋 คัดลอกรหัส
                        </button>
                    </div>

                    <div style="background: #fef3c7; padding: 1.5rem; border-radius: 10px; text-align: left;">
                        <p style="font-size: 1.1rem; line-height: 1.8;">
                            <strong>🏪 วิธีชำระหน้าเคาน์เตอร์:</strong><br>
                            1. มาที่สถานีขนส่งจังหวัดมหาสารคาม<br>
                            2. แจ้งรหัสการจอง <strong>${bookingId}</strong><br>
                            3. ชำระเงิน ${amount.toFixed(2)} บาท<br>
                            4. รับตั๋วจากเจ้าหน้าที่<br><br>
                            <strong style="color: #dc2626;">⚠️ กรุณาชำระก่อนเวลาเดินทาง 30 นาที</strong><br>
                            <strong>⏰ กำหนดชำระ:</strong> ${new Date(booking.paymentDeadline).toLocaleString('th-TH')}
                        </p>
                    </div>

                    <div style="margin-top: 2rem;">
                        <h4>สถานที่ชำระเงิน</h4>
                        <div style="background: white; padding: 1.5rem; border-radius: 10px; margin-top: 1rem;">
                            <p><strong>📍 สถานีขนส่งจังหวัดมหาสารคาม</strong></p>
                            <p>123 ถนนราชวิถี ตำบลตลาด อำเภอเมือง<br>จังหวัดมหาสารคาม 44000</p>
                            <p><strong>📞 โทร:</strong> 043-711-234</p>
                            <p><strong>⏰ เวลาทำการ:</strong> 05:00 - 20:00 น. ทุกวัน</p>
                        </div>
                    </div>

                    <button class="btn-primary" style="margin-top: 2rem; width: 100%;" onclick="confirmCounterPayment('${bookingId}')">
                        ✅ ยืนยัน - จะชำระหน้าเคาน์เตอร์
                    </button>
                </div>
            </div>

            <div style="text-align: center; margin-top: 2rem; padding-top: 2rem; border-top: 2px solid #e5e7eb;">
                <button class="btn-secondary" onclick="closePaymentModal()" style="padding: 1rem 3rem;">
                    ปิด
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
}

// ฟังก์ชันเปลี่ยน Tab การชำระเงิน
function showPaymentTab(tabName) {
    // Update tabs
    document.querySelectorAll('.payment-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    event.target.classList.add('active');

    // Update content
    document.querySelectorAll('.payment-tab-content').forEach(content => {
        content.style.display = 'none';
    });
    document.getElementById(`${tabName}-content`).style.display = 'block';
}

// ฟังก์ชันเลือกธนาคาร
function selectBank(bankKey) {
    const bank = bankAccounts[bankKey];
    showNotification(`เลือก ${bank.name}`, 'info');
}

// ฟังก์ชันคัดลอกเลขบัญชี
function copyAccountNumber(accountNumber) {
    navigator.clipboard.writeText(accountNumber).then(() => {
        showNotification('คัดลอกเลขบัญชีสำเร็จ! 📋', 'success');
    });
}

// ฟังก์ชันคัดลอกรหัสการจอง
function copyBookingId(bookingId) {
    navigator.clipboard.writeText(bookingId).then(() => {
        showNotification('คัดลอกรหัสการจองสำเร็จ! 📋', 'success');
    });
}

// ฟังก์ชันอัพโหลดสลิป
function uploadPaymentSlip(bookingId, method = 'qrcode') {
    const fileInput = method === 'bank' ? 
        document.getElementById('paymentSlipBank') : 
        document.getElementById('paymentSlip');
    
    const file = fileInput.files[0];
    
    if (!file) {
        showNotification('กรุณาเลือกไฟล์สลิป', 'error');
        return;
    }

    // จำลองการอัพโหลด
    showNotification('กำลังอัพโหลดสลิป...', 'info');

    // สร้าง FileReader เพื่ออ่านไฟล์
    const reader = new FileReader();
    reader.onload = function(e) {
        // เก็บข้อมูลสลิปใน booking
        const booking = db.bookings.find(b => b.id === bookingId);
        if (booking) {
            booking.paymentSlip = {
                data: e.target.result,
                fileName: file.name,
                uploadDate: new Date().toISOString(),
                method: method === 'bank' ? 'bank_transfer' : 'qrcode'
            };
            booking.status = 'pending_verification'; // รอตรวจสอบ
            db.saveData('bookings', db.bookings);

            showNotification('อัพโหลดสลิปสำเร็จ! รอเจ้าหน้าที่ตรวจสอบ', 'success');
            
            setTimeout(() => {
                closePaymentModal();
                loadUserBookings();
            }, 2000);
        }
    };
    reader.readAsDataURL(file);
}

// ฟังก์ชันยืนยันชำระหน้าเคาน์เตอร์
function confirmCounterPayment(bookingId) {
    if (confirm('ยืนยันว่าจะชำระเงินหน้าเคาน์เตอร์?')) {
        const booking = db.bookings.find(b => b.id === bookingId);
        if (booking) {
            booking.paymentMethod = 'counter';
            booking.status = 'pending'; // รอชำระ
            db.saveData('bookings', db.bookings);

            showNotification('บันทึกข้อมูลสำเร็จ! กรุณาชำระหน้าเคาน์เตอร์ก่อนเวลาเดินทาง', 'success');
            closePaymentModal();
            loadUserBookings();
        }
    }
}

// ฟังก์ชันปิด Modal ชำระเงิน
function closePaymentModal() {
    const modal = document.getElementById('paymentModal');
    if (modal) {
        modal.remove();
    }
}

// แก้ไขฟังก์ชัน payOnline เดิม
function payOnline() {
    const bookingId = document.getElementById('confirmBookingId').textContent;
    const total = parseFloat(document.getElementById('confirmTotal').textContent);
    
    closeModal('confirmModal');
    showPaymentModal(bookingId, total);
}

// CSS เพิ่มเติมสำหรับ Payment Modal
const paymentStyles = `
<style>
.payment-modal {
    animation: slideUp 0.4s ease-out;
}

.payment-tab {
    padding: 1rem 2rem;
    border: none;
    background: transparent;
    cursor: pointer;
    font-weight: 600;
    font-size: 1rem;
    color: #6b7280;
    border-bottom: 3px solid transparent;
    transition: all 0.3s;
}

.payment-tab:hover {
    color: #0284c7;
    background: rgba(2, 132, 199, 0.05);
}

.payment-tab.active {
    color: #0284c7;
    border-bottom-color: #0284c7;
}

.bank-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0,0,0,0.15) !important;
}

.payment-tab-content {
    animation: fadeIn 0.3s;
}

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes slideUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>
`;

// เพิ่ม styles ลงใน document
document.head.insertAdjacentHTML('beforeend', paymentStyles);