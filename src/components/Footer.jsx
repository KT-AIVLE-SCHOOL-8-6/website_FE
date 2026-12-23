import './Footer.css';

const TEAM_MEMBERS = ['신희진', '장보경', '고승현', '서승준', '이준혁', '윤찬혁', '이은수'];

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-info">
          <p className="footer-title">KT AIVLE School</p>
          <p className="footer-desc">6차 미니프로젝트 · 3반 8조</p>
          <a
            href="https://github.com/KT-AIVLE-SCHOOL-8-6"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            GitHub
          </a>
        </div>

        <div className="footer-brand">
          <p className="footer-title">책임</p>
          <p className="footer-desc">이야기에 어울리는 표지를 만드는 도서관리 시스템</p>
        </div>
      </div>

      <p className="footer-bottom">팀원 {TEAM_MEMBERS.join(' · ')}</p>
    </footer>
  );
}

export default Footer;
