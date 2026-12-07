import os
import base64
import subprocess
from PIL import Image

output_dir = os.path.abspath('output/instagram-carousel-n8n')
os.makedirs(output_dir, exist_ok=True)

logo_path = os.path.abspath('public/images/zeltrio-logo.jpg')
logo_base64 = ""
if os.path.exists(logo_path):
    with open(logo_path, 'rb') as f:
        logo_base64 = f"data:image/jpeg;base64,{base64.b64encode(f.read()).decode('utf-8')}"

slides = [
    # SLIDE 1: Hook / Cover
    {
        "filename": "slide-1-hook.png",
        "title": "N8N WORKFLOW AUTOMATION BLUEPRINT",
        "html": f"""
        <div class="slide">
            <div class="top-nav">
                <div class="brand">
                    <img src="{logo_base64}" class="logo" />
                    <div>
                        <div class="brand-name">ZELTRIO</div>
                        <div class="brand-sub">AUTOMATION LABS</div>
                    </div>
                </div>
                <div class="slide-indicator">01 / 07</div>
            </div>

            <div class="content-center">
                <div class="badge-accent">
                    <span class="dot-live"></span> THE MODERN OPS BLUEPRINT
                </div>
                
                <h1 class="hero-heading">
                    Still Doing Manual Work <br/>
                    In 2026? <br/>
                    <span class="gradient-text">Meet n8n &amp; Workflow Automation.</span>
                </h1>
                
                <p class="hero-sub">
                    How high-performing businesses eliminate 40+ hours of weekly repetitive admin, connect their entire software stack, and respond to customers in under 15 seconds.
                </p>

                <div class="pipeline-box">
                    <div class="pipe-node">
                        <span class="pn-icon">🌐</span>
                        <span class="pn-label">Website Lead</span>
                    </div>
                    <div class="pipe-arrow">──►</div>
                    <div class="pipe-node active-node">
                        <span class="pn-icon">⚡</span>
                        <span class="pn-label">n8n AI Engine</span>
                    </div>
                    <div class="pipe-arrow">──►</div>
                    <div class="pipe-node">
                        <span class="pn-icon">📊</span>
                        <span class="pn-label">CRM Sync</span>
                    </div>
                    <div class="pipe-arrow">──►</div>
                    <div class="pipe-node">
                        <span class="pn-icon">💬</span>
                        <span class="pn-label">WhatsApp Alert</span>
                    </div>
                </div>
            </div>

            <div class="bottom-footer">
                <div class="save-tip">🔖 SAVE THIS WORKFLOW GUIDE</div>
                <div class="swipe-prompt">SWIPE FOR THE BREAKDOWN <span>→</span></div>
            </div>
        </div>
        """
    },

    # SLIDE 2: What is n8n?
    {
        "filename": "slide-2-what-is-n8n.png",
        "title": "WHAT IS N8N?",
        "html": f"""
        <div class="slide">
            <div class="top-nav">
                <div class="brand">
                    <img src="{logo_base64}" class="logo" />
                    <div>
                        <div class="brand-name">ZELTRIO</div>
                        <div class="brand-sub">STEP 01: THE FOUNDATION</div>
                    </div>
                </div>
                <div class="slide-indicator">02 / 07</div>
            </div>

            <div class="content-body">
                <div class="badge-cobalt">THE ARCHITECTURE</div>
                <h2 class="slide-title">What Exactly Is n8n? <br/><span class="text-blue">(And Why Zapier Is Obsolete)</span></h2>
                <p class="slide-desc">Think of n8n as the central nervous system of your business. It is a visual, node-based automation engine that connects apps, databases, and AI models without writing glue code from scratch.</p>

                <div class="comparison-grid">
                    <div class="compare-card bad">
                        <div class="card-tag tag-red">❌ OLD TOOLS (ZAPIER / MAKE)</div>
                        <h3>Costly &amp; Restrictive</h3>
                        <ul>
                            <li>Charges heavily per task ($300 - $800/mo)</li>
                            <li>Slow execution queues on free tiers</li>
                            <li>Customer data stored on third-party clouds</li>
                            <li>Limited customization &amp; complex branching</li>
                        </ul>
                    </div>

                    <div class="compare-card good">
                        <div class="card-tag tag-green">✓ MODERN N8N WORKFLOWS</div>
                        <h3>Fast, Scalable &amp; Private</h3>
                        <ul>
                            <li>Self-hosted or cloud: run unlimited executions</li>
                            <li>Native AI Agent &amp; LLM nodes (LangChain)</li>
                            <li>100% data ownership on your own server</li>
                            <li>Custom JavaScript &amp; Python nodes included</li>
                        </ul>
                    </div>
                </div>

                <div class="callout-box">
                    <span class="callout-icon">💡</span>
                    <div class="callout-text">
                        <strong>The Bottom Line:</strong> Running 100,000 tasks/month in n8n costs virtually the same as running 100 tasks. Zero per-task tax on your growth.
                    </div>
                </div>
            </div>

            <div class="bottom-footer">
                <div class="save-tip">@zeltrio_agency</div>
                <div class="swipe-prompt">NEXT: CORE N8N TOOLS <span>→</span></div>
            </div>
        </div>
        """
    },

    # SLIDE 3: Core Tools in n8n
    {
        "filename": "slide-3-core-tools.png",
        "title": "THE 4 CORE N8N TOOLS",
        "html": f"""
        <div class="slide">
            <div class="top-nav">
                <div class="brand">
                    <img src="{logo_base64}" class="logo" />
                    <div>
                        <div class="brand-name">ZELTRIO</div>
                        <div class="brand-sub">STEP 02: THE TOOLKIT</div>
                    </div>
                </div>
                <div class="slide-indicator">03 / 07</div>
            </div>

            <div class="content-body">
                <div class="badge-cobalt">THE ENGINE BLOCKS</div>
                <h2 class="slide-title">The 4 Power Tools <br/>Inside Every n8n Workflow</h2>
                <p class="slide-desc">Every business process you run can be broken down into these four standardized building blocks:</p>

                <div class="tools-grid">
                    <div class="tool-card">
                        <div class="tc-header">
                            <span class="tc-num">01</span>
                            <span class="tc-badge badge-blue">TRIGGER</span>
                        </div>
                        <h4>Webhooks &amp; Event Listeners</h4>
                        <p>Listens 24/7 for events: a website form submission, a Stripe/Razorpay payment, a Calendly booking, or a new email.</p>
                    </div>

                    <div class="tool-card">
                        <div class="tc-header">
                            <span class="tc-num">02</span>
                            <span class="tc-badge badge-cyan">INTELLIGENCE</span>
                        </div>
                        <h4>AI Agents &amp; LLM Nodes</h4>
                        <p>Uses GPT-4o or Gemini to qualify inbound lead intent, summarize inquiries, parse PDF invoices, and extract contact info.</p>
                    </div>

                    <div class="tool-card">
                        <div class="tc-header">
                            <span class="tc-num">03</span>
                            <span class="tc-badge badge-emerald">DATA</span>
                        </div>
                        <h4>Database Connectors</h4>
                        <p>Reads and writes directly to Postgres, Supabase, MySQL, or Google Sheets with zero manual data entry or copy-pasting.</p>
                    </div>

                    <div class="tool-card">
                        <div class="tc-header">
                            <span class="tc-num">04</span>
                            <span class="tc-badge badge-purple">DISPATCH</span>
                        </div>
                        <h4>Communication APIs</h4>
                        <p>Dispatches instant notifications via WhatsApp Cloud API, Telegram, Slack, or Twilio SMS straight to your phone.</p>
                    </div>
                </div>

                <div class="metric-ribbon">
                    <span class="mr-icon">⚡</span>
                    <span>Result: End-to-end execution happens in under <strong>800 milliseconds</strong>.</span>
                </div>
            </div>

            <div class="bottom-footer">
                <div class="save-tip">@zeltrio_agency</div>
                <div class="swipe-prompt">NEXT: CRM AUTOMATION <span>→</span></div>
            </div>
        </div>
        """
    },

    # SLIDE 4: What is CRM Automation?
    {
        "filename": "slide-4-crm-automation.png",
        "title": "WHAT IS CRM AUTOMATION?",
        "html": f"""
        <div class="slide">
            <div class="top-nav">
                <div class="brand">
                    <img src="{logo_base64}" class="logo" />
                    <div>
                        <div class="brand-name">ZELTRIO</div>
                        <div class="brand-sub">STEP 03: REVENUE ENGINE</div>
                    </div>
                </div>
                <div class="slide-indicator">04 / 07</div>
            </div>

            <div class="content-body">
                <div class="badge-emerald">SALES VELOCITY</div>
                <h2 class="slide-title">What Is CRM Automation? <br/><span class="text-emerald">The 15-Second Lead Pipeline</span></h2>
                <p class="slide-desc">CRM Automation eliminates the black hole where leads sit unread in generic email inboxes for hours while competitors win their business.</p>

                <div class="timeline-container">
                    <div class="timeline-step">
                        <div class="t-badge">01</div>
                        <div class="t-content">
                            <h4>Visitor Submits Inquiry (11:30 PM)</h4>
                            <p>A prospect visits your website and requests a consultation or quote.</p>
                        </div>
                    </div>

                    <div class="timeline-step">
                        <div class="t-badge">02</div>
                        <div class="t-content">
                            <h4>n8n AI Enriches &amp; Scores The Lead (&lt; 2s)</h4>
                            <p>The AI extracts company info, tags intent (high/medium), and cleans telephone format.</p>
                        </div>
                    </div>

                    <div class="timeline-step">
                        <div class="t-badge">03</div>
                        <div class="t-content">
                            <h4>Automated CRM Record Created (&lt; 5s)</h4>
                            <p>Contact, company, and deal pipeline stage are synced to HubSpot, Zoho, or Sheets.</p>
                        </div>
                    </div>

                    <div class="timeline-step">
                        <div class="t-badge t-active">04</div>
                        <div class="t-content">
                            <h4>Instant WhatsApp Sales Alert (&lt; 15s)</h4>
                            <p>Sales rep's phone pings on WhatsApp with lead summary and a 1-tap call button.</p>
                        </div>
                    </div>
                </div>

                <div class="stat-banner">
                    <span class="sb-val">21x</span>
                    <span class="sb-desc">Businesses that contact leads within 5 minutes are <strong>21 times more likely</strong> to qualify and close the deal. (Harvard Business Review)</span>
                </div>
            </div>

            <div class="bottom-footer">
                <div class="save-tip">@zeltrio_agency</div>
                <div class="swipe-prompt">NEXT: BEFORE VS AFTER <span>→</span></div>
            </div>
        </div>
        """
    },

    # SLIDE 5: Measurable Business Impact (Before vs After)
    {
        "filename": "slide-5-business-impact.png",
        "title": "MEASURABLE BUSINESS IMPACT",
        "html": f"""
        <div class="slide">
            <div class="top-nav">
                <div class="brand">
                    <img src="{logo_base64}" class="logo" />
                    <div>
                        <div class="brand-name">ZELTRIO</div>
                        <div class="brand-sub">STEP 04: VERIFIED ROI</div>
                    </div>
                </div>
                <div class="slide-indicator">05 / 07</div>
            </div>

            <div class="content-body">
                <div class="badge-accent">MEASURABLE NUMBERS</div>
                <h2 class="slide-title">The Real Impact <br/>On Your Bottom Line</h2>
                <p class="slide-desc">Automation isn't just about cool tech—it's about recovering lost revenue and cutting manual operating overhead.</p>

                <div class="matrix-grid">
                    <div class="matrix-card m-bad">
                        <div class="m-title-bad">WITHOUT AUTOMATION (MANUAL)</div>
                        <div class="m-row">
                            <span class="m-metric">14+ Hours</span>
                            <span class="m-lbl">Average lead response time</span>
                        </div>
                        <div class="m-row">
                            <span class="m-metric">35%</span>
                            <span class="m-lbl">Lost leads dropped in inboxes</span>
                        </div>
                        <div class="m-row">
                            <span class="m-metric">15 Hrs/Wk</span>
                            <span class="m-lbl">Wasted on manual data entry</span>
                        </div>
                        <div class="m-row">
                            <span class="m-metric">High Churn</span>
                            <span class="m-lbl">Clients wait for manual invoices</span>
                        </div>
                    </div>

                    <div class="matrix-card m-good">
                        <div class="m-title-good">WITH ZELTRIO AUTOMATIONS</div>
                        <div class="m-row">
                            <span class="m-metric text-emerald">&lt; 30 Seconds</span>
                            <span class="m-lbl">Instant multi-channel response</span>
                        </div>
                        <div class="m-row">
                            <span class="m-metric text-emerald">0%</span>
                            <span class="m-lbl">Zero dropped leads (100% logged)</span>
                        </div>
                        <div class="m-row">
                            <span class="m-metric text-emerald">45+ Hrs/Mo</span>
                            <span class="m-lbl">Recovered staff productivity</span>
                        </div>
                        <div class="m-row">
                            <span class="m-metric text-emerald">3.2x Lift</span>
                            <span class="m-lbl">Higher consultation booking rate</span>
                        </div>
                    </div>
                </div>

                <div class="highlight-quote">
                    "If a computer can do it in 200 milliseconds, your human team shouldn't be spending 20 minutes doing it."
                </div>
            </div>

            <div class="bottom-footer">
                <div class="save-tip">@zeltrio_agency</div>
                <div class="swipe-prompt">NEXT: REAL-WORLD USE CASES <span>→</span></div>
            </div>
        </div>
        """
    },

    # SLIDE 6: 3 Practical Enterprise Use Cases
    {
        "filename": "slide-6-real-world-use-cases.png",
        "title": "3 REAL-WORLD USE CASES",
        "html": f"""
        <div class="slide">
            <div class="top-nav">
                <div class="brand">
                    <img src="{logo_base64}" class="logo" />
                    <div>
                        <div class="brand-name">ZELTRIO</div>
                        <div class="brand-sub">APPLIED ENGINEERING</div>
                    </div>
                </div>
                <div class="slide-indicator">06 / 07</div>
            </div>

            <div class="content-body">
                <div class="badge-cobalt">FIELD-TESTED EXAMPLES</div>
                <h2 class="slide-title">3 High-ROI Systems <br/>We Build For Clients</h2>
                <p class="slide-desc">Here is how our clients use custom n8n pipelines to automate their core business operations:</p>

                <div class="cases-list">
                    <div class="case-box">
                        <div class="cb-top">
                            <span class="cb-tag">HEALTHCARE &amp; CLINICS</span>
                            <span class="cb-stat">+185% Patient Bookings</span>
                        </div>
                        <h4>3-Tap Appointment Intake &amp; WhatsApp Reminder</h4>
                        <p>Patient books appointment → n8n reserves doctor's Google Calendar → dispatches instant WhatsApp confirmation + sends automated reminder 24h prior.</p>
                        <div class="cb-stack">Next.js · WhatsApp Cloud API · Google Calendar API · n8n</div>
                    </div>

                    <div class="case-box">
                        <div class="cb-top">
                            <span class="cb-tag">B2B &amp; MANUFACTURING</span>
                            <span class="cb-stat">+240% RFQ Quotes</span>
                        </div>
                        <h4>Dynamic Machinery RFQ &amp; Spec Sheet Generator</h4>
                        <p>Buyer submits machine spec requirements → n8n automatically compiles a branded PDF spec sheet → notifies sales engineer with custom quote draft.</p>
                        <div class="cb-stack">n8n · PDF Generator · Zoho CRM · Edge Webhooks</div>
                    </div>

                    <div class="case-box">
                        <div class="cb-top">
                            <span class="cb-tag">D2C &amp; E-COMMERCE</span>
                            <span class="cb-stat">4.2x ROAS Lift</span>
                        </div>
                        <h4>Abandoned Cart Recovery &amp; Shipping Tracker</h4>
                        <p>Customer drops off at checkout → n8n triggers tailored WhatsApp recovery offer in 30 mins → syncs tracking notifications on shipment dispatch.</p>
                        <div class="cb-stack">Shopify / Next.js · Meta CAPI · WhatsApp API · n8n</div>
                    </div>
                </div>
            </div>

            <div class="bottom-footer">
                <div class="save-tip">@zeltrio_agency</div>
                <div class="swipe-prompt">NEXT: EXCLUSIVE 50% OFF OFFER <span>→</span></div>
            </div>
        </div>
        """
    },

    # SLIDE 7: High-Precision Promotional Offer (50% OFF to Next 8 Customers)
    {
        "filename": "slide-7-promo-offer.png",
        "title": "EXCLUSIVE LAUNCH OFFER - 50% OFF",
        "html": f"""
        <div class="slide promo-bg">
            <div class="top-nav">
                <div class="brand">
                    <img src="{logo_base64}" class="logo" />
                    <div>
                        <div class="brand-name">ZELTRIO</div>
                        <div class="brand-sub">DIGITAL SERVICES</div>
                    </div>
                </div>
                <div class="slide-indicator promo-pill">LIMITED TIME OFFER</div>
            </div>

            <div class="content-body">
                <div class="promo-header">
                    <div class="hero-logo-container">
                        <img src="{logo_base64}" class="hero-logo" />
                    </div>

                    <div class="urgency-badge">
                        🔥 SPECIAL LAUNCH OFFER
                    </div>
                    
                    <h2 class="promo-headline">
                        Ready To Automate Your Operations <br/>
                        <span class="gradient-promo">&amp; Double Your Conversions?</span>
                    </h2>
                    
                    <p class="promo-sub">
                        Stop losing leads to slow response times. We build high-speed Next.js web applications, technical SEO architecture, and custom n8n automation pipelines for your brand.
                    </p>
                </div>

                <div class="deal-card">
                    <div class="deal-tag">EXCLUSIVE BATCH</div>
                    <div class="deal-content">
                        <div class="deal-discount">50% OFF</div>
                        <div class="deal-details">
                            <div class="slots-alert">⚡ NEXT 8 CUSTOMERS ONLY</div>
                            <div class="slots-sub">First-Come, First-Served Basis</div>
                        </div>
                    </div>
                </div>

                <div class="features-grid">
                    <div class="feat-item">✓ Bespoke Next.js 15 Web Applications</div>
                    <div class="feat-item">✓ Custom n8n Automated Lead Pipelines</div>
                    <div class="feat-item">✓ Instant WhatsApp &amp; CRM Lead Alerts (&lt; 15s)</div>
                    <div class="feat-item">✓ Technical SEO &amp; Google Local 3-Pack Rank</div>
                    <div class="feat-item">✓ 100% Client Code &amp; Workflow Ownership</div>
                    <div class="feat-item">✓ Zero Slow Templates or Vendor Lock-In</div>
                </div>

                <div class="brand-contact-card">
                    <div class="bcc-row">
                        <div class="bcc-item">
                            <span class="bcc-label">🌐 OFFICIAL WEBSITE</span>
                            <span class="bcc-val">www.zeltriodigital.online</span>
                        </div>
                        <div class="bcc-item">
                            <span class="bcc-label">✉️ INQUIRIES &amp; SCOPES</span>
                            <span class="bcc-val">contact@zeltriodigital.online</span>
                        </div>
                    </div>
                    <div class="cta-banner">
                        <span>👉 DM us "AUTOMATE" or click the Link in Bio to claim 1 of the 8 slots!</span>
                    </div>
                </div>
            </div>

            <div class="bottom-footer promo-footer">
                <div class="save-tip">ZELTRIO DIGITAL SERVICES</div>
                <div class="swipe-prompt">CREATE • INNOVATE • GROW</div>
            </div>
        </div>
        """
    }
]

# CSS Stylesheet designed for 1080x1350 Instagram Carousel
shared_css = """
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;600;700&display=swap');

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    width: 1080px;
    height: 1350px;
    background-color: #0A192F;
    color: #F8FAFC;
    font-family: 'Inter', sans-serif;
    overflow: hidden;
    -webkit-font-smoothing: antialiased;
}

.slide {
    width: 1080px;
    height: 1350px;
    padding: 60px 72px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background: radial-gradient(circle at 85% 15%, #173252 0%, #0A192F 70%);
    position: relative;
}

.promo-bg {
    background: radial-gradient(circle at 50% 20%, #173B6C 0%, #081426 75%);
}

/* TOP NAVIGATION */
.top-nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid rgba(226, 232, 240, 0.12);
    padding-bottom: 22px;
}

.brand {
    display: flex;
    align-items: center;
    gap: 16px;
}

.logo {
    width: 54px;
    height: 54px;
    border-radius: 50%;
    border: 2px solid #2563EB;
    background: #FFFFFF;
    object-fit: cover;
    box-shadow: 0 4px 14px rgba(37, 99, 235, 0.35);
}

.brand-name {
    font-family: 'IBM Plex Sans', sans-serif;
    font-weight: 800;
    font-size: 20px;
    letter-spacing: 0.05em;
    color: #FFFFFF;
}

.brand-sub {
    font-family: 'Inter', sans-serif;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.12em;
    color: #38BDF8;
}

.slide-indicator {
    font-family: 'JetBrains Mono', monospace;
    font-size: 14px;
    font-weight: 700;
    background: rgba(37, 99, 235, 0.15);
    border: 1px solid rgba(37, 99, 235, 0.35);
    color: #93C5FD;
    padding: 6px 14px;
    border-radius: 20px;
}

.promo-pill {
    background: rgba(239, 68, 68, 0.2);
    border: 1px solid #EF4444;
    color: #FCA5A5;
}

/* BADGES */
.badge-accent, .badge-cobalt, .badge-danger, .badge-emerald {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 6px 16px;
    border-radius: 30px;
    margin-bottom: 16px;
}

.badge-accent, .badge-cobalt {
    background: rgba(37, 99, 235, 0.2);
    color: #60A5FA;
    border: 1px solid rgba(96, 165, 250, 0.4);
}

.badge-emerald {
    background: rgba(16, 185, 129, 0.2);
    color: #34D399;
    border: 1px solid rgba(52, 211, 153, 0.4);
}

.dot-live {
    width: 8px;
    height: 8px;
    background: #10B981;
    border-radius: 50%;
    box-shadow: 0 0 10px #10B981;
}

/* HEADINGS */
.hero-heading {
    font-family: 'IBM Plex Sans', sans-serif;
    font-size: 60px;
    font-weight: 800;
    line-height: 1.15;
    letter-spacing: -0.02em;
    color: #FFFFFF;
    margin-bottom: 22px;
}

.gradient-text {
    background: linear-gradient(135deg, #60A5FA 0%, #38BDF8 50%, #93C5FD 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.text-blue {
    color: #60A5FA;
}

.text-emerald {
    color: #34D399;
}

.hero-sub {
    font-size: 21px;
    line-height: 1.5;
    color: #94A3B8;
    max-width: 880px;
    margin-bottom: 44px;
}

.slide-title {
    font-family: 'IBM Plex Sans', sans-serif;
    font-size: 44px;
    font-weight: 800;
    line-height: 1.2;
    letter-spacing: -0.01em;
    color: #FFFFFF;
    margin-bottom: 14px;
}

.slide-desc {
    font-size: 18px;
    line-height: 1.5;
    color: #94A3B8;
    margin-bottom: 28px;
}

/* PIPELINE VISUAL (SLIDE 1) */
.pipeline-box {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: rgba(15, 23, 42, 0.85);
    border: 1px solid #1E3A5F;
    border-radius: 20px;
    padding: 28px 32px;
    box-shadow: 0 12px 36px rgba(0, 0, 0, 0.45);
}

.pipe-node {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
}

.pn-icon {
    font-size: 32px;
    background: rgba(30, 41, 59, 0.8);
    border: 1px solid #334155;
    width: 68px;
    height: 68px;
    border-radius: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.active-node .pn-icon {
    background: rgba(37, 99, 235, 0.25);
    border: 2px solid #3B82F6;
    box-shadow: 0 0 20px rgba(59, 130, 246, 0.5);
}

.pn-label {
    font-size: 13px;
    font-weight: 700;
    color: #E2E8F0;
}

.pipe-arrow {
    font-family: 'JetBrains Mono', monospace;
    font-size: 18px;
    color: #38BDF8;
    font-weight: 700;
}

/* COMPARISON CARDS (SLIDE 2) */
.comparison-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 22px;
    margin-bottom: 24px;
}

.compare-card {
    border-radius: 18px;
    padding: 26px 22px;
    display: flex;
    flex-direction: column;
}

.compare-card.bad {
    background: rgba(239, 68, 68, 0.08);
    border: 1px solid rgba(239, 68, 68, 0.3);
}

.compare-card.good {
    background: rgba(16, 185, 129, 0.08);
    border: 1px solid rgba(16, 185, 129, 0.35);
}

.card-tag {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.1em;
    margin-bottom: 12px;
}

.tag-red { color: #F87171; }
.tag-green { color: #34D399; }

.compare-card h3 {
    font-size: 21px;
    font-weight: 700;
    color: #FFFFFF;
    margin-bottom: 14px;
}

.compare-card ul {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.compare-card li {
    font-size: 14.5px;
    line-height: 1.4;
    color: #CBD5E1;
}

.callout-box {
    display: flex;
    align-items: center;
    gap: 16px;
    background: rgba(37, 99, 235, 0.12);
    border: 1px solid #2563EB;
    border-radius: 16px;
    padding: 18px 22px;
}

.callout-icon {
    font-size: 28px;
}

.callout-text {
    font-size: 15.5px;
    line-height: 1.45;
    color: #E2E8F0;
}

/* TOOLS GRID (SLIDE 3) */
.tools-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 18px;
    margin-bottom: 22px;
}

.tool-card {
    background: rgba(15, 23, 42, 0.85);
    border: 1px solid #1E3A5F;
    border-radius: 16px;
    padding: 22px 20px;
}

.tc-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
}

.tc-num {
    font-family: 'JetBrains Mono', monospace;
    font-size: 18px;
    font-weight: 800;
    color: #64748B;
}

.tc-badge {
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.08em;
    padding: 3px 8px;
    border-radius: 6px;
}

.badge-blue { background: rgba(37, 99, 235, 0.3); color: #93C5FD; }
.badge-cyan { background: rgba(6, 182, 212, 0.3); color: #67E8F9; }
.badge-emerald { background: rgba(16, 185, 129, 0.3); color: #6EE7B7; }
.badge-purple { background: rgba(147, 51, 234, 0.3); color: #D8B4FE; }

.tool-card h4 {
    font-size: 17px;
    font-weight: 700;
    color: #FFFFFF;
    margin-bottom: 6px;
}

.tool-card p {
    font-size: 13.5px;
    line-height: 1.45;
    color: #94A3B8;
}

.metric-ribbon {
    display: flex;
    align-items: center;
    gap: 12px;
    background: rgba(56, 189, 248, 0.1);
    border: 1px solid rgba(56, 189, 248, 0.3);
    border-radius: 12px;
    padding: 14px 20px;
    font-size: 15px;
    color: #E2E8F0;
}

.mr-icon {
    font-size: 20px;
}

/* TIMELINE (SLIDE 4) */
.timeline-container {
    display: flex;
    flex-direction: column;
    gap: 14px;
    margin-bottom: 24px;
}

.timeline-step {
    display: flex;
    align-items: flex-start;
    gap: 18px;
    background: rgba(15, 23, 42, 0.8);
    border: 1px solid #1E3A5F;
    border-radius: 14px;
    padding: 16px 20px;
}

.t-badge {
    font-family: 'JetBrains Mono', monospace;
    font-size: 16px;
    font-weight: 800;
    color: #93C5FD;
    background: rgba(37, 99, 235, 0.25);
    border: 1px solid #3B82F6;
    width: 38px;
    height: 38px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    shrink: 0;
}

.t-active {
    background: rgba(16, 185, 129, 0.25);
    border-color: #10B981;
    color: #34D399;
}

.t-content h4 {
    font-size: 16.5px;
    font-weight: 700;
    color: #FFFFFF;
    margin-bottom: 4px;
}

.t-content p {
    font-size: 13.5px;
    line-height: 1.4;
    color: #94A3B8;
}

.stat-banner {
    display: flex;
    align-items: center;
    gap: 20px;
    background: rgba(16, 185, 129, 0.1);
    border: 1px solid #10B981;
    border-radius: 14px;
    padding: 16px 22px;
}

.sb-val {
    font-family: 'JetBrains Mono', monospace;
    font-size: 34px;
    font-weight: 900;
    color: #34D399;
}

.sb-desc {
    font-size: 14px;
    line-height: 1.45;
    color: #E2E8F0;
}

/* MATRIX (SLIDE 5) */
.matrix-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    margin-bottom: 22px;
}

.matrix-card {
    border-radius: 16px;
    padding: 22px 20px;
    display: flex;
    flex-direction: column;
    gap: 14px;
}

.m-bad {
    background: rgba(239, 68, 68, 0.08);
    border: 1px solid rgba(239, 68, 68, 0.3);
}

.m-good {
    background: rgba(16, 185, 129, 0.08);
    border: 1px solid rgba(16, 185, 129, 0.35);
}

.m-title-bad {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.08em;
    color: #F87171;
}

.m-title-good {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.08em;
    color: #34D399;
}

.m-row {
    display: flex;
    flex-direction: column;
}

.m-metric {
    font-family: 'JetBrains Mono', monospace;
    font-size: 20px;
    font-weight: 800;
    color: #FFFFFF;
}

.m-lbl {
    font-size: 12.5px;
    color: #94A3B8;
    margin-top: 2px;
}

.highlight-quote {
    background: rgba(15, 23, 42, 0.8);
    border-left: 4px solid #38BDF8;
    border-radius: 0 12px 12px 0;
    padding: 16px 20px;
    font-size: 15px;
    font-style: italic;
    color: #CBD5E1;
}

/* CASES (SLIDE 6) */
.cases-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.case-box {
    background: rgba(15, 23, 42, 0.85);
    border: 1px solid #1E3A5F;
    border-radius: 16px;
    padding: 20px 22px;
}

.cb-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
}

.cb-tag {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    font-weight: 700;
    color: #60A5FA;
    letter-spacing: 0.08em;
}

.cb-stat {
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    font-weight: 800;
    color: #34D399;
    background: rgba(16, 185, 129, 0.15);
    padding: 3px 10px;
    border-radius: 20px;
}

.case-box h4 {
    font-size: 17px;
    font-weight: 700;
    color: #FFFFFF;
    margin-bottom: 6px;
}

.case-box p {
    font-size: 13.5px;
    line-height: 1.45;
    color: #94A3B8;
    margin-bottom: 10px;
}

.cb-stack {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11.5px;
    color: #38BDF8;
    background: rgba(56, 189, 248, 0.1);
    border: 1px solid rgba(56, 189, 248, 0.25);
    padding: 4px 10px;
    border-radius: 6px;
    display: inline-block;
}

/* PROMO SLIDE (SLIDE 7) */
.promo-header {
    text-align: center;
    margin-bottom: 20px;
}

.hero-logo-container {
    display: flex;
    justify-content: center;
    margin-bottom: 12px;
}

.hero-logo {
    width: 72px;
    height: 72px;
    border-radius: 50%;
    border: 2px solid #38BDF8;
    background: #FFFFFF;
    object-fit: cover;
    box-shadow: 0 0 24px rgba(56, 189, 248, 0.45);
}

.urgency-badge {
    display: inline-block;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.1em;
    background: #EF4444;
    color: #FFFFFF;
    padding: 5px 16px;
    border-radius: 30px;
    margin-bottom: 10px;
    box-shadow: 0 4px 14px rgba(239, 68, 68, 0.4);
}

.promo-headline {
    font-family: 'IBM Plex Sans', sans-serif;
    font-size: 40px;
    font-weight: 800;
    line-height: 1.2;
    color: #FFFFFF;
    margin-bottom: 10px;
}

.gradient-promo {
    background: linear-gradient(135deg, #FDE047 0%, #F59E0B 50%, #EF4444 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.promo-sub {
    font-size: 15px;
    line-height: 1.45;
    color: #CBD5E1;
    max-width: 820px;
    margin: 0 auto;
}

.deal-card {
    background: linear-gradient(135deg, rgba(37, 99, 235, 0.25) 0%, rgba(30, 58, 138, 0.4) 100%);
    border: 2px solid #3B82F6;
    border-radius: 20px;
    padding: 22px 30px;
    margin-bottom: 20px;
    box-shadow: 0 8px 32px rgba(37, 99, 235, 0.25);
    position: relative;
}

.deal-tag {
    position: absolute;
    top: -12px;
    left: 28px;
    background: #2563EB;
    color: #FFFFFF;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.1em;
    padding: 4px 14px;
    border-radius: 20px;
}

.deal-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.deal-discount {
    font-family: 'IBM Plex Sans', sans-serif;
    font-size: 52px;
    font-weight: 900;
    color: #FACC15;
    letter-spacing: -0.02em;
}

.slots-alert {
    font-size: 19px;
    font-weight: 800;
    color: #FFFFFF;
}

.slots-sub {
    font-size: 13.5px;
    color: #93C5FD;
    font-weight: 500;
}

.features-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin-bottom: 20px;
}

.feat-item {
    font-size: 13px;
    font-weight: 600;
    color: #E2E8F0;
    background: rgba(15, 23, 42, 0.7);
    border: 1px solid #1E3A5F;
    border-radius: 10px;
    padding: 9px 12px;
}

.brand-contact-card {
    background: rgba(10, 25, 47, 0.9);
    border: 1px solid #334155;
    border-radius: 16px;
    padding: 18px 22px;
}

.bcc-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    border-bottom: 1px solid rgba(226, 232, 240, 0.1);
    padding-bottom: 12px;
    margin-bottom: 12px;
}

.bcc-item {
    display: flex;
    flex-direction: column;
}

.bcc-label {
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #94A3B8;
    margin-bottom: 3px;
}

.bcc-val {
    font-family: 'JetBrains Mono', monospace;
    font-size: 13.5px;
    font-weight: 700;
    color: #38BDF8;
}

.cta-banner {
    font-size: 15px;
    font-weight: 800;
    color: #FDE047;
    text-align: center;
}

/* FOOTER */
.bottom-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1px solid rgba(226, 232, 240, 0.12);
    padding-top: 20px;
    font-size: 14px;
    color: #64748B;
    font-weight: 600;
}

.swipe-prompt {
    display: flex;
    align-items: center;
    gap: 8px;
    color: #60A5FA;
    font-weight: 700;
    letter-spacing: 0.05em;
}

.promo-footer {
    border-top: 1px solid rgba(226, 232, 240, 0.15);
}
"""

chrome_path = r'C:\Program Files\Google\Chrome\Application\chrome.exe'

for i, slide in enumerate(slides):
    html_file = os.path.join(output_dir, f"slide-{i+1}.html")
    full_html = f"""<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>{slide['title']}</title>
    <style>
        {shared_css}
    </style>
</head>
<body>
    {slide['html']}
</body>
</html>"""
    
    with open(html_file, 'w', encoding='utf-8') as f:
        f.write(full_html)
    
    img_out = os.path.join(output_dir, slide["filename"])
    cmd = [
        chrome_path,
        '--headless',
        '--disable-gpu',
        '--no-sandbox',
        f'--screenshot={img_out}',
        '--window-size=1080,1350',
        '--hide-scrollbars',
        'file:///' + html_file.replace('\\', '/')
    ]
    
    print(f"Rendering Slide {i+1} -> {slide['filename']}...")
    subprocess.run(cmd, check=True)
    if os.path.exists(img_out):
        print(f"  ✓ Created: {img_out} ({os.path.getsize(img_out)} bytes)")

print("\nAll 7 n8n Workflow Automation Carousel slides rendered successfully!")
