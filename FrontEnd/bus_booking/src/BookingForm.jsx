import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "./BookingForm.css";

function BookingForm() {
  const navigator = useNavigate()

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    pickup: "",
    drop: "",
    seats: "",
    time: "",
  });

  // handle change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // submit form
  const handleSubmit = (e) => {
    e.preventDefault();

    Swal.fire({
      title: "ยืนยันการจองหรือไม่",
      html: `
        <p>ชื่อ: ${form.firstName} ${form.lastName}</p>
        <p>จุดขึ้นรถ: ${form.pickup}</p>
        <p>จุดลงรถ: ${form.drop}</p>
        <p>จำนวนที่นั่ง: ${form.seats}</p>
        <p>รอบเวลา: ${form.time}</p>
      `,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "ยืนยัน",
      cancelButtonText: "ยกเลิก",
      confirmButtonColor: "#2ecc71",
      cancelButtonColor: "#e74c3c",
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire("สำเร็จ!", "การจองของคุณถูกบันทึกแล้ว", "success");
      }
      navigator('/booking_page')
    });
  };

  // cancel form
  const handleCancel = () => {
    Swal.fire({
      title: "คุณต้องการยกเลิกหรือไม่?",
      text: "ข้อมูลที่กรอกไว้จะถูกลบ",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "ใช่, ยกเลิก",
      cancelButtonText: "กลับ",
      confirmButtonColor: "#e74c3c",
    }).then((result) => {
      if (result.isConfirmed) {
        setForm({
          firstName: "",
          lastName: "",
          pickup: "",
          drop: "",
          seats: "",
          time: "",
        });
        Swal.fire("ยกเลิกแล้ว", "คุณได้ยกเลิกการกรอกฟอร์ม", "success");
        navigator('/')
      }
    });
  };

  return (
    <div className="booking-container">
      <div className="booking-box">
        <h2>Booking</h2>
        <form onSubmit={handleSubmit}>

          <select
            name="pickup"
            value={form.pickup}
            onChange={handleChange}
            required
          >
            <option value=""selected disabled hidden>จุดขึ้นรถ</option>
            <option value="โชคชัยสี่">โชคชัยสี่</option>
            <option value="มีนบุรี">มีนบุรี</option>
            <option value="บางกะปิ">บางกะปิ</option>
            <option value="โซนลาดพร้าว">โซนลาดพร้าว</option>
          </select>

          <select
            name="drop"
            value={form.drop}
            onChange={handleChange}
            required
          >
            <option value="" selected disabled hidden>จุดลงรถ</option>
            <option value="ห้าง">ห้าง</option>
            <option value="บางกะปิ">บางกะปิ</option>
            <option value="ลาดพร้าว">ลาดพร้าว</option>
          </select>

          <div className="form-row">
            <select
              name="seats"
              value={form.seats}
              onChange={handleChange}
              required
            >
              <option value="" selected disabled hidden>จำนวนที่นั่ง</option>
              <option value="1 ที่นั่ง">1 ที่นั่ง</option>
              <option value="2 ที่นั่ง">2 ที่นั่ง</option>
              <option value="3 ที่นั่ง">3 ที่นั่ง</option>
              <option value="4 ที่นั่ง">4 ที่นั่ง</option>
            </select>

            <select
              name="time"
              value={form.time}
              onChange={handleChange}
              required
            >
              <option value="" selected disabled hidden>รอบเวลา</option>
              <option value="08:15 - 09:00 น.">08:15 - 09:00 น.</option>
              <option value="09:15 - 10:00 น.">09:15 - 10:00 น.</option>
              <option value="10:15 - 11:00 น.">10:15 - 11:00 น.</option>
              <option value="11:15 - 12:00 น.">11:15 - 12:00 น.</option>
            </select>
          </div>

          <div className="actions">
            <button type="submit" className="btn-confirm">
              ยืนยัน
            </button>
            <button type="button" className="btn-cancel" onClick={handleCancel}>
              ยกเลิก
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BookingForm;
