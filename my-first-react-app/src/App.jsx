import { useRef } from "react";
import PersonalInfo from "./components/PersonalInfo";
import Education from "./components/Education";
import ExperienceInfo from "./components/ExperienceInfo";
import Languages from "./components/Languages";
import "./App.css";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function App() {
  const cvRef = useRef();

  const handleDownloadPDF = () => {
    const input = cvRef.current;
    html2canvas(input, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("My-CV.pdf");
    });
  };

  return (
    <div className="container">
      <h1>CV Application</h1>

      <div ref={cvRef}>
        <div className="section">
          <PersonalInfo />
        </div>
        <div className="section">
          <Education />
        </div>
        <div className="section">
          <ExperienceInfo />
        </div>
        <div className="section">
          <Languages />
        </div>
      </div>

      <button onClick={handleDownloadPDF} style={{ marginTop: "20px" }}>
        Download as PDF
      </button>
    </div>
  );
}
