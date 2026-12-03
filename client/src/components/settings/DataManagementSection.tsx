import { FileSpreadsheet, FileText } from "lucide-react";

const DataManagementSection = () => {
  return (
    <section className="settings-section">
      <div className="settings-section-heading">
        <h2>Your data</h2>
        <p>Download a copy of your CashVolt information.</p>
      </div>
      <div className="settings-export-actions">
        <button type="button" className="settings-export-button cv-focus-ring">
          <FileSpreadsheet size={20} aria-hidden="true" />
          <span>Export CSV</span>
        </button>
        <button type="button" className="settings-export-button cv-focus-ring">
          <FileText size={20} aria-hidden="true" />
          <span>Export PDF</span>
        </button>
      </div>
    </section>
  );
};

export default DataManagementSection;