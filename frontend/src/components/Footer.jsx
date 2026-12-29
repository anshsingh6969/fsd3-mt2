// Edit your student details here to update the footer across all pages.
const STUDENT_INFO = {
  name: 'ANSH SINGH',
  rollNumber: '2500320100228',
};

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p className="footer-portal">Campus Lost &amp; Found Portal</p>
        <div className="footer-student">
          <span>Name: {STUDENT_INFO.name}</span>
          <span className="footer-divider">|</span>
          <span>Roll Number: {STUDENT_INFO.rollNumber}</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
