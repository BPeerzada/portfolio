import React from "react";

interface CaseStudyFigureProps {
  slug: string;
}

export function CaseStudyFigure({ slug }: CaseStudyFigureProps) {
  switch (slug) {
    case "signaturelove-usf":
      return (
        <>
          <b className="t">Prototype privacy and role rules</b>
          <ol className="steps">
            <li>
              <b>Points</b>
              <span>Tier standing stays separate from spendable wallet rewards.</span>
            </li>
            <li>
              <b>Lock</b>
              <span>Upward leader ratings unlock only after 5 responses arrive.</span>
            </li>
            <li>
              <b>Access</b>
              <span>Each role sees only its own scope, with sensitive changes logged.</span>
            </li>
          </ol>
          <p className="n">Working internal prototype built with sample data. Not in production.</p>
        </>
      );

    case "healthcare-noshow-ml":
      return (
        <>
          <b className="t">Modeled cost per 1,000 appointments</b>
          <div className="bar">
            <span>
              No reminder calls <b>$28,381</b>
            </span>
            <i style={{ width: "100%" }} />
          </div>
          <div className="bar" style={{ "--b": "#a8f02e" } as React.CSSProperties}>
            <span>
              Calls guided by the model <b>$12,995</b>
            </span>
            <i style={{ width: "45.8%" }} />
          </div>
          <p className="n">54% lower modeled cost, catching 60% of no-shows inside 300 daily calls.</p>
        </>
      );

    case "garment-production-ml":
      return (
        <>
          <b className="t">Missed targets caught early, out of 68</b>
          <div>
            <p style={{ marginBottom: 6 }}>
              Our model: <b>49</b> (recall 72%)
            </p>
            <div className="dots" aria-hidden="true">
              {Array.from({ length: 68 }, (_, i) => (
                <i key={i} className={i < 49 ? "on" : undefined} />
              ))}
            </div>
          </div>
          <div>
            <p style={{ marginBottom: 6 }}>
              Baseline: <b>21</b> (recall 31%)
            </p>
            <div className="dots" aria-hidden="true">
              {Array.from({ length: 68 }, (_, i) => (
                <i key={i} className={i < 21 ? "on" : undefined} />
              ))}
            </div>
          </div>
          <p className="n">Public factory data. Tradeoff: 65 false alarms against 11 for the baseline.</p>
        </>
      );

    case "ai-regression-audit-r":
      return (
        <>
          <b className="t">Variance explained before and after fixing 2 bad rows</b>
          <div className="bar">
            <span>
              Original AI report <b>0.9% (R² = 0.009)</b>
            </span>
            <i style={{ width: "2%" }} />
          </div>
          <div className="bar" style={{ "--b": "#a8f02e" } as React.CSSProperties}>
            <span>
              After audit in R <b>64.2% (R² = 0.6415)</b>
            </span>
            <i style={{ width: "64.2%" }} />
          </div>
          <p className="n">11 of 15 AI claims failed once checked against the underlying records.</p>
        </>
      );

    case "claims-fraud-credit-risk":
      return (
        <>
          <b className="t">Untouched 2,000-claim fraud test set</b>
          <div className="bar" style={{ "--b": "#a8f02e" } as React.CSSProperties}>
            <span>
              Fraud cases caught (of 699) <b>506 (72.4%)</b>
            </span>
            <i style={{ width: "72.4%" }} />
          </div>
          <div className="bar">
            <span>
              False referrals (of 1,301) <b>115 (8.8%)</b>
            </span>
            <i style={{ width: "8.8%" }} />
          </div>
          <p className="n">Paired with a 2,000-loan credit threshold study and a 27,000+ startup SQL screen.</p>
        </>
      );

    case "capital-bikeshare-analytics":
      return (
        <>
          <b className="t">Trip duration skew across 862,444 rides</b>
          <div className="bar">
            <span>
              Mean ride duration <b>18.28 min</b>
            </span>
            <i style={{ width: "100%" }} />
          </div>
          <div className="bar" style={{ "--b": "#a8f02e" } as React.CSSProperties}>
            <span>
              Median ride duration <b>10.00 min</b>
            </span>
            <i style={{ width: "54.7%" }} />
          </div>
          <p className="n">Peaks at 5 PM (93,224 rides) and 8 AM (53,780 rides) across 771 stations.</p>
        </>
      );

    case "recording-academy-split":
      return (
        <>
          <b className="t">Average visit time after the Feb 2022 site split</b>
          <div className="bar" style={{ "--b": "#a8f02e" } as React.CSSProperties}>
            <span>
              recordingacademy.com <b>128.5s (up from 102.9s)</b>
            </span>
            <i style={{ width: "100%" }} />
          </div>
          <div className="bar">
            <span>
              grammy.com <b>83.0s (down from 102.9s)</b>
            </span>
            <i style={{ width: "64.6%" }} />
          </div>
          <p className="n">1,857 daily traffic rows (2017 to 2023). The AI draft had left out the grammy.com drop.</p>
        </>
      );

    case "intel-sustainability-sql":
      return (
        <>
          <b className="t">Energy saved per repurposed device (simulated data)</b>
          <div className="bar" style={{ "--b": "#a8f02e" } as React.CSSProperties}>
            <span>
              Older than 6 years <b>48.02 kWh</b>
            </span>
            <i style={{ width: "100%" }} />
          </div>
          <div className="bar">
            <span>
              3 years or newer <b>19.07 kWh</b>
            </span>
            <i style={{ width: "39.7%" }} />
          </div>
          <p className="n">601,740 simulated records in PostgreSQL. Older devices save about 2.5x the energy.</p>
        </>
      );

    case "operations-lp-forecasting":
      return (
        <>
          <b className="t">Forecast error (RMSE) before and after seasonal modeling in R</b>
          <div className="bar">
            <span>
              Baseline model <b>5,343 RMSE</b>
            </span>
            <i style={{ width: "100%" }} />
          </div>
          <div className="bar" style={{ "--b": "#a8f02e" } as React.CSSProperties}>
            <span>
              Multiplicative seasonal model <b>1,307 RMSE (-75.5%)</b>
            </span>
            <i style={{ width: "24.5%" }} />
          </div>
          <p className="n">Paired with Excel Solver LPs cutting modeled daily staffing wages 13.4% ($813/day).</p>
        </>
      );

    default:
      return (
        <>
          <b className="t">Case study summary</b>
          <p className="n">Verified coursework and analytics documentation.</p>
        </>
      );
  }
}
