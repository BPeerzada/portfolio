import Image from "next/image";
import Link from "next/link";
import { getAdjacentCaseStudies } from "@/lib/case-studies";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata = {
  title: "Hospital Database and Dashboard | Burhan U Din Peerzada",
  description:
    "Seven-table PostgreSQL database with synthetic hospital data generated in Python and an interactive Tableau dashboard.",
};

export default function SunriseHospitalPage() {
  const { prev, next } = getAdjacentCaseStudies("sunrise-hospital");

  return (
    <main>
      <section className="cs-hero">
        <div className="in">
          <Link href="/#about" className="cs-back">
            Back to more projects
          </Link>

          <article
            className="cs-card"
            style={{ "--c": "#3d6470" } as React.CSSProperties}
          >
            <header className="cs-header">
              <span className="cs-tab">Case Study</span>
              <span className="cs-label">Hospital database and dashboard</span>
            </header>

            <div className="cs-hero-grid">
              <div className="cs-hero-fig">
                <b className="t">End-to-end relational build (synthetic data)</b>
                <ol className="steps">
                  <li>
                    <b>Model</b>
                    <span>Seven normalized PostgreSQL tables with strict business constraints.</span>
                  </li>
                  <li>
                    <b>Generate</b>
                    <span>Python script simulating roughly 20,000 hospital appointments.</span>
                  </li>
                  <li>
                    <b>Visualize</b>
                    <span>Published interactive Tableau dashboard across departments.</span>
                  </li>
                </ol>
                <p className="n">USF database and analytics class project. Fictional hospital with synthetic records.</p>
              </div>
              <div className="cs-hero-copy">
                <small style={{ fontSize: 15, color: "#3f524c", display: "block" }}>
                  USF class project (synthetic data)
                </small>
                <h1>Sunrise General Hospital Analytics</h1>
                <p>
                  Built a seven-table PostgreSQL schema from scratch, wrote a Python generator for
                  roughly 20,000 realistic synthetic appointments, and connected the output to a
                  live Tableau dashboard.
                </p>
                <p
                  style={{
                    marginTop: 18,
                    paddingTop: 12,
                    borderTop: "1px solid #14231f33",
                    fontWeight: 600,
                  }}
                >
                  PostgreSQL, Python, Tableau, ERD modeling
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="cs-body-band">
        <div className="in">
          <div className="cs-prose">
            <h2>The Problem</h2>
            <p>
              A multi-specialty hospital needs one clean data model to monitor appointment volume,
              no-show rates, clinician workload, diagnoses, and billing collections across
              departments (Cardiology, Radiology, Orthopedics, Neurology, Oncology, and Emergency
              Care).
            </p>

            <h2>What I Did: Schema and Data Rules</h2>
            <p>
              I designed a seven-table Entity-Relationship Diagram covering Department, Doctor,
              Patient, Appointment, Diagnosis, Appointment_Diagnosis, and Billing, then enforced
              business logic directly in PostgreSQL check constraints:
            </p>
            <ul>
              <li>Each doctor belongs to one department.</li>
              <li>Patients may optionally carry an insurance plan.</li>
              <li>Only completed appointments can store visit durations and billing rows.</li>
              <li>Diagnoses map to appointments many-to-many through an associative table.</li>
            </ul>
          </div>

          <div
            style={{
              marginTop: 28,
              background: "#fbf4e6",
              padding: 16,
              boxShadow: "6px 7px 0 #0b171322",
            }}
          >
            <Image
              src="/portfolio/sunrise-erd.png"
              alt="Sunrise Hospital ERD showing 7 tables: Department, Doctor, Patient, Appointment, Diagnosis, Appointment_Diagnosis, and Billing"
              width={1200}
              height={800}
              className="w-full h-auto"
            />
          </div>

          <div className="cs-prose" style={{ marginTop: 48 }}>
            <h2>PostgreSQL Implementation</h2>
          </div>

          <div style={{ display: "grid", gap: 20, marginTop: 18, maxWidth: "82ch" }}>
            <SQLBlock
              title="1. Department and Doctor Tables"
              code={`CREATE TABLE Department (
  Dept_ID SERIAL PRIMARY KEY,
  dept_name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE Doctor (
  Doctor_ID SERIAL PRIMARY KEY,
  d_fname VARCHAR(50) NOT NULL,
  d_lname VARCHAR(50) NOT NULL,
  Dept_ID INT NOT NULL REFERENCES Department(Dept_ID)
);`}
            />
            <SQLBlock
              title="2. Appointment Table with Status-Duration Constraint"
              code={`CREATE TABLE Appointment (
  Apmt_ID SERIAL PRIMARY KEY,
  Start_Time TIMESTAMP NOT NULL,
  Status VARCHAR(20) NOT NULL
    CHECK (Status IN ('Scheduled','Completed','No-Show','Cancelled')),
  Duration_Min INT NULL,
  Patient_ID INT NOT NULL REFERENCES Patient(Patient_ID),
  Doctor_ID INT NOT NULL REFERENCES Doctor(Doctor_ID),
  CONSTRAINT appointment_duration_chk CHECK (
    (Status = 'Completed' AND Duration_Min IS NOT NULL)
    OR (Status <> 'Completed' AND Duration_Min IS NULL)
  )
);`}
            />
            <SQLBlock
              title="3. Row-Count Sanity Check"
              code={`SELECT 'Department' AS table_name, COUNT(*) FROM Department
UNION ALL SELECT 'Doctor', COUNT(*) FROM Doctor
UNION ALL SELECT 'Patient', COUNT(*) FROM Patient
UNION ALL SELECT 'Appointment', COUNT(*) FROM Appointment
UNION ALL SELECT 'Diagnosis', COUNT(*) FROM Diagnosis
UNION ALL SELECT 'Billing', COUNT(*) FROM Billing;`}
            />
          </div>

          <div className="cs-prose" style={{ marginTop: 48 }}>
            <h2>Python Synthetic Data Generator</h2>
            <p>
              Click Run below to generate synthetic CSV tables for doctors, patients, appointments,
              and billing with realistic status distributions and timestamps.
            </p>
          </div>

          <div
            style={{
              marginTop: 18,
              border: "2px solid #14231f",
              background: "#0b1713",
              maxWidth: 960,
            }}
          >
            <iframe
              src="https://trinket.io/embed/python3/b91dfff67063"
              width="100%"
              height="480"
              style={{ border: 0, display: "block" }}
              title="Hospital Data Generator in Python"
              loading="lazy"
            />
          </div>

          <div className="cs-prose" style={{ marginTop: 48 }}>
            <h2>The Result: Live Tableau Dashboard</h2>
            <p>
              The live Tableau Public workbook lets visitors filter synthetic hospital activity by
              department, diagnosis, and appointment status. Across the 20,000 generated
              appointments, modeled billing totaled $1.49M with a 49.83% collection rate ($748K
              outstanding).
            </p>
          </div>

          <div
            style={{
              marginTop: 18,
              border: "2px solid #14231f",
              background: "#ffffff",
            }}
          >
            <iframe
              src="https://public.tableau.com/views/testtabbook/SunshineHospitalDB?:embed=y&:display_count=yes&:showVizHome=no"
              width="100%"
              height="780"
              style={{ border: 0, display: "block" }}
              title="Sunrise Hospital Performance Dashboard on Tableau Public"
              loading="lazy"
            />
          </div>

          <div className="cs-prose" style={{ marginTop: 48 }}>
            <h2>Tools and Limits</h2>
            <p>
              Built with PostgreSQL, Python, and Tableau Public. All counts, revenue figures, and
              collection rates come from synthetic data created for a university database course
              rather than a real hospital.
            </p>
          </div>
        </div>
      </section>

      <nav className="cs-pager" aria-label="More case studies">
        <div className="in cs-pager-grid">
          <Link href={`/projects/${prev.slug}`}>
            <small>Previous project</small>
            <b>{prev.label}</b>
          </Link>
          <Link href={`/projects/${next.slug}`}>
            <small>Next project</small>
            <b>{next.label}</b>
          </Link>
        </div>
      </nav>

      <SiteFooter />
    </main>
  );
}

function SQLBlock({ title, code }: { title: string; code: string }) {
  return (
    <div style={{ background: "#0b1713", color: "#ffffff", borderRadius: 4, overflow: "hidden" }}>
      <div
        style={{
          padding: "10px 16px",
          background: "#25424f",
          display: "flex",
          justifyContent: "space-between",
          fontSize: 15,
          fontWeight: 600,
        }}
      >
        <span>{title}</span>
        <span>PostgreSQL</span>
      </div>
      <pre
        style={{
          margin: 0,
          padding: 16,
          overflowX: "auto",
          fontSize: 15,
          lineHeight: 1.5,
          fontFamily: 'var(--font-courier), "Courier Prime", monospace',
        }}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}
