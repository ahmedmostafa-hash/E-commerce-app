import React from "react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        
        {/* About */}
        <div className={styles.section}>
          <h2 className={styles.logo}>MyStore</h2>
          <p>
            أفضل متجر إلكتروني يوفر لك كل احتياجاتك بأفضل الأسعار وجودة عالية.
          </p>

          {/* Social Icons */}
          <div className={styles.social}>
            <span>🔵</span>
            <span>📸</span>
            <span>🐦</span>
          </div>
        </div>

        {/* Links */}
        <div className={styles.section}>
          <h3>روابط مهمة</h3>
          <ul>
            <li><a href="/">الرئيسية</a></li>
            <li><a href="/shop">المنتجات</a></li>
            <li><a href="/about">من نحن</a></li>
            <li><a href="/contact">اتصل بنا</a></li>
          </ul>
        </div>

        {/* Customer Service */}
        <div className={styles.section}>
          <h3>خدمة العملاء</h3>
          <ul>
            <li>سياسة الاسترجاع</li>
            <li>الشحن والتوصيل</li>
            <li>الأسئلة الشائعة</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className={styles.section}>
          <h3>اشترك في النشرة</h3>
          <p>استلم أحدث العروض والخصومات</p>
        
        </div>

      </div>

      <div className={styles.bottom}>
        <p>© 2026 MyStore. جميع الحقوق محفوظة</p>
      </div>
    </footer>
  );
}