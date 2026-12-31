import { BASE } from "@/lib/base";
import Image from "next/image";
import Link from "next/link";
import { getAdjacentCaseStudies } from "@/lib/case-studies";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata = {
  title: "Sunrise General Hospital Analytics | Burhan U Din Peerzada",
  description:
    "A seven-table PostgreSQL database for a fictional hospital, with about 20,000 made-up appointments and a Tableau dashboard.",
};

export default function SunriseHospitalPage() {
  const { prev, next } = getAdjacentCaseStudies("sunrise-hospital");

  return (
    <main>
      <section className="cs-hero">
        <div className="in">
          <Link href="/#more-work" className="cs-back">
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
                <b className="t">How it fits together (made-up data)</b>
                <ol className="steps">
                  <li>
                    <b>Design</b>
                    <span>Seven PostgreSQL tables and the rules between them.</span>
                  </li>
                  <li>
                    <b>Fill</b>
                    <span>About 20,000 appointments from a Python script we got in class.</span>
                  </li>
                  <li>
                    <b>Show</b>
                    <span>A Tableau dashboard covering 6 departments.</span>
                  </li>
                </ol>
                <p className="n">
                  USF database class project. The hospital is fictional.
                </p>
              </div>
              <div className="cs-hero-copy">
                <small style={{ fontSize: 15, color: "#3f524c", display: "block" }}>
                  USF class project (synthetic data)
                </small>
                <h1>Sunrise General Hospital Analytics</h1>
                <p>
                  I designed and built a seven-table PostgreSQL database for a fictional hospital, filled it with about 20,000 made-up appointments from a Python script we got in class, and built a Tableau dashboard to show the results.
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
              <h2>The case</h2>
              <p>
                The hospital has six departments: Cardiology, Radiology, Orthopedics, Neurology, Oncology and Emergency Care. It wants one place to see monthly appointments, no-shows, diagnoses, how busy each doctor is and how much of its billing gets paid.
              </p>

              <h2>The tables and their rules</h2>
              <p>
                There are seven tables: Department, Doctor, Patient, Appointment, Diagnosis, Appointment_Diagnosis and Billing. They follow these rules:
              </p>
              <ul>
                <li>Each doctor belongs to exactly one department.</li>
                <li>A patient may or may not have an insurance plan.</li>
                <li>Only completed appointments have a visit length and a bill.</li>
                <li>One appointment can have several diagnoses, and the same diagnosis can appear in many appointments.</li>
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
                  <span>7 PostgreSQL tables</span>
                </li>
                <li>
                  <b>Made-up data</b>
                  <span>About 20,000 appointments</span>
                </li>
                <li>
                  <b>Billing</b>
                  <span>$1.49M billed / 49.83% collected</span>
                </li>
                <li>
                  <b>Jump to Section</b>
                  <span>
                    <a href="#erd">ERD</a> | <a href="#sql">SQL</a> |{" "}
                    <a href="#python">Data</a> | <a href="#dashboard">Tableau</a>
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
              src={`${BASE}/sunrise-erd.png`}
              alt="Sunrise Hospital ERD showing 7 tables: Department, Doctor, Patient, Appointment, Diagnosis, Appointment_Diagnosis, and Billing"
              width={1200}
              height={800}
              className="w-full h-auto"
            />
          </div>

          <div id="sql" className="cs-prose" style={{ marginTop: 56 }}>
            <h2>The SQL</h2>
            <p>
              Here are three of the tables, the appointment table with its status rule, and a query that counts the rows in each table.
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
              title="4. Create Appointment Table, With the Visit Length Rule"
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
              title="5. Count the Rows in Each Table"
              code={`SELECT 'Department' AS table_name, COUNT(*) FROM Department
UNION ALL SELECT 'Doctor', COUNT(*) FROM Doctor
UNION ALL SELECT 'Patient', COUNT(*) FROM Patient
UNION ALL SELECT 'Appointment', COUNT(*) FROM Appointment
UNION ALL SELECT 'Diagnosis', COUNT(*) FROM Diagnosis
UNION ALL SELECT 'Appointment_Diagnosis', COUNT(*) FROM Appointment_Diagnosis
UNION ALL SELECT 'Billing', COUNT(*) FROM Billing;`}
            />
          </div>

          <div id="python" className="cs-prose" style={{ marginTop: 56 }}>
            <h2>Where the data came from</h2>
            <p>
              The hospital isn&apos;t real, so neither is its data. We were given a Python script in
              class that makes up departments, doctors, patients, appointments, diagnoses and bills,
              and saves each one as a CSV file. The version used here has about 20,000 appointments,
              each marked scheduled, completed, no-show or cancelled.
            </p>
          </div>

          <div id="dashboard" className="cs-prose" style={{ marginTop: 56 }}>
            <h2>The dashboard</h2>
            <p>
              You can filter by department to see appointments, diagnoses, doctors&apos; workload and billing.{" "}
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
              <span>Appointments</span>
            </div>
            <div className="stat-tile">
              <b>49.83%</b>
              <span>Of billing collected</span>
            </div>
            <div className="stat-tile">
              <b>$1.49M</b>
              <span>Total billed</span>
            </div>
            <div className="stat-tile">
              <b>$748K</b>
              <span>Still unpaid</span>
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
            <h2>What a manager could see</h2>
            <p>The data is made up, so these show how the dashboard would be used.</p>
          </div>

          <div className="findings-grid">
            <div className="finding-card">
              <h3>No-shows</h3>
              <p>
                No-shows average 25.2%. A manager could use this view to decide where reminder calls are needed.
              </p>
            </div>
            <div className="finding-card">
              <h3>Doctors&apos; workload</h3>
              <p>
                You can see how many appointments each doctor has. A manager could use it to share the work more evenly.
              </p>
            </div>
            <div className="finding-card">
              <h3>Unpaid bills</h3>
              <p>
                49.83% of the $1.49M billed is collected, which leaves $748K unpaid.
              </p>
            </div>
            <div className="finding-card">
              <h3>Departments side by side</h3>
              <p>
                You can compare billing and visit lengths by department, for example Cardiology, Oncology and Neurology.
              </p>
            </div>
          </div>

          <div className="cs-prose" style={{ marginTop: 48 }}>
            <h2>Tools and limits</h2>
            <p>
              Built with PostgreSQL, Python and Tableau Public for a USF database course. Every number here comes from made-up data.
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
