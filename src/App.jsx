import {
  FaLeaf, FaSun, FaThermometerHalf, FaWind, FaTint,
  FaArrowLeft, FaShare
} from "react-icons/fa";

import './App.css'
const PLANT = {
  name: "Monstera Deliciosa",
  sciName: "Monstera deliciosa",
  difficulty: "Dễ",
  tags: ["Cây Monstera", "Trầu Bà Lá Xẻ"],
  description:
    "Monstera Deliciosa là loài cây cảnh nội thất phổ biến với lá xẻ độc đáo. Cây dễ trồng, thích hợp cho người mới bắt đầu và có khả năng thanh lọc không khí tốt.",
  water: "7-10 ngày/lần",
  light: "Ánh sáng gián tiếp",
  temp: "21-25°C",
  humidity: "60-80%",
};

const NAV_LINKS = ["Trang chủ", "Khám phá", "Gian hàng", "Bác sĩ AI", "Đồ thị tri thức", "Blog"];

export default function PlantDetail() {

  return (
    <>
      <nav className="pf-nav">
        <div className="d-flex align-items-center gap-3 flex-grow-1">
          <a href="#" className="pf-logo me-4">
            <span className="pf-logo-icon"><FaLeaf /></span>
            Plantify
          </a>
          <ul className="pf-navlinks d-none d-lg-flex">
            {NAV_LINKS.map((l, i) => (
              <li key={l}><a href="#" className={i === 2 ? "active" : ""}>{l}</a></li>
            ))}
          </ul>
        </div>
        <div className="pf-nav-actions">
          <button className="pf-icon-btn"><FaSun size={14} /></button>
          <button className="btn-login d-none d-md-block">Hỏi AI</button>
          <button className="btn-login d-none d-md-block">Đăng nhập</button>
          <button className="btn-register">Đăng ký</button>
        </div>
      </nav>

      {/* MAIN */}
      <main className="pf-main">
        <button className="pf-back mb-4">
          <FaArrowLeft size={13} /> Quay lại
        </button>

        <div className="row g-5">
          <div className="col-lg-6">
            <div className="pf-img-wrap">
              <img
                src="https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=800&q=80"
                alt="Monstera Deliciosa"
              />
              <span className="pf-img-badge">🌿 Cây nội thất #1</span>
              <button
                className="pf-icon-btn pf-share-btn"
                style={{ position: "absolute", top: 18, right: 18, background: "rgba(255,255,255,0.9)" }}
              >
                <FaShare size={14} />
              </button>
            </div>
          </div>

          {/* ── RIGHT: INFO ── */}
          <div className="col-lg-6">
            <span className="pf-difficulty">✦ {PLANT.difficulty}</span>

            <h1 className="pf-plant-name mt-2 mb-1">{PLANT.name}</h1>
            <p className="pf-sci-name mb-3">{PLANT.sciName}</p>

            <div className="d-flex flex-wrap gap-2 mb-3">
              {PLANT.tags.map(t => <span key={t} className="pf-tag">{t}</span>)}
            </div>

            <div className="row g-2 mb-4">
              {[
                { icon: <FaTint />, cls: "icon-blue",   label: "Tưới nước",  value: PLANT.water },
                { icon: <FaSun />,  cls: "icon-yellow", label: "Ánh sáng",   value: PLANT.light },
                { icon: <FaThermometerHalf />, cls: "icon-red",  label: "Nhiệt độ",  value: PLANT.temp },
                { icon: <FaWind />, cls: "icon-teal",   label: "Độ ẩm",      value: PLANT.humidity },
              ].map(c => (
                <div className="col-6" key={c.label}>
                  <div className="pf-care-card">
                    <div className={`pf-care-icon ${c.cls}`}>{c.icon}</div>
                    <div>
                      <div className="pf-care-label">{c.label}</div>
                      <div className="pf-care-value">{c.value}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </main>
      <button className="pf-fab"><FaLeaf /></button>
    </>
  );
}
