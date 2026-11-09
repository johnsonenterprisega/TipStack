import os
import subprocess
import base64

OUTPUT_PATH = "/Users/tavarus/Desktop/StackUp_PRO_Paywall_Review_Screenshot.png"
CHROME_BIN = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
HTML_TMP = "/Users/tavarus/.gemini/antigravity/scratch/tipstack/scripts/temp_paywall.html"
ICON_PATH = "/Users/tavarus/.gemini/antigravity/scratch/tipstack/assets/icon.png"

with open(ICON_PATH, "rb") as f:
    icon_b64 = "data:image/png;base64," + base64.b64encode(f.read()).decode("utf-8")

html = f"""<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  * {{ box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", sans-serif; }}
  body {{
    width: 1290px;
    height: 2796px;
    background: #090B0E;
    color: #FFFFFF;
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }}

  /* Dynamic Island */
  .dynamic-island {{
    position: absolute;
    top: 24px;
    left: 50%;
    transform: translateX(-50%);
    width: 380px;
    height: 85px;
    background: #000000;
    border-radius: 45px;
    z-index: 100;
  }}

  /* Status Bar */
  .status-bar {{
    height: 120px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 65px;
    font-size: 38px;
    font-weight: 600;
    color: #FFFFFF;
  }}

  .content {{
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: 30px 60px 80px;
    justify-content: space-between;
  }}

  .hero-card {{
    background: linear-gradient(135deg, #10B981 0%, #06B6D4 50%, #3B82F6 100%);
    border-radius: 40px;
    padding: 60px 40px;
    text-align: center;
    box-shadow: 0 25px 60px rgba(16, 185, 129, 0.25);
    margin-bottom: 40px;
    position: relative;
  }}

  .hero-icon {{
    width: 150px;
    height: 150px;
    border-radius: 35px;
    margin: 0 auto 30px;
    box-shadow: 0 15px 35px rgba(0,0,0,0.4);
    border: 3px solid rgba(255,255,255,0.4);
  }}

  .hero-title {{
    font-size: 64px;
    font-weight: 800;
    letter-spacing: -1px;
    margin-bottom: 12px;
  }}

  .hero-subtitle {{
    font-size: 32px;
    font-weight: 500;
    opacity: 0.95;
    letter-spacing: 0.5px;
  }}

  .plans {{
    display: flex;
    gap: 30px;
    margin-bottom: 40px;
  }}

  .plan-card {{
    flex: 1;
    background: #141820;
    border: 3px solid #232936;
    border-radius: 32px;
    padding: 45px 35px;
    text-align: center;
    position: relative;
  }}

  .plan-card.active {{
    background: #18202A;
    border-color: #10B981;
    box-shadow: 0 10px 40px rgba(16, 185, 129, 0.2);
  }}

  .badge {{
    position: absolute;
    top: -20px;
    left: 50%;
    transform: translateX(-50%);
    background: linear-gradient(135deg, #F59E0B, #10B981);
    color: #000;
    font-weight: 800;
    font-size: 24px;
    padding: 8px 25px;
    border-radius: 20px;
    letter-spacing: 0.5px;
    white-space: nowrap;
  }}

  .plan-name {{
    font-size: 34px;
    font-weight: 700;
    margin-top: 10px;
    margin-bottom: 15px;
    color: #E2E8F0;
  }}

  .plan-price {{
    font-size: 58px;
    font-weight: 800;
    color: #10B981;
    margin-bottom: 10px;
  }}

  .plan-period {{
    font-size: 26px;
    color: #94A3B8;
  }}

  .features-list {{
    background: #141820;
    border: 2px solid #1E2532;
    border-radius: 32px;
    padding: 40px;
    margin-bottom: 40px;
    display: flex;
    flex-direction: column;
    gap: 35px;
  }}

  .feature-item {{
    display: flex;
    align-items: flex-start;
    gap: 30px;
  }}

  .feature-icon {{
    width: 68px;
    height: 68px;
    border-radius: 20px;
    background: rgba(16, 185, 129, 0.15);
    border: 2px solid rgba(16, 185, 129, 0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 36px;
    flex-shrink: 0;
  }}

  .feature-text h4 {{
    font-size: 34px;
    font-weight: 700;
    margin-bottom: 8px;
    color: #F8FAFC;
  }}

  .feature-text p {{
    font-size: 26px;
    color: #94A3B8;
    line-height: 1.4;
  }}

  .cta-btn {{
    background: linear-gradient(135deg, #10B981, #06B6D4);
    border-radius: 30px;
    padding: 40px;
    text-align: center;
    font-size: 38px;
    font-weight: 800;
    color: #000000;
    box-shadow: 0 15px 40px rgba(16, 185, 129, 0.35);
    margin-bottom: 25px;
  }}

  .footer-links {{
    display: flex;
    justify-content: center;
    gap: 40px;
    font-size: 26px;
    color: #64748B;
  }}
</style>
</head>
<body>
  <div class="dynamic-island"></div>
  <div class="status-bar">
    <span>9:41</span>
    <span style="display:flex; gap: 15px; align-items:center;">
      <span>5G</span>
      <span>100%</span>
    </span>
  </div>

  <div class="content">
    <div class="hero-card">
      <img class="hero-icon" src="{icon_b64}" />
      <div class="hero-title">StackUp PRO ⭐</div>
      <div class="hero-subtitle">Unlock Shift Intelligence & Full Tax Suite</div>
    </div>

    <div class="plans">
      <div class="plan-card active">
        <div class="badge">BEST VALUE • SAVE 45%</div>
        <div class="plan-name">Annual Pass</div>
        <div class="plan-price">$19.99</div>
        <div class="plan-period">$1.66 / month • Billed Yearly</div>
      </div>
      <div class="plan-card">
        <div class="plan-name">Monthly Pass</div>
        <div class="plan-price">$2.99</div>
        <div class="plan-period">Billed Monthly • Cancel Anytime</div>
      </div>
    </div>

    <div class="features-list">
      <div class="feature-item">
        <div class="feature-icon">⚡</div>
        <div class="feature-text">
          <h4>Unlimited Workplaces</h4>
          <p>Track multiple restaurants, bars & gig shifts with custom wage rates & auto tip-out math.</p>
        </div>
      </div>
      <div class="feature-item">
        <div class="feature-icon">📄</div>
        <div class="feature-text">
          <h4>1-Click CSV & IRS Tax Schedules</h4>
          <p>Instant tax-ready spreadsheet exports of shifts, hours, tips & tip-out deductions.</p>
        </div>
      </div>
      <div class="feature-item">
        <div class="feature-icon">🛡️</div>
        <div class="feature-text">
          <h4>2026 "No Tax on Tips" Relief Gauge</h4>
          <p>Live estimation of take-home tip relief and pay period tax optimization.</p>
        </div>
      </div>
      <div class="feature-item">
        <div class="feature-icon">🚫</div>
        <div class="feature-text">
          <h4>100% Ad-Free Experience</h4>
          <p>Lightning-fast shift logging with zero banner or video interruptions.</p>
        </div>
      </div>
    </div>

    <div>
      <div class="cta-btn">Start 7-Day Free Trial</div>
      <div class="footer-links">
        <span>Restore Purchases</span>
        <span>•</span>
        <span>Terms of Use (EULA)</span>
        <span>•</span>
        <span>Privacy Policy</span>
      </div>
    </div>
  </div>
</body>
</html>
"""

with open(HTML_TMP, "w", encoding="utf-8") as f:
    f.write(html)

cmd = [
    CHROME_BIN,
    "--headless",
    "--hide-scrollbars",
    "--disable-gpu",
    "--window-size=1290,2796",
    f"--screenshot={OUTPUT_PATH}",
    HTML_TMP
]
subprocess.run(cmd, check=True)
print("SUCCESS: Rendered", OUTPUT_PATH)
