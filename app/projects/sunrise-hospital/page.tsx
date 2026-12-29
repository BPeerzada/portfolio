import Image from "next/image";
import Link from "next/link";
import { getAdjacentCaseStudies } from "@/lib/case-studies";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata = {
  title: "Sunrise General Hospital Analytics | Burhan U Din Peerzada",
  description:
    "Seven-table PostgreSQL database with 20,000 synthetic hospital appointments generated in Python and an interactive Tableau Public dashboard.",
};

export default function SunriseHospitalPage() {
  const { prev, next } = getAdjacentCaseStudies("sunrise-hospital");

  return (
    <main>
      <section className="cs-hero">
        <div className="in">
          <Link href="/#more-work" className="cs-back">
            Back to case studies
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
                    <span>Published interactive Tableau dashboard across 6 hospital departments.</span>
                  </li>
                </ol>
                <p className="n">
                  USF database and analytics class project. Fictional hospital with synthetic records.
                </p>
              </div>
              <div className="cs-hero-copy">
                <small style={{ fontSize: 15, color: "#3f524c", display: "block" }}>
                  USF class project (synthetic data)
                </small>
                <h1>Sunrise General Hospital Analytics</h1>
                <p>
                  Designed a seven-table Entity-Relationship Diagram, built a PostgreSQL database
                  with enforced check constraints, wrote a Python synthetic data generator for
                  roughly 20,000 appointments, and published a live Tableau dashboard.
                </p>
                <p
                  style={{
                    marginTop: 18,
                    paddingTop: 12,
                    borderTop: "1px solid #14231f33",
                    fontWeight: 600,
                  }}
                >
                  PostgreSQL, Python, Tableau Public, ERD Modeling
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="cs-body-band">
        <div className="in">
          <div className="cs-layout">
            <div className="cs-prose">
              <h2>The Problem</h2>
              <p>
                A multi-specialty hospital needs one reliable analytics schema to track monthly
                appointment demand, no-show rates, clinician workload balance, diagnosis mix, and
                billing collection rates across Cardiology, Radiology, Orthopedics, Neurology,
                Oncology, and Emergency Care.
              </p>

              <h2>Entity-Relationship Diagram &amp; Schema Rules</h2>
              <p>
                I modeled seven normalized tables (Department, Doctor, Patient, Appointment,
                Diagnosis, Appointment_Diagnosis, and Billing) with core business constraints
                enforced directly at the database layer:
              </p>
              <ul>
                <li>Each doctor belongs to exactly one department.</li>
                <li>Patients may optionally carry an insurance plan.</li>
                <li>Only completed appointments store visit durations and billing records.</li>
                <li>Diagnoses connect to appointments many-to-many via an associative table.</li>
              </ul>
            </div>

            <aside
              className="cs-sidebar"
              style={{ "--c": "#3d6470" } as React.CSSProperties}
              aria-label="Project summary facts"
            >
              <h2>At a glance</h2>
              <ul className="cs-kv">
                <li>
                  <b>Database Schema</b>
                  <span>7 normalized PostgreSQL tables</span>
                </li>
                <li>
                  <b>Synthetic Volume</b>
                  <span>~20,000 generated appointments</span>
                </li>
                <li>
                  <b>Modeled Revenue</b>
                  <span>$1.49M billed / 49.83% collected</span>
                </li>
                <li>
                  <b>Jump to Section</b>
                  <span>
                    <a href="#erd">ERD</a> | <a href="#sql">SQL Lab</a> |{" "}
                    <a href="#python">Python</a> | <a href="#dashboard">Tableau</a>
                  </span>
                </li>
              </ul>
            </aside>
          </div>

          <div
            id="erd"
            style={{
              marginTop: 32,
              background: "#fbf4e6",
              padding: 18,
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

          <div id="sql" className="cs-prose" style={{ marginTop: 56 }}>
            <h2>PostgreSQL Implementation Lab</h2>
            <p>
              Five core DDL and verification blocks implementing foreign keys, domain checks, and
              row-count validation across all tables:
            </p>
          </div>

          <div style={{ display: "grid", gap: 20, marginTop: 18 }}>
            <SQLBlock
              title="1. Create Department Table"
              code={`CREATE TABLE Department (
  Dept_ID SERIAL PRIMARY KEY,
  dept_name VARCHAR(100) NOT NULL UNIQUE
);`}
            />
            <SQLBlock
              title="2. Create Doctor Table"
              code={`CREATE TABLE Doctor (
  Doctor_ID SERIAL PRIMARY KEY,
  d_fname VARCHAR(50) NOT NULL,
  d_lname VARCHAR(50) NOT NULL,
  Dept_ID INT NOT NULL,
  FOREIGN KEY (Dept_ID) REFERENCES Department(Dept_ID)
);`}
            />
            <SQLBlock
              title="3. Create Patient Table"
              code={`CREATE TABLE Patient (
  Patient_ID SERIAL PRIMARY KEY,
  P_fname VARCHAR(50) NOT NULL,
  P_lname VARCHAR(50) NOT NULL,
  DOB DATE NOT NULL,
  Sex CHAR(1) NOT NULL CHECK (Sex IN ('M', 'F')),
  Phone VARCHAR(15),
  Email VARCHAR(75),
  Insurance_Plan VARCHAR NULL
);`}
            />
            <SQLBlock
              title="4. Create Appointment Table with Business Rule Constraint"
              code={`CREATE TABLE Appointment (
  Apmt_ID SERIAL PRIMARY KEY,
  Start_Time TIMESTAMP NOT NULL,
  Status VARCHAR(20) NOT NULL
    CHECK (Status IN ('Scheduled','Completed','No-Show','Cancelled')),
  Duration_Min INT NULL,
  Patient_ID INT NOT NULL REFERENCES Patient(Patient_ID),
  Doctor_ID INT NOT NULL REFERENCES Doctor(Doctor_ID),
  -- Business Rule: Duration only exists for Completed visits
  CONSTRAINT appointment_duration_chk CHECK (
    (Status = 'Completed' AND Duration_Min IS NOT NULL)
    OR (Status <> 'Completed' AND Duration_Min IS NULL)
  )
);`}
            />
            <SQLBlock
              title="5. Row-Count Sanity Check Across Tables"
              code={`SELECT 'Department' AS table_name, COUNT(*) FROM Department
UNION ALL SELECT 'Doctor', COUNT(*) FROM Doctor
UNION ALL SELECT 'Patient', COUNT(*) FROM Patient
UNION ALL SELECT 'Appointment', COUNT(*) FROM Appointment
UNION ALL SELECT 'Diagnosis', COUNT(*) FROM Diagnosis
UNION ALL SELECT 'Billing', COUNT(*) FROM Billing;`}
            />
          </div>

          <div id="python" className="cs-prose" style={{ marginTop: 56 }}>
            <h2>Interactive Python Synthetic Data Generator</h2>
            <p>
              Click Run below to generate synthetic CSV tables for Doctors, Patients, Appointments,
              and Billing (~20,000 appointment rows with realistic status distributions and
              timestamps).{" "}
              <a
                href="https://trinket.io/python3/b91dfff67063"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontWeight: 600 }}
              >
                Open in Trinket
              </a>
            </p>
          </div>

          <div
            style={{
              marginTop: 18,
              border: "2px solid #14231f",
              background: "#0b1713",
            }}
          >
            <iframe
              src="https://trinket.io/embed/python3/b91dfff67063"
              width="100%"
              height="480"
              style={{ border: 0, display: "block" }}
              title="Hospital Data Generator in Python"
            />
          </div>

          <div id="dashboard" className="cs-prose" style={{ marginTop: 56 }}>
            <h2>Live Tableau Public Dashboard</h2>
            <p>
              Explore the published Tableau dashboard below to filter synthetic hospital volume,
              diagnoses, clinician workload, and billing collections by department.{" "}
              <a
                href="https://public.tableau.com/views/testtabbook/SunshineHospitalDB"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontWeight: 600 }}
              >
                Open on Tableau Public
              </a>
            </p>
          </div>

          <div className="stat-strip">
            <div className="stat-tile">
              <b>20,000</b>
              <span>Synthetic Appointments</span>
            </div>
            <div className="stat-tile">
              <b>49.83%</b>
              <span>Modeled Collection Rate</span>
            </div>
            <div className="stat-tile">
              <b>$1.49M</b>
              <span>Modeled Total Billed</span>
            </div>
            <div className="stat-tile">
              <b>$748K</b>
              <span>Modeled Outstanding</span>
            </div>
          </div>

          <div
            style={{
              marginTop: 24,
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
            />
          </div>

          <div className="cs-prose" style={{ marginTop: 56 }}>
            <h2>Key Findings &amp; Operational Recommendations</h2>
          </div>

          <div className="findings-grid">
            <div className="finding-card">
              <h3>1. Reduce No-Show Rates</h3>
              <p>
                A 25.2% average synthetic no-show rate wastes clinical slots. Targeted reminder and
                rescheduling outreach recovers meaningful daily throughput.
              </p>
            </div>
            <div className="finding-card">
              <h3>2. Rebalance Clinician Workloads</h3>
              <p>
                Top clinicians carry roughly 2x the scheduled volume of peers, creating burnout and
                scheduling bottleneck risk.
              </p>
            </div>
            <div className="finding-card">
              <h3>3. Improve Billing Collections</h3>
              <p>
                A 49.83% collection rate leaves $748K uncollected in the synthetic ledger, pointing
                to upstream insurance verification and follow-up gaps.
              </p>
            </div>
            <div className="finding-card">
              <h3>4. Department Capacity Strategy</h3>
              <p>
                Expand high-collection Cardiology capacity while auditing Oncology billing cycles
                and Neurology visit duration bottlenecks.
              </p>
            </div>
          </div>

          <div className="cs-prose" style={{ marginTop: 48 }}>
            <h2>Tools and Limits</h2>
            <p>
              Built with PostgreSQL, Python, and Tableau Public for a USF database course. All
              counts, revenue figures, and collection rates come from synthetic data created for a
              fictional hospital.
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
