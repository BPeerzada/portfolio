import React from "react";

interface CaseStudyFigureProps {
  slug: string;
}

export function CaseStudyFigure({ slug }: CaseStudyFigureProps) {
  switch (slug) {
    case "signaturelove-usf":
      return (
        <>
          <b className="t">The rules behind the app</b>
          <ol className="steps">
            <li>
              <b>Points</b>
              <span>Spending points never lowers your tier.</span>
            </li>
            <li>
              <b>Lock</b>
              <span>Leader ratings open only after 5 people answer.</span>
            </li>
            <li>
              <b>Log</b>
              <span>Changes to sensitive records are logged.</span>
            </li>
          </ol>
          <p className="n">A working prototype with sample data.</p>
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
          <p className="n">Same case, same 1,000 appointments. The model stays inside the 300-call limit.</p>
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
          <p className="n">The tradeoff: 65 false alarms, against 11 for the baseline.</p>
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
          <p className="n">11 of the report&apos;s 15 claims were wrong.</p>
        </>
      );

    case "claims-fraud-credit-risk":
      return (
        <>
          <b className="t">2,000 claims the model had not seen</b>
          <div className="bar" style={{ "--b": "#a8f02e" } as React.CSSProperties}>
            <span>
              Fraud cases caught (of 699) <b>506 (72.4%)</b>
            </span>
            <i style={{ width: "72.4%" }} />
          </div>
          <div className="bar">
            <span>
              Good claims wrongly flagged (of 1,301) <b>115 (8.8%)</b>
            </span>
            <i style={{ width: "8.8%" }} />
          </div>
          <p className="n">The loan and startup projects are below.</p>
        </>
      );

    case "capital-bikeshare-analytics":
      return (
        <>
          <b className="t">How long is a ride?</b>
          <div className="bar">
            <span>
              Average ride <b>18.28 min</b>
            </span>
            <i style={{ width: "100%" }} />
          </div>
          <div className="bar" style={{ "--b": "#a8f02e" } as React.CSSProperties}>
            <span>
              Median ride <b>10.00 min</b>
            </span>
            <i style={{ width: "54.7%" }} />
          </div>
          <p className="n">A few very long rides pull the average up.</p>
        </>
      );

    case "recording-academy-split":
      return (
        <>
          <b className="t">Average visit time after the Feb 2022 site split</b>
          <div className="bar" style={{ "--b": "#a8f02e" } as React.CSSProperties}>
            <span>
              recordingacademy.com <b>128.5 seconds</b>
            </span>
            <i style={{ width: "100%" }} />
          </div>
          <div className="bar">
            <span>
              grammy.com <b>83.0 seconds</b>
            </span>
            <i style={{ width: "64.6%" }} />
          </div>
          <p className="n">Before the split, the average visit was 102.9 seconds.</p>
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
          <p className="n">Simulated data, not Intel&apos;s real numbers.</p>
        </>
      );

    case "operations-lp-forecasting":
      return (
        <>
          <b className="t">Forecast error (RMSE) before and after adding the season</b>
          <div className="bar">
            <span>
              Simple trend <b>5,434 RMSE</b>
            </span>
            <i style={{ width: "100%" }} />
          </div>
          <div className="bar" style={{ "--b": "#a8f02e" } as React.CSSProperties}>
            <span>
              With the seasonal pattern <b>1,308 RMSE</b>
            </span>
            <i style={{ width: "24.1%" }} />
          </div>
          <p className="n">Quarterly visitors from Australia. The four Excel Solver plans are below.</p>
        </>
      );

    case "cpg-pricing-pnl-model":
      return (
        <>
          <b className="t">Extra modeled profit a day at the new price</b>
          <div className="bar" style={{ "--b": "#a8f02e" } as React.CSSProperties}>
            <span>
              Choco Chip Delight <b>$784</b>
            </span>
            <i style={{ width: "100%" }} />
          </div>
          <div className="bar" style={{ "--b": "#a8f02e" } as React.CSSProperties}>
            <span>
              Dark Cocoa Bliss <b>$539</b>
            </span>
            <i style={{ width: "68.8%" }} />
          </div>
          <div className="bar" style={{ "--b": "#a8f02e" } as React.CSSProperties}>
            <span>
              Peanut Butter Crunch <b>$474</b>
            </span>
            <i style={{ width: "60.5%" }} />
          </div>
          <div className="bar" style={{ "--b": "#a8f02e" } as React.CSSProperties}>
            <span>
              Caramel Fudge Squares <b>$418</b>
            </span>
            <i style={{ width: "53.3%" }} />
          </div>
          <p className="n">The four biggest gains. All 10 products together add about $2,600 a day.</p>
        </>
      );

    default:
      return (
        <>
          <b className="t">Case study summary</b>
          <p className="n">Class project.</p>
        </>
      );
  }
}
