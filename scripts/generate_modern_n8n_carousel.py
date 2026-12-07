import os
import base64
import subprocess
from PIL import Image

output_dir = os.path.abspath('output/instagram-carousel-modern-n8n')
os.makedirs(output_dir, exist_ok=True)

logo_path = os.path.abspath('public/images/zeltrio-logo.jpg')
logo_base64 = ""
if os.path.exists(logo_path):
    with open(logo_path, 'rb') as f:
        logo_base64 = f"data:image/jpeg;base64,{base64.b64encode(f.read()).decode('utf-8')}"

slides = [
    # SLIDE 1: Hook / The Autonomous Company (Modern Light Studio Aesthetic)
    {
        "filename": "slide-1-hook.png",
        "title": "THE AUTONOMOUS COMPANY",
        "html": f"""
        <div class="slide light-mode">
            <div class="top-nav">
                <div class="brand">
                    <img src="{logo_base64}" class="logo" />
                    <div>
                        <div class="brand-name">ZELTRIO</div>
                        <div class="brand-sub">WORKFLOW LABS</div>
                    </div>
                </div>
                <div class="slide-indicator">01 / 07 • 2026 BLUEPRINT</div>
            </div>

            <div class="content-body">
                <div class="badge-pill">
                    <span class="live-dot"></span> THE 24/7 OPERATING SYSTEM
                </div>
                
                <h1 class="hero-heading">
                    The Autonomous <br/>
                    Company. <br/>
                    <span class="text-cobalt">How Smart Brands Run On n8n &amp; CRM.</span>
                </h1>
                
                <p class="hero-sub">
                    While competitors take 14 hours to answer an inquiry, automated businesses capture, qualify, and respond to customers in under 15 seconds. Here is the exact architecture.
                </p>

                <!-- REALISTIC WORKFLOW CANVAS MOCKUP -->
                <div class="canvas-mockup">
                    <div class="canvas-header">
                        <div class="dots">
                            <span class="d-red"></span>
                            <span class="d-yellow"></span>
                            <span class="d-green"></span>
                        </div>
                        <span class="canvas-title">n8n_production_lead_intake.workflow</span>
                        <span class="canvas-status">● LIVE 24/7</span>
                    </div>

                    <div class="nodes-flow">
                        <div class="node-item">
                            <div class="node-icon bg-blue-subtle">🌐</div>
                            <div class="node-label">Website Lead</div>
                            <span class="node-badge">Trigger</span>
                        </div>
                        <div class="node-wire">
                            <span class="wire-pulse"></span>
                        </div>
                        <div class="node-item active-pulse">
                            <div class="node-icon bg-indigo-subtle">⚡</div>
                            <div class="node-label">n8n AI Engine</div>
                            <span class="node-badge badge-green">Qualify</span>
                        </div>
                        <div class="node-wire">
                            <span class="wire-pulse"></span>
                        </div>
                        <div class="node-item">
                            <div class="node-icon bg-cyan-subtle">📊</div>
                            <div class="node-label">HubSpot CRM</div>
                            <span class="node-badge">Sync</span>
                        </div>
                        <div class="node-wire">
                            <span class="wire-pulse"></span>
                        </div>
                        <div class="node-item">
                            <div class="node-icon bg-emerald-subtle">💬</div>
                            <div class="node-label">WhatsApp Alert</div>
                            <span class="node-badge badge-blue">&lt; 15s</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="bottom-footer">
                <div class="save-tag">🔖 SAVE TO RE-ENGINEER YOUR BUSINESS</div>
                <div class="swipe-tag">SWIPE FOR THE SYSTEM <span>→</span></div>
            </div>
        </div>
        """
    },

    # SLIDE 2: What is n8n?
    {
        "filename": "slide-2-what-is-n8n.png",
        "title": "WHAT IS N8N?",
        "html": f"""
        <div class="slide light-mode">
            <div class="top-nav">
                <div class="brand">
                    <img src="{logo_base64}" class="logo" />
                    <div>
                        <div class="brand-name">ZELTRIO</div>
                        <div class="brand-sub">STEP 01: ARCHITECTURE</div>
                    </div>
                </div>
                <div class="slide-indicator">02 / 07</div>
            </div>

            <div class="content-body">
                <div class="badge-pill">
                    <span class="live-dot dot-blue"></span> CORE ENGINE
                </div>

                <h2 class="slide-heading">
                    What Exactly Is n8n? <br/>
                    <span class="text-cobalt">And Why Zapier Is Rapidly Obsolete.</span>
                </h2>
                
                <p class="slide-desc">
                    Think of n8n as the central nervous system of your business. It is a visual, open-source workflow orchestration engine that connects your apps, databases, and AI models into automated loops.
                </p>

                <div class="bento-comparison">
                    <div class="bento-col bento-legacy">
                        <div class="bento-pill pill-danger">❌ THE LEGACY WAY (ZAPIER / MAKE)</div>
                        <h3 class="bento-title">The "Per-Task" Tax</h3>
                        <div class="bento-points">
                            <div class="bp-item">
                                <span class="bp-icon">💸</span>
                                <div><strong>Cost grows as you scale:</strong> $400 - $1,000+/mo for simple high-volume tasks.</div>
                            </div>
                            <div class="bp-item">
                                <span class="bp-icon">🔒</span>
                                <div><strong>Data lock-in:</strong> Customer contacts and sensitive business records sit on third-party servers.</div>
                            </div>
                            <div class="bp-item">
                                <span class="bp-icon">🐢</span>
                                <div><strong>Slow execution queues:</strong> Shared cloud queues delay critical lead responses.</div>
                            </div>
                        </div>
                    </div>

                    <div class="bento-col bento-modern">
                        <div class="bento-pill pill-success">✓ THE N8N STANDARD</div>
                        <h3 class="bento-title">Infinite Scale &amp; Privacy</h3>
                        <div class="bento-points">
                            <div class="bp-item">
                                <span class="bp-icon">⚡</span>
                                <div><strong>$0 Per-Task Tax:</strong> Run 200,000 tasks/month for the exact same cost as 10 tasks.</div>
                            </div>
                            <div class="bp-item">
                                <span class="bp-icon">🛡️</span>
                                <div><strong>100% Data Sovereignty:</strong> Runs on your private server or private cloud instance.</div>
                            </div>
                            <div class="bp-item">
                                <span class="bp-icon">🧠</span>
                                <div><strong>Native AI Agents:</strong> Built-in LangChain, OpenAI, and Gemini model connectors.</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="pro-strip">
                    <span class="ps-icon">💡</span>
                    <span><strong>Pro Takeaway:</strong> Modern founders don't rent fragmented subscriptions. They own their automated infrastructure.</span>
                </div>
            </div>

            <div class="bottom-footer">
                <div class="save-tag">@zeltrio_agency</div>
                <div class="swipe-tag">NEXT: THE 4 POWER TOOLS <span>→</span></div>
            </div>
        </div>
        """
    },

    # SLIDE 3: The 4 Core Tool Engines in n8n
    {
        "filename": "slide-3-core-tools.png",
        "title": "THE 4 CORE TOOL ENGINES",
        "html": f"""
        <div class="slide light-mode">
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
                <div class="badge-pill">
                    <span class="live-dot dot-cyan"></span> BUILDING BLOCKS
                </div>

                <h2 class="slide-heading">
                    The 4 Core Tool Engines <br/>
                    <span class="text-cobalt">Inside Every Automated Pipeline</span>
                </h2>
                
                <p class="slide-desc">
                    Every commercial workflow we engineer at Zeltrio is built using four enterprise nodes:
                </p>

                <div class="tools-quad-grid">
                    <div class="quad-card">
                        <div class="qc-top">
                            <div class="qc-icon bg-blue">📡</div>
                            <span class="qc-status">LISTENER</span>
                        </div>
                        <h4 class="qc-name">Webhooks &amp; Triggers</h4>
                        <p class="qc-desc">Listens 24/7 for events: website contact forms, Razorpay payments, calendar appointments, or inbound emails.</p>
                        <div class="qc-badge">Latency: &lt; 20ms</div>
                    </div>

                    <div class="quad-card">
                        <div class="qc-top">
                            <div class="qc-icon bg-purple">🧠</div>
                            <span class="qc-status status-ai">INTELLIGENCE</span>
                        </div>
                        <h4 class="qc-name">AI Agents &amp; LLMs</h4>
                        <p class="qc-desc">Analyzes incoming inquiries, scores purchase intent, extracts budget/phone, and eliminates spam automatically.</p>
                        <div class="qc-badge">GPT-4o &bull; Gemini 1.5</div>
                    </div>

                    <div class="quad-card">
                        <div class="qc-top">
                            <div class="qc-icon bg-emerald">🗄️</div>
                            <span class="qc-status status-db">PERSISTENCE</span>
                        </div>
                        <h4 class="qc-name">Database Connectors</h4>
                        <p class="qc-desc">Reads &amp; writes instantly to Postgres, Supabase, MySQL, or Google Sheets with zero manual data entry.</p>
                        <div class="qc-badge">Full Data Integrity</div>
                    </div>

                    <div class="quad-card">
                        <div class="qc-top">
                            <div class="qc-icon bg-amber">💬</div>
                            <span class="qc-status status-dispatch">DISPATCH</span>
                        </div>
                        <h4 class="qc-name">Communication APIs</h4>
                        <p class="qc-desc">Dispatches instant WhatsApp Business API notifications, Slack alerts, or transactional SMS to your team's phones.</p>
                        <div class="qc-badge">WhatsApp Cloud API</div>
                    </div>
                </div>

                <div class="execution-badge">
                    <span>⚡ <strong>Total Pipeline Execution Speed:</strong> Under 650 milliseconds end-to-end.</span>
                </div>
            </div>

            <div class="bottom-footer">
                <div class="save-tag">@zeltrio_agency</div>
                <div class="swipe-tag">NEXT: WHAT IS CRM AUTOMATION? <span>→</span></div>
            </div>
        </div>
        """
    },

    # SLIDE 4: What is CRM Automation?
    {
        "filename": "slide-4-crm-automation.png",
        "title": "WHAT IS CRM AUTOMATION?",
        "html": f"""
        <div class="slide light-mode">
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
                <div class="badge-pill">
                    <span class="live-dot dot-emerald"></span> REVENUE MULTIPLIER
                </div>

                <h2 class="slide-heading">
                    What Is CRM Automation? <br/>
                    <span class="text-emerald">The 15-Second Lead Pipeline.</span>
                </h2>
                
                <p class="slide-desc">
                    Customer Relationship Management (CRM) automation eliminates the "black hole" where hot website leads sit unread in general inboxes for 12+ hours.
                </p>

                <!-- REALISTIC TIMELINE SIMULATOR -->
                <div class="timeline-box">
                    <div class="tl-item">
                        <div class="tl-time">11:32:00 PM</div>
                        <div class="tl-dot"></div>
                        <div class="tl-info">
                            <strong>Visitor Submits Inbound Form:</strong>
                            <p>Prospect requests high-ticket website scope on www.zeltriodigital.online</p>
                        </div>
                    </div>

                    <div class="tl-item">
                        <div class="tl-time">11:32:02 PM</div>
                        <div class="tl-dot"></div>
                        <div class="tl-info">
                            <strong>n8n AI Engine Parses &amp; Scores Lead:</strong>
                            <p>Categorizes requirement: "Healthcare Clinic Portal" | Tags intent: "High Priority"</p>
                        </div>
                    </div>

                    <div class="tl-item">
                        <div class="tl-time">11:32:05 PM</div>
                        <div class="tl-dot"></div>
                        <div class="tl-info">
                            <strong>CRM Synchronized:</strong>
                            <p>New Deal created in HubSpot / Zoho under "Qualified Leads" pipeline stage.</p>
                        </div>
                    </div>

                    <div class="tl-item tl-highlight">
                        <div class="tl-time">11:32:12 PM</div>
                        <div class="tl-dot dot-active"></div>
                        <div class="tl-info">
                            <strong>WhatsApp Sales Dispatch (&lt; 15s Total):</strong>
                            <div class="whatsapp-card">
                                <div class="wa-header">
                                    <span>💬 WhatsApp Business &bull; Now</span>
                                </div>
                                <div class="wa-body">
                                    <strong>🔥 NEW HOT LEAD: Dr. Rajesh Sharma</strong><br/>
                                    <span>Service: Clinic Portal &bull; Budget: ₹75,000</span><br/>
                                    <span class="wa-btn">📞 1-Tap Call: +91 98765 43210</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="harvard-stat">
                    <span class="hs-num">21x</span>
                    <span class="hs-txt">Leads contacted within 5 minutes are <strong>21 times more likely</strong> to convert than those called after 30 minutes. (Harvard Business Review)</span>
                </div>
            </div>

            <div class="bottom-footer">
                <div class="save-tag">@zeltrio_agency</div>
                <div class="swipe-tag">NEXT: BEFORE VS AFTER <span>→</span></div>
            </div>
        </div>
        """
    },

    # SLIDE 5: Measurable Financial Impact (Before vs After)
    {
        "filename": "slide-5-business-impact.png",
        "title": "MEASURABLE BUSINESS IMPACT",
        "html": f"""
        <div class="slide light-mode">
            <div class="top-nav">
                <div class="brand">
                    <img src="{logo_base64}" class="logo" />
                    <div>
                        <div class="brand-name">ZELTRIO</div>
                        <div class="brand-sub">STEP 04: VERIFIED METRICS</div>
                    </div>
                </div>
                <div class="slide-indicator">05 / 07</div>
            </div>

            <div class="content-body">
                <div class="badge-pill">
                    <span class="live-dot dot-blue"></span> ROI SCORECARD
                </div>

                <h2 class="slide-heading">
                    Manual Operations vs. <br/>
                    <span class="text-cobalt">Zeltrio Automated Systems</span>
                </h2>
                
                <p class="slide-desc">
                    Automation isn't just a technical upgrade—it fundamentally transforms your company's operating margin and response velocity.
                </p>

                <div class="comparison-matrix">
                    <div class="matrix-card card-before">
                        <div class="matrix-header-red">
                            <span>❌ MANUAL PROCESS (OLD WAY)</span>
                        </div>
                        <div class="matrix-rows">
                            <div class="mr-item">
                                <span class="mr-val val-red">14+ Hours</span>
                                <span class="mr-desc">Average inbound lead response time</span>
                            </div>
                            <div class="mr-item">
                                <span class="mr-val val-red">35% Dropped</span>
                                <span class="mr-desc">Inquiries lost in staff email inboxes</span>
                            </div>
                            <div class="mr-item">
                                <span class="mr-val val-red">15 Hrs/Wk</span>
                                <span class="mr-desc">Staff time burned on repetitive data entry</span>
                            </div>
                            <div class="mr-item">
                                <span class="mr-val val-red">High Churn</span>
                                <span class="mr-desc">Customers abandon slow manual intake</span>
                            </div>
                        </div>
                    </div>

                    <div class="matrix-card card-after">
                        <div class="matrix-header-green">
                            <span>✓ ZELTRIO n8n AUTOMATION</span>
                        </div>
                        <div class="matrix-rows">
                            <div class="mr-item">
                                <span class="mr-val val-green">&lt; 15 Seconds</span>
                                <span class="mr-desc">Instant WhatsApp &amp; CRM routing</span>
                            </div>
                            <div class="mr-item">
                                <span class="mr-val val-green">0% Dropped</span>
                                <span class="mr-desc">100% captured, logged, &amp; notified</span>
                            </div>
                            <div class="mr-item">
                                <span class="mr-val val-green">45+ Hrs/Mo</span>
                                <span class="mr-desc">Staff hours recovered for revenue work</span>
                            </div>
                            <div class="mr-item">
                                <span class="mr-val val-green">+72% Lift</span>
                                <span class="mr-desc">Higher consultation conversion rate</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="quote-strip">
                    <span>💬 <em>"If a computer can execute it in 200ms, your human staff shouldn't be wasting 20 minutes doing it manually."</em></span>
                </div>
            </div>

            <div class="bottom-footer">
                <div class="save-tag">@zeltrio_agency</div>
                <div class="swipe-tag">NEXT: 3 APPLIED SYSTEMS <span>→</span></div>
            </div>
        </div>
        """
    },

    # SLIDE 6: 3 High-ROI Systems We Build
    {
        "filename": "slide-6-real-world-systems.png",
        "title": "3 APPLIED SYSTEMS WE BUILD",
        "html": f"""
        <div class="slide light-mode">
            <div class="top-nav">
                <div class="brand">
                    <img src="{logo_base64}" class="logo" />
                    <div>
                        <div class="brand-name">ZELTRIO</div>
                        <div class="brand-sub">STEP 05: APPLIED WORKFLOWS</div>
                    </div>
                </div>
                <div class="slide-indicator">06 / 07</div>
            </div>

            <div class="content-body">
                <div class="badge-pill">
                    <span class="live-dot dot-blue"></span> PRODUCTION BLUEPRINTS
                </div>

                <h2 class="slide-heading">
                    3 High-ROI Systems <br/>
                    <span class="text-cobalt">You Can Deploy Tomorrow</span>
                </h2>
                
                <p class="slide-desc">
                    These are real automated architectures we engineer for service businesses and commercial brands:
                </p>

                <div class="systems-stack">
                    <div class="system-item">
                        <div class="si-header">
                            <span class="si-niche">HEALTHCARE &amp; CLINICS</span>
                            <span class="si-metric">+185% Patient Bookings</span>
                        </div>
                        <h4 class="si-title">3-Tap Patient Intake &amp; Calendar Pipeline</h4>
                        <p class="si-body">Patient selects appointment slot on mobile ➔ n8n books Google Calendar ➔ sends WhatsApp confirmation + automated reminder 24h prior.</p>
                        <div class="si-tags">Next.js 15 &bull; WhatsApp Cloud API &bull; Google Calendar &bull; n8n</div>
                    </div>

                    <div class="system-item">
                        <div class="si-header">
                            <span class="si-niche">B2B &amp; MANUFACTURING</span>
                            <span class="si-metric">+240% Qualified Quotes</span>
                        </div>
                        <h4 class="si-title">Dynamic Machinery RFQ &amp; Spec Generator</h4>
                        <p class="si-body">Client configures machinery parts ➔ n8n generates branded PDF quote &amp; specification sheet ➔ dispatches directly to sales engineer.</p>
                        <div class="si-tags">n8n Engine &bull; PDF Generator &bull; Zoho CRM &bull; Webhooks</div>
                    </div>

                    <div class="system-item">
                        <div class="si-header">
                            <span class="si-niche">CREATORS &amp; E-COMMERCE</span>
                            <span class="si-metric">4.2x ROAS Lift</span>
                        </div>
                        <h4 class="si-title">Automated Checkout Recovery &amp; Tracking</h4>
                        <p class="si-body">Abandoned checkout detected ➔ n8n triggers personal WhatsApp recovery offer in 20 minutes ➔ syncs shipping updates on dispatch.</p>
                        <div class="si-tags">Shopify / Next.js &bull; Meta CAPI &bull; WhatsApp API &bull; n8n</div>
                    </div>
                </div>
            </div>

            <div class="bottom-footer">
                <div class="save-tag">@zeltrio_agency</div>
                <div class="swipe-tag">NEXT: EXCLUSIVE 50% OFF OFFER <span>→</span></div>
            </div>
        </div>
        """
    },

    # SLIDE 7: High-Precision Promotional Offer (50% Off For Next 8 Customers)
    {
        "filename": "slide-7-promo-offer.png",
        "title": "EXCLUSIVE LAUNCH OFFER - 50% OFF",
        "html": f"""
        <div class="slide promo-mode">
            <div class="top-nav nav-dark">
                <div class="brand">
                    <img src="{logo_base64}" class="logo logo-dark" />
                    <div>
                        <div class="brand-name text-white">ZELTRIO</div>
                        <div class="brand-sub text-cyan">DIGITAL SERVICES</div>
                    </div>
                </div>
                <div class="slide-indicator indicator-dark">LIMITED TIME LAUNCH BATCH</div>
            </div>

            <div class="content-body">
                <div class="promo-center-header">
                    <!-- Prominent Central Logo Emblem -->
                    <div class="hero-emblem-wrap">
                        <img src="{logo_base64}" class="hero-emblem" />
                    </div>

                    <div class="urgency-pill">
                        ⚡ SPECIAL LAUNCH OFFER
                    </div>

                    <h2 class="promo-main-heading">
                        Ready To Automate Your Operations <br/>
                        <span class="gradient-gold">&amp; Scale Without The Chaos?</span>
                    </h2>

                    <p class="promo-subtext">
                        Stop losing leads to slow response times. We build high-speed Next.js web applications, technical SEO architecture, and custom n8n automation pipelines for your brand.
                    </p>
                </div>

                <!-- 50% OFF DEAL CONTAINER -->
                <div class="exclusive-deal-box">
                    <div class="edb-top">
                        <span class="edb-badge">EXCLUSIVE OFFER</span>
                        <span class="edb-slots">🔥 STRICTLY LIMITED TO NEXT 8 CLIENTS</span>
                    </div>

                    <div class="edb-main">
                        <div class="edb-discount">50% OFF</div>
                        <div class="edb-info">
                            <div class="edb-title">Full-Stack Web App + n8n Automation Sprint</div>
                            <div class="edb-subtitle">First-Come, First-Served Basis &bull; 8 of 15 Slots Remaining</div>
                        </div>
                    </div>
                </div>

                <!-- 6 VALUE BULLETS -->
                <div class="features-matrix">
                    <div class="fm-item">✓ Bespoke Next.js 15 Web Applications</div>
                    <div class="fm-item">✓ Custom n8n Automated Lead Pipelines</div>
                    <div class="fm-item">✓ Instant WhatsApp &amp; CRM Lead Alerts (&lt; 15s)</div>
                    <div class="fm-item">✓ Technical SEO &amp; Google Local 3-Pack Rank</div>
                    <div class="fm-item">✓ 100% Client Code &amp; Workflow Ownership</div>
                    <div class="fm-item">✓ Zero Slow Templates or Vendor Lock-In</div>
                </div>

                <!-- DIRECT CONTACT BAR -->
                <div class="contact-strip">
                    <div class="cs-row">
                        <div class="cs-col">
                            <span class="cs-lbl">🌐 OFFICIAL WEBSITE</span>
                            <span class="cs-val">www.zeltriodigital.online</span>
                        </div>
                        <div class="cs-col">
                            <span class="cs-lbl">✉️ INQUIRIES &amp; SCOPES</span>
                            <span class="cs-val">contact@zeltriodigital.online</span>
                        </div>
                    </div>
                    <div class="cs-cta">
                        👉 DM us "AUTOMATE" or click the Link in Bio to claim 1 of the 8 slots!
                    </div>
                </div>
            </div>

            <div class="bottom-footer footer-dark">
                <div class="save-tag text-slate">ZELTRIO DIGITAL SERVICES</div>
                <div class="swipe-tag text-cyan">CREATE &bull; INNOVATE &bull; GROW</div>
            </div>
        </div>
        """
    }
]

# High-Precision Modern CSS (Clean Light Studio + Obsidian Promo)
shared_css = """
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;600;700;800&display=swap');

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    width: 1080px;
    height: 1350px;
    font-family: 'Inter', sans-serif;
    overflow: hidden;
    -webkit-font-smoothing: antialiased;
}

/* LIGHT MODE BASE (SLIDES 1 TO 6) */
.slide.light-mode {
    width: 1080px;
    height: 1350px;
    padding: 56px 68px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background-color: #F8FAFC;
    background-image: 
        radial-gradient(circle at 90% 10%, rgba(37, 99, 235, 0.08) 0%, transparent 45%),
        radial-gradient(circle at 10% 90%, rgba(16, 185, 129, 0.05) 0%, transparent 45%),
        radial-gradient(#CBD5E1 1px, transparent 1px);
    background-size: 100% 100%, 100% 100%, 28px 28px;
    color: #0F172A;
    position: relative;
}

/* TOP NAV */
.top-nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #E2E8F0;
    padding-bottom: 20px;
}

.brand {
    display: flex;
    align-items: center;
    gap: 16px;
}

.logo {
    width: 52px;
    height: 52px;
    border-radius: 50%;
    border: 2px solid #2563EB;
    background: #FFFFFF;
    object-fit: cover;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.2);
}

.brand-name {
    font-family: 'IBM Plex Sans', sans-serif;
    font-weight: 800;
    font-size: 20px;
    letter-spacing: 0.04em;
    color: #102A43;
}

.brand-sub {
    font-family: 'Inter', sans-serif;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.12em;
    color: #2563EB;
}

.slide-indicator {
    font-family: 'JetBrains Mono', monospace;
    font-size: 13px;
    font-weight: 700;
    background: #FFFFFF;
    border: 1px solid #CBD5E1;
    color: #475569;
    padding: 6px 14px;
    border-radius: 20px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);
}

/* PILLS & BADGES */
.badge-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 11.5px;
    font-weight: 800;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    background: #EFF6FF;
    border: 1px solid #BFDBFE;
    color: #1E40AF;
    padding: 6px 16px;
    border-radius: 30px;
    margin-bottom: 14px;
}

.live-dot {
    width: 8px;
    height: 8px;
    background: #10B981;
    border-radius: 50%;
    box-shadow: 0 0 10px #10B981;
}

.dot-blue { background: #2563EB; box-shadow: 0 0 8px #2563EB; }
.dot-cyan { background: #06B6D4; box-shadow: 0 0 8px #06B6D4; }
.dot-emerald { background: #10B981; box-shadow: 0 0 8px #10B981; }

/* HEADINGS */
.hero-heading {
    font-family: 'IBM Plex Sans', sans-serif;
    font-size: 58px;
    font-weight: 800;
    line-height: 1.15;
    letter-spacing: -0.02em;
    color: #102A43;
    margin-bottom: 18px;
}

.slide-heading {
    font-family: 'IBM Plex Sans', sans-serif;
    font-size: 44px;
    font-weight: 800;
    line-height: 1.2;
    letter-spacing: -0.015em;
    color: #102A43;
    margin-bottom: 12px;
}

.text-cobalt {
    color: #2563EB;
}

.text-emerald {
    color: #059669;
}

.hero-sub {
    font-size: 20px;
    line-height: 1.5;
    color: #475569;
    max-width: 900px;
    margin-bottom: 40px;
}

.slide-desc {
    font-size: 17.5px;
    line-height: 1.5;
    color: #475569;
    margin-bottom: 26px;
}

/* WORKFLOW CANVAS MOCKUP (SLIDE 1) */
.canvas-mockup {
    background: #FFFFFF;
    border: 1px solid #CBD5E1;
    border-radius: 20px;
    padding: 24px 28px;
    box-shadow: 0 16px 40px -8px rgba(16, 42, 67, 0.12), 0 4px 12px rgba(16, 42, 67, 0.06);
}

.canvas-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #F1F5F9;
    padding-bottom: 16px;
    margin-bottom: 24px;
}

.dots {
    display: flex;
    gap: 6px;
}

.d-red, .d-yellow, .d-green {
    width: 10px;
    height: 10px;
    border-radius: 50%;
}
.d-red { background: #EF4444; }
.d-yellow { background: #F59E0B; }
.d-green { background: #10B981; }

.canvas-title {
    font-family: 'JetBrains Mono', monospace;
    font-size: 13px;
    font-weight: 600;
    color: #64748B;
}

.canvas-status {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    font-weight: 700;
    color: #059669;
    background: #ECFDF5;
    padding: 4px 10px;
    border-radius: 12px;
}

.nodes-flow {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 0;
}

.node-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    background: #F8FAFC;
    border: 1.5px solid #E2E8F0;
    border-radius: 16px;
    padding: 16px 14px;
    min-width: 140px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.03);
}

.active-pulse {
    border-color: #2563EB;
    background: #EFF6FF;
    box-shadow: 0 0 20px rgba(37, 99, 235, 0.18);
}

.node-icon {
    font-size: 26px;
    width: 52px;
    height: 52px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.bg-blue-subtle { background: #EFF6FF; border: 1px solid #DBEAFE; }
.bg-indigo-subtle { background: #EEF2FF; border: 1px solid #C7D2FE; }
.bg-cyan-subtle { background: #ECFEFF; border: 1px solid #CFFAFE; }
.bg-emerald-subtle { background: #ECFDF5; border: 1px solid #A7F3D0; }

.node-label {
    font-size: 13px;
    font-weight: 700;
    color: #102A43;
}

.node-badge {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    font-weight: 700;
    padding: 2px 8px;
    border-radius: 6px;
    background: #E2E8F0;
    color: #475569;
}

.badge-green { background: #ECFDF5; color: #059669; }
.badge-blue { background: #DBEAFE; color: #1E40AF; }

.node-wire {
    flex: 1;
    height: 3px;
    background: #CBD5E1;
    position: relative;
    margin: 0 6px;
}

.wire-pulse {
    position: absolute;
    width: 14px;
    height: 3px;
    background: #2563EB;
    border-radius: 2px;
    box-shadow: 0 0 8px #2563EB;
}

/* BENTO COMPARISON (SLIDE 2) */
.bento-comparison {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    margin-bottom: 22px;
}

.bento-col {
    background: #FFFFFF;
    border-radius: 18px;
    padding: 24px 22px;
    box-shadow: 0 4px 16px rgba(16, 42, 67, 0.05);
}

.bento-legacy {
    border: 1.5px solid #FECACA;
    background: #FFFBFB;
}

.bento-modern {
    border: 2px solid #2563EB;
    background: #FFFFFF;
    box-shadow: 0 8px 24px rgba(37, 99, 235, 0.1);
}

.bento-pill {
    font-size: 10.5px;
    font-weight: 800;
    letter-spacing: 0.08em;
    padding: 4px 10px;
    border-radius: 20px;
    display: inline-block;
    margin-bottom: 12px;
}

.pill-danger { background: #FEE2E2; color: #B91C1C; }
.pill-success { background: #EFF6FF; color: #1D4ED8; }

.bento-title {
    font-size: 20px;
    font-weight: 800;
    color: #102A43;
    margin-bottom: 14px;
}

.bento-points {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.bp-item {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    font-size: 14px;
    line-height: 1.45;
    color: #334155;
}

.bp-icon {
    font-size: 16px;
    shrink: 0;
    margin-top: 1px;
}

.pro-strip {
    display: flex;
    align-items: center;
    gap: 14px;
    background: #F1F5F9;
    border: 1px solid #CBD5E1;
    border-radius: 14px;
    padding: 16px 20px;
    font-size: 15px;
    color: #1E293B;
}

.ps-icon {
    font-size: 22px;
}

/* TOOLS QUAD GRID (SLIDE 3) */
.tools-quad-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 18px;
    margin-bottom: 22px;
}

.quad-card {
    background: #FFFFFF;
    border: 1.5px solid #E2E8F0;
    border-radius: 16px;
    padding: 22px 20px;
    box-shadow: 0 4px 14px rgba(16, 42, 67, 0.04);
}

.qc-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
}

.qc-icon {
    width: 44px;
    height: 44px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
}

.bg-blue { background: #EFF6FF; border: 1px solid #BFDBFE; }
.bg-purple { background: #FAF5FF; border: 1px solid #E9D5FF; }
.bg-emerald { background: #ECFDF5; border: 1px solid #A7F3D0; }
.bg-amber { background: #FFFBEB; border: 1px solid #FDE68A; }

.qc-status {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.08em;
    padding: 3px 8px;
    border-radius: 6px;
    background: #F1F5F9;
    color: #475569;
}

.status-ai { background: #F3E8FF; color: #7E22CE; }
.status-db { background: #ECFDF5; color: #047857; }
.status-dispatch { background: #FEF3C7; color: #B45309; }

.qc-name {
    font-size: 17px;
    font-weight: 700;
    color: #102A43;
    margin-bottom: 6px;
}

.qc-desc {
    font-size: 13.5px;
    line-height: 1.45;
    color: #475569;
    margin-bottom: 12px;
}

.qc-badge {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    font-weight: 700;
    color: #2563EB;
}

.execution-badge {
    background: #EFF6FF;
    border: 1px dashed #93C5FD;
    border-radius: 12px;
    padding: 14px 20px;
    font-size: 15px;
    color: #1E3A8A;
    text-align: center;
}

/* TIMELINE (SLIDE 4) */
.timeline-box {
    display: flex;
    flex-direction: column;
    gap: 12px;
    background: #FFFFFF;
    border: 1px solid #E2E8F0;
    border-radius: 18px;
    padding: 22px 24px;
    box-shadow: 0 4px 16px rgba(16, 42, 67, 0.04);
    margin-bottom: 22px;
}

.tl-item {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    padding-bottom: 10px;
    border-bottom: 1px solid #F1F5F9;
}

.tl-item:last-child {
    border-bottom: none;
    padding-bottom: 0;
}

.tl-time {
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    font-weight: 700;
    color: #64748B;
    min-width: 90px;
    padding-top: 2px;
}

.tl-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #94A3B8;
    margin-top: 6px;
}

.dot-active {
    background: #10B981;
    box-shadow: 0 0 8px #10B981;
}

.tl-info {
    flex: 1;
}

.tl-info strong {
    font-size: 15px;
    color: #102A43;
}

.tl-info p {
    font-size: 13px;
    color: #64748B;
    margin-top: 2px;
}

.whatsapp-card {
    margin-top: 8px;
    background: #ECFDF5;
    border: 1px solid #A7F3D0;
    border-radius: 12px;
    padding: 12px 16px;
    font-size: 13px;
    color: #065F46;
}

.wa-header {
    font-size: 11px;
    font-weight: 700;
    color: #047857;
    margin-bottom: 4px;
}

.wa-btn {
    display: inline-block;
    margin-top: 6px;
    background: #059669;
    color: #FFFFFF;
    font-weight: 700;
    font-size: 12px;
    padding: 4px 10px;
    border-radius: 6px;
}

.harvard-stat {
    display: flex;
    align-items: center;
    gap: 18px;
    background: #F0FDF4;
    border: 1.5px solid #86EFAC;
    border-radius: 14px;
    padding: 16px 20px;
}

.hs-num {
    font-family: 'JetBrains Mono', monospace;
    font-size: 34px;
    font-weight: 900;
    color: #059669;
}

.hs-txt {
    font-size: 14.5px;
    line-height: 1.45;
    color: #14532D;
}

/* MATRIX (SLIDE 5) */
.comparison-matrix {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    margin-bottom: 22px;
}

.matrix-card {
    background: #FFFFFF;
    border-radius: 18px;
    padding: 22px 20px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
}

.card-before {
    border: 1.5px solid #FECACA;
    background: #FFFDFD;
}

.card-after {
    border: 2px solid #10B981;
    background: #FFFFFF;
    box-shadow: 0 8px 24px rgba(16, 185, 129, 0.1);
}

.matrix-header-red {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.08em;
    color: #B91C1C;
    margin-bottom: 14px;
}

.matrix-header-green {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.08em;
    color: #047857;
    margin-bottom: 14px;
}

.matrix-rows {
    display: flex;
    flex-direction: column;
    gap: 14px;
}

.mr-item {
    display: flex;
    flex-direction: column;
}

.mr-val {
    font-family: 'JetBrains Mono', monospace;
    font-size: 22px;
    font-weight: 800;
}

.val-red { color: #DC2626; }
.val-green { color: #059669; }

.mr-desc {
    font-size: 12.5px;
    color: #64748B;
    margin-top: 2px;
}

.quote-strip {
    background: #F1F5F9;
    border-left: 4px solid #2563EB;
    border-radius: 0 12px 12px 0;
    padding: 16px 20px;
    font-size: 15px;
    color: #334155;
}

/* SYSTEMS STACK (SLIDE 6) */
.systems-stack {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.system-item {
    background: #FFFFFF;
    border: 1.5px solid #E2E8F0;
    border-radius: 16px;
    padding: 20px 22px;
    box-shadow: 0 4px 14px rgba(16, 42, 67, 0.04);
}

.si-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
}

.si-niche {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.08em;
    color: #2563EB;
}

.si-metric {
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    font-weight: 800;
    color: #059669;
    background: #ECFDF5;
    padding: 3px 10px;
    border-radius: 20px;
}

.si-title {
    font-size: 17.5px;
    font-weight: 700;
    color: #102A43;
    margin-bottom: 6px;
}

.si-body {
    font-size: 13.5px;
    line-height: 1.45;
    color: #475569;
    margin-bottom: 10px;
}

.si-tags {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    color: #2563EB;
    background: #EFF6FF;
    border: 1px solid #DBEAFE;
    padding: 4px 10px;
    border-radius: 6px;
    display: inline-block;
}

/* FOOTER (LIGHT MODE) */
.bottom-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1px solid #E2E8F0;
    padding-top: 18px;
    font-size: 13.5px;
    font-weight: 600;
    color: #64748B;
}

.swipe-tag {
    display: flex;
    align-items: center;
    gap: 8px;
    color: #2563EB;
    font-weight: 700;
}

/* PROMO SLIDE (SLIDE 7 - PREMIUM OBSIDIAN & COBALT DUAL TONE) */
.slide.promo-mode {
    width: 1080px;
    height: 1350px;
    padding: 56px 68px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background: radial-gradient(circle at 50% 15%, #132A4A 0%, #081220 70%);
    color: #FFFFFF;
    position: relative;
}

.nav-dark {
    border-bottom: 1px solid rgba(226, 232, 240, 0.12);
}

.logo-dark {
    box-shadow: 0 0 20px rgba(56, 189, 248, 0.4);
}

.text-white { color: #FFFFFF; }
.text-cyan { color: #38BDF8; }
.text-slate { color: #94A3B8; }

.indicator-dark {
    background: rgba(239, 68, 68, 0.2);
    border: 1px solid #EF4444;
    color: #FCA5A5;
}

.promo-center-header {
    text-align: center;
    margin-bottom: 18px;
}

.hero-emblem-wrap {
    display: flex;
    justify-content: center;
    margin-bottom: 12px;
}

.hero-emblem {
    width: 76px;
    height: 76px;
    border-radius: 50%;
    border: 3px solid #38BDF8;
    background: #FFFFFF;
    object-fit: cover;
    box-shadow: 0 0 30px rgba(56, 189, 248, 0.5);
}

.urgency-pill {
    display: inline-block;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.1em;
    background: #EF4444;
    color: #FFFFFF;
    padding: 5px 16px;
    border-radius: 20px;
    margin-bottom: 10px;
    box-shadow: 0 4px 14px rgba(239, 68, 68, 0.4);
}

.promo-main-heading {
    font-family: 'IBM Plex Sans', sans-serif;
    font-size: 40px;
    font-weight: 800;
    line-height: 1.2;
    color: #FFFFFF;
    margin-bottom: 10px;
}

.gradient-gold {
    background: linear-gradient(135deg, #FDE047 0%, #F59E0B 50%, #EF4444 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.promo-subtext {
    font-size: 15px;
    line-height: 1.45;
    color: #CBD5E1;
    max-width: 820px;
    margin: 0 auto;
}

.exclusive-deal-box {
    background: linear-gradient(135deg, rgba(37, 99, 235, 0.25) 0%, rgba(30, 58, 138, 0.4) 100%);
    border: 2px solid #3B82F6;
    border-radius: 20px;
    padding: 22px 28px;
    margin-bottom: 18px;
    box-shadow: 0 8px 32px rgba(37, 99, 235, 0.25);
}

.edb-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
}

.edb-badge {
    background: #2563EB;
    color: #FFFFFF;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.1em;
    padding: 3px 12px;
    border-radius: 12px;
}

.edb-slots {
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    font-weight: 800;
    color: #FDE047;
}

.edb-main {
    display: flex;
    align-items: center;
    gap: 24px;
}

.edb-discount {
    font-family: 'IBM Plex Sans', sans-serif;
    font-size: 54px;
    font-weight: 900;
    color: #FACC15;
    letter-spacing: -0.02em;
}

.edb-title {
    font-size: 18px;
    font-weight: 800;
    color: #FFFFFF;
}

.edb-subtitle {
    font-size: 13px;
    color: #93C5FD;
    margin-top: 2px;
}

.features-matrix {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin-bottom: 18px;
}

.fm-item {
    font-size: 13px;
    font-weight: 600;
    color: #E2E8F0;
    background: rgba(15, 23, 42, 0.7);
    border: 1px solid #1E3A5F;
    border-radius: 10px;
    padding: 9px 12px;
}

.contact-strip {
    background: rgba(10, 25, 47, 0.95);
    border: 1px solid #334155;
    border-radius: 16px;
    padding: 16px 20px;
}

.cs-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    border-bottom: 1px solid rgba(226, 232, 240, 0.1);
    padding-bottom: 10px;
    margin-bottom: 10px;
}

.cs-col {
    display: flex;
    flex-direction: column;
}

.cs-lbl {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #94A3B8;
    margin-bottom: 2px;
}

.cs-val {
    font-family: 'JetBrains Mono', monospace;
    font-size: 13.5px;
    font-weight: 700;
    color: #38BDF8;
}

.cs-cta {
    font-size: 14.5px;
    font-weight: 800;
    color: #FDE047;
    text-align: center;
}

.footer-dark {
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

print("\nAll 7 Modern Unique n8n Carousel slides rendered successfully!")
