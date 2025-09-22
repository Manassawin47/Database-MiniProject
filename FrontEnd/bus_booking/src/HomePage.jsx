import Navbar from "./component/navbar";
import styles from "./HomePage.module.css";  // ใช้ CSS Module

function HomePage() {
  

  return (
    <div className={styles.customerPage}>
      <Navbar />

      <main className={styles.hero}>
        <section className={styles.heroBox}>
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
          <button className={styles.routeBtn}>ดูเส้นทางการเดินรถ</button>
        </section>
      </main>
    </div>
  );
}

export default HomePage;
