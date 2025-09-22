import React, { useState } from "react";
import { Link } from "react-router-dom";   // ✅ import Link
import Swal from "sweetalert2";
import BookingStyle from "./BookingPage.module.css";
import Navbar from "./component/navbar";

function BookingPage() {
  const [isOpen, setIsOpen] = useState(false); 
  const [showModal, setShowModal] = useState(false); 
  const [reason, setReason] = useState(""); 
  const [customReason, setCustomReason] = useState(""); 

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const handleConfirm = () => {
    const finalReason = reason === "อื่นๆ" ? customReason : reason;
    setShowModal(false);

    Swal.fire({
      title: "✅ ดำเนินการสำเร็จ",
      text: `เหตุผล: ${finalReason}`,
      icon: "success",
      confirmButtonText: "ตกลง",
    });
  };

  return (
    <div className={BookingStyle.customerPage}>
    <Navbar />

    <main className={BookingStyle.hero}>
      <section className={BookingStyle.bookingBox}>
        <h2>การจองของคุณ</h2>
        <div className={BookingStyle.bookingInfo}>
          <h3>ข้อมูลการจอง</h3>
          <p>ชื่อ : Jason</p>
          <p>นามสกุล : Same</p>
          <p>เบอร์โทร : 012-345-6789</p>
          <p>จำนวนที่นั่ง : 4 ที่นั่ง</p>
          <p>สถานที่ขึ้นรถ : ที่ไหน</p>
          <p>สถานที่ลงรถ : ห้าง</p>
          <p>รอบเวลา : 9.00-10.00</p>
        </div>

        <div className={BookingStyle.qrCancelContainer}>
          <div className={BookingStyle.qrSection}>
            <img
              src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=Booking12345"
              alt="QR Code"
            />
          </div>
          <button className={BookingStyle.cancelBtn} onClick={() => setShowModal(true)}>
            ยกเลิกการจอง
          </button>
        </div>
      </section>
    </main>

      {showModal && (
        <div className={BookingStyle.modalOverlay}>
          <div className={BookingStyle.modalBox}>
            <h3>ต้องการยกเลิกการจองหรือไม่ ?</h3>
            <strong>เหตุผลการยกเลิก</strong>
            <div className={BookingStyle.reasons}>
              {/* radio inputs */}
            </div>

            <div className={BookingStyle.modalActions}>
              <button className={BookingStyle.btnCancel} onClick={() => setShowModal(false)}>
                ยกเลิก
              </button>
              <button className={BookingStyle.btnConfirm} onClick={handleConfirm}>
                บันทึก
              </button>
            </div>
          </div>
        </div>
      )}
  </div>

  );
}

export default BookingPage;
