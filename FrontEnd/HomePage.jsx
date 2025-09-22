import style from "./HomePage.module.css";
import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div className={style.homepage}>
      <nav className={style.navbar}>
        <div className={style.logo}>Gather together</div>
        <div className={style['nav-right']}>
          <ul className={style['nav-links']}>
            <li>หน้าหลัก</li>
            <li><Link to='/booking'>จองรถ</Link></li>
            <li>เส้นทางเดินรถ</li>
          </ul>
          <button className={style['signin-btn']}><Link to="/login">SIGN IN</Link></button>
        </div>
      </nav>

      <main className={style.hero}>
        <section className={style['hero-box']}>
          <h2>ยินดีต้อนรับสู่ระบบจองรถรับ-ส่งฟรี</h2>
          <h3>บริการรถรับ–ส่งฟรีสำหรับลูกค้าห้าง</h3>
          <p>
            มอบความสะดวกสบายในการเดินทาง จัดเตรียมรถโดยสารรับ–ส่งฟรี
            ลูกค้าสามารถจองที่นั่งแบบออนไลน์ได้ง่าย ๆ
          </p>
          <ul>
            <li>จองที่นั่งล่วงหน้าได้สะดวก</li>
            <li>เช็ครายการเดินรถแบบเรียลไทม์</li>
            <li>บริการฟรี ปลอดภัย และตรงเวลา</li>
          </ul>
          <button className={style['route-btn']}>ดูเส้นทางการเดินรถ</button>
        </section>
      </main>
    </div>
  );
}

export default HomePage;
