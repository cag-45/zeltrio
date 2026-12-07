import os
import base64
import subprocess
from PIL import Image

output_dir = os.path.abspath('output/instagram-carousel')
os.makedirs(output_dir, exist_ok=True)

logo_path = os.path.abspath('public/images/zeltrio-logo.jpg')
logo_base64 = ""
if os.path.exists(logo_path):
    with open(logo_path, 'rb') as f:
        logo_base64 = f"data:image/jpeg;base64,{base64.b64encode(f.read()).decode('utf-8')}"

slides = [
    # SLIDE 1: The Hook / Cover
    {
        "filename": "slide-1-hook.png",
        "title": "THE 2026 ROADMAP",
        "html": f"""
        <div class="slide">
            <div class="top-nav">
                <div class="brand">
                    <img src="{logo_base64}" class="logo" />
                    <div>
                        <div class="brand-name">ZELTRIO</div>
                        <div class="brand-sub">ENGINEERING INSIGHTS</div>
                    </div>
                </div>
                <div class="slide-indicator">01 / 07</div>
            </div>

            <div class="content-center">
                <div class="badge-accent">
                    <span class="dot-live"></span> REAL-WORLD BLUEPRINT
                </div>
                
                <h1 class="hero-heading">
                    How To Actually Learn <br/>
                    <span class="gradient-text">Web Development</span> <br/>
                    In 2026.
                </h1>
                
                <p class="hero-sub">
                    Skip the 50-hour tutorial playlists. Here is the exact, battle-tested 4-stage engineering path to go from zero to building production-grade web applications.
                </p>

                <div class="highlight-box">
                    <div class="highlight-item">
                        <span class="hl-num">01</span>
                        <span class="hl-txt">Core Foundation</span>
                    </div>
                    <div class="hl-divider">→</div>
                    <div class="highlight-item">
                        <span class="hl-num">02</span>
                        <span class="hl-txt">Modern Frameworks</span>
                    </div>
                    <div class="hl-divider">→</div>
                    <div class="highlight-item">
                        <span class="hl-num">03</span>
                        <span class="hl-txt">Production Systems</span>
                    </div>
                </div>
            </div>

            <div class="bottom-footer">
                <div class="save-tip">🔖 SAVE THIS POST FOR LATER</div>
                <div class="swipe-prompt">SWIPE FOR STEP 1 <span>→</span></div>
            </div>
        </div>
        """
    },

    # SLIDE 2: The Fatal Trap (Tutorial Hell)
    {
        "filename": "slide-2-tutorial-hell.png",
        "title": "THE FATAL TRAP",
        "html": f"""
        <div class="slide">
            <div class="top-nav">
                <div class="brand">
                    <img src="{logo_base64}" class="logo" />
                    <div>
                        <div class="brand-name">ZELTRIO</div>
                        <div class="brand-sub">STEP 01: AVOID THE TRAP</div>
                    </div>
                </div>
                <div class="slide-indicator">02 / 07</div>
            </div>

            <div class="content-body">
                <div class="badge-danger">THE #1 MISTAKE</div>
                <h2 class="slide-title">Why 90% of Beginners Quit: <br/><span class="text-danger">Tutorial Hell</span></h2>
                <p class="slide-desc">Watching someone else code gives a false illusion of competence. If you can't build a page without following a video step-by-step, you haven't learned it yet.</p>

                <div class="comparison-grid">
                    <div class="compare-card bad">
                        <div class="card-tag tag-red">❌ THE PASSIVE PATH</div>
                        <h3>Tutorial Watching</h3>
                        <ul>
                            <li>Bingeing 60 hours of YouTube courses</li>
                            <li>Copy-pasting instructors' code</li>
                            <li>Panic when starting from a blank file</li>
                            <li>Building another generic Todo app</li>
                        </ul>
                    </div>

                    <div class="compare-card good">
                        <div class="card-tag tag-green">✓ THE ENGINEERING PATH</div>
                        <h3>Active Project Building</h3>
                        <ul>
                            <li>Learn 20% theory, spend 80% building</li>
                            <li>Debug real console errors yourself</li>
                            <li>Read official documentation & MDN</li>
                            <li>Build practical tools for real businesses</li>
                        </ul>
                    </div>
                </div>

                <div class="callout-box">
                    <span class="callout-icon">💡</span>
                    <div class="callout-text">
                        <strong>The 72-Hour Rule:</strong> Never spend more than 3 days watching tutorials without opening your editor and writing your own custom project from scratch.
                    </div>
                </div>
            </div>

            <div class="bottom-footer">
                <div class="save-tip">@zeltrio_agency</div>
                <div class="swipe-prompt">NEXT: THE MODERN TRIO <span>→</span></div>
            </div>
        </div>
        """
    },

    # SLIDE 3: Stage 1 - The Core Web Trio
    {
        "filename": "slide-3-core-trio.png",
        "title": "STAGE 1: THE CORE TRIO",
        "html": f"""
        <div class="slide">
            <div class="top-nav">
                <div class="brand">
                    <img src="{logo_base64}" class="logo" />
                    <div>
                        <div class="brand-name">ZELTRIO</div>
                        <div class="brand-sub">STAGE 1: FOUNDATION</div>
                    </div>
                </div>
                <div class="slide-indicator">03 / 07</div>
            </div>

            <div class="content-body">
                <div class="badge-cobalt">STAGE 01 (WEEKS 1 - 4)</div>
                <h2 class="slide-title">Master The Fundamentals <br/>Before Any Framework</h2>
                <p class="slide-desc">Do not touch React, Angular, or Next.js until you can write clean semantic HTML, responsive CSS layouts, and asynchronous JavaScript.</p>

                <div class="stack-list">
                    <div class="stack-item">
                        <div class="stack-icon html-bg">HTML5</div>
                        <div class="stack-content">
                            <h4>Semantic Architecture</h4>
                            <p>Master landmarks (&lt;main&gt;, &lt;article&gt;, &lt;section&gt;), accessible forms, and SEO metadata. Clean HTML powers 70% of search ranking.</p>
                        </div>
                    </div>

                    <div class="stack-item">
                        <div class="stack-icon css-bg">CSS3</div>
                        <div class="stack-content">
                            <h4>Modern Layouts & Tailwind CSS</h4>
                            <p>Flexbox, CSS Grid, mobile-first media queries, and utility-first Tailwind CSS. Stop using outdated layout hacks.</p>
                        </div>
                    </div>

                    <div class="stack-item">
                        <div class="stack-icon js-bg">JS</div>
                        <div class="stack-content">
                            <h4>Modern Vanilla JavaScript (ES6+)</h4>
                            <p>DOM manipulation, fetch API, Async/Await, Array methods (map, filter, reduce), and Event Delegation. Understand the Event Loop.</p>
                        </div>
                    </div>
                </div>

                <div class="metric-row">
                    <div class="metric-badge">
                        <span class="mb-val">Target</span>
                        <span class="mb-sub">Build 3 responsive landing pages from Figma designs</span>
                    </div>
                </div>
            </div>

            <div class="bottom-footer">
                <div class="save-tip">@zeltrio_agency</div>
                <div class="swipe-prompt">NEXT: THE ENTERPRISE STACK <span>→</span></div>
            </div>
        </div>
        """
    },

    # SLIDE 4: Stage 2 - The Enterprise Modern Stack
    {
        "filename": "slide-4-enterprise-stack.png",
        "title": "STAGE 2: ENTERPRISE STACK",
        "html": f"""
        <div class="slide">
            <div class="top-nav">
                <div class="brand">
                    <img src="{logo_base64}" class="logo" />
                    <div>
                        <div class="brand-name">ZELTRIO</div>
                        <div class="brand-sub">STAGE 2: PRODUCTION STACK</div>
                    </div>
                </div>
                <div class="slide-indicator">04 / 07</div>
            </div>

            <div class="content-body">
                <div class="badge-cobalt">STAGE 02 (WEEKS 5 - 10)</div>
                <h2 class="slide-title">Level Up To The <br/><span class="gradient-text">Modern Tech Stack</span></h2>
                <p class="slide-desc">This is the stack top tech companies and modern digital agencies build with every day. It delivers lightning speed and scalability.</p>

                <div class="tech-grid">
                    <div class="tech-card">
                        <div class="tc-top">
                            <span class="tc-pill pill-blue">CORE</span>
                            <span class="tc-name">Next.js 15 & React 19</span>
                        </div>
                        <p class="tc-body">Server Components, dynamic routing, and fast edge rendering for sub-second page loads.</p>
                    </div>

                    <div class="tech-card">
                        <div class="tc-top">
                            <span class="tc-pill pill-cyan">SAFETY</span>
                            <span class="tc-name">TypeScript</span>
                        </div>
                        <p class="tc-body">Catches 80% of runtime bugs before deployment. Industry standard across all commercial codebases.</p>
                    </div>

                    <div class="tech-card">
                        <div class="tc-top">
                            <span class="tc-pill pill-emerald">DATA</span>
                            <span class="tc-name">Postgres & ORMs</span>
                        </div>
                        <p class="tc-body">Relational database design with Prisma or Drizzle ORM. Learn CRUD operations and data schemas.</p>
                    </div>

                    <div class="tech-card">
                        <div class="tc-top">
                            <span class="tc-pill pill-purple">DEPLOY</span>
                            <span class="tc-name">Vercel & Git CI/CD</span>
                        </div>
                        <p class="tc-body">Automated continuous deployment, preview environments, custom domains, and Edge DNS.</p>
                    </div>
                </div>

                <div class="pro-tip-box">
                    <strong>⚡ Senior Tip:</strong> Learn Git early. Commit daily, write clean commit messages, and use pull requests. Employers look at your GitHub commit graph, not your course certificates.
                </div>
            </div>

            <div class="bottom-footer">
                <div class="save-tip">@zeltrio_agency</div>
                <div class="swipe-prompt">NEXT: WHAT SEPARATES PROS <span>→</span></div>
            </div>
        </div>
        """
    },

    # SLIDE 5: Stage 3 - What Separates Real Pros from Beginners
    {
        "filename": "slide-5-pro-engineering.png",
        "title": "STAGE 3: THE PRO EDGE",
        "html": f"""
        <div class="slide">
            <div class="top-nav">
                <div class="brand">
                    <img src="{logo_base64}" class="logo" />
                    <div>
                        <div class="brand-name">ZELTRIO</div>
                        <div class="brand-sub">STAGE 3: THE ENGINEERING EDGE</div>
                    </div>
                </div>
                <div class="slide-indicator">05 / 07</div>
            </div>

            <div class="content-body">
                <div class="badge-emerald">THE SECRET DIFFERENTIATOR</div>
                <h2 class="slide-title">What Makes A Website <br/>Actually Commercial?</h2>
                <p class="slide-desc">Anyone can build a basic webpage. Companies pay top-dollar for developers who understand performance, search architecture, and business automation.</p>

                <div class="pro-pillars">
                    <div class="pillar-card">
                        <div class="pillar-num">01</div>
                        <div class="pillar-details">
                            <h4>Core Web Vitals & Speed</h4>
                            <p>LCP under 1.2s, 95+ Google Lighthouse scores. Sub-second load speeds directly impact customer conversion rates.</p>
                        </div>
                    </div>

                    <div class="pillar-card">
                        <div class="pillar-num">02</div>
                        <div class="pillar-details">
                            <h4>Technical & Local SEO Architecture</h4>
                            <p>JSON-LD structured schema markup (LocalBusiness, Service), clean robots.txt, XML sitemaps, and OpenGraph social tags.</p>
                        </div>
                    </div>

                    <div class="pillar-card">
                        <div class="pillar-num">03</div>
                        <div class="pillar-details">
                            <h4>Business Process Automation</h4>
                            <p>Instant WhatsApp & SMS lead dispatches, CRM sync (HubSpot, Zoho), and automated calendar booking pipelines.</p>
                        </div>
                    </div>
                </div>

                <div class="stat-highlight">
                    <div class="sh-val">100%</div>
                    <div class="sh-txt">Full Code Ownership & Clean Architecture is what serious clients demand.</div>
                </div>
            </div>

            <div class="bottom-footer">
                <div class="save-tip">@zeltrio_agency</div>
                <div class="swipe-prompt">NEXT: 3 PORTFOLIO PROJECTS <span>→</span></div>
            </div>
        </div>
        """
    },

    # SLIDE 6: 3 High-Value Portfolio Projects To Build
    {
        "filename": "slide-6-portfolio-projects.png",
        "title": "3 WINNING PROJECTS",
        "html": f"""
        <div class="slide">
            <div class="top-nav">
                <div class="brand">
                    <img src="{logo_base64}" class="logo" />
                    <div>
                        <div class="brand-name">ZELTRIO</div>
                        <div class="brand-sub">PORTFOLIO BLUEPRINT</div>
                    </div>
                </div>
                <div class="slide-indicator">06 / 07</div>
            </div>

            <div class="content-body">
                <div class="badge-cobalt">PROVEN PORTFOLIO</div>
                <h2 class="slide-title">Stop Building Todo Lists. <br/>Build These 3 Projects Instead:</h2>
                <p class="slide-desc">If you want freelance clients or high-paying tech jobs, your portfolio must solve real business problems with measurable value.</p>

                <div class="project-cards">
                    <div class="proj-card">
                        <div class="proj-badge">HEALTHCARE & CLINICS</div>
                        <h4>3-Tap Healthcare Appointment Intake Portal</h4>
                        <p>Patient booking UI with instant WhatsApp alert integration and Google Calendar sync.</p>
                        <span class="proj-tech">Next.js · WhatsApp Cloud API · Tailwind</span>
                    </div>

                    <div class="proj-card">
                        <div class="proj-badge">B2B & MANUFACTURING</div>
                        <h4>Dynamic Machinery Catalog with RFQ Engine</h4>
                        <p>Searchable multi-axis product catalog with automated PDF quote generator and lead routing.</p>
                        <span class="proj-tech">TypeScript · Search Index · Webhooks</span>
                    </div>

                    <div class="proj-card">
                        <div class="proj-badge">D2C & E-COMMERCE</div>
                        <h4>High-Speed Headless Storefront & Funnel</h4>
                        <p>Sub-second checkout flow with Meta CAPI server-side tracking and 99/100 Lighthouse score.</p>
                        <span class="proj-tech">Next.js 15 · Edge CDN · Stripe/UPI</span>
                    </div>
                </div>
            </div>

            <div class="bottom-footer">
                <div class="save-tip">@zeltrio_agency</div>
                <div class="swipe-prompt">NEXT: EXCLUSIVE OFFER <span>→</span></div>
            </div>
        </div>
        """
    },

    # SLIDE 7: The High-Converting Offer (50% OFF for 8 Leftover Slots)
    {
        "filename": "slide-7-promo-offer.png",
        "title": "EXCLUSIVE OFFER - 50% OFF",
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
                    <div class="urgency-badge">
                        🔥 SPECIAL ANNOUNCEMENT
                    </div>
                    
                    <h2 class="promo-headline">
                        Want An Enterprise Website <br/>
                        <span class="gradient-promo">Built For Your Business?</span>
                    </h2>
                    
                    <p class="promo-sub">
                        Skip the 6-month learning curve. We engineer custom, high-speed Next.js web applications, technical SEO architecture, and lead automation for your brand.
                    </p>
                </div>

                <div class="deal-card">
                    <div class="deal-tag">EXCLUSIVE LAUNCH BATCH</div>
                    <div class="deal-content">
                        <div class="deal-discount">50% OFF</div>
                        <div class="deal-details">
                            <div class="slots-alert">⚡ ONLY 8 SLOTS REMAINING</div>
                            <div class="slots-sub">First-Come, First-Served Basis</div>
                        </div>
                    </div>
                </div>

                <div class="features-grid">
                    <div class="feat-item">✓ Bespoke Next.js 15 Web Architecture</div>
                    <div class="feat-item">✓ Technical & Local SEO Ranking Setup</div>
                    <div class="feat-item">✓ Core Web Vitals (LCP &lt; 1.2s, 95+ Score)</div>
                    <div class="feat-item">✓ Instant WhatsApp & CRM Lead Alerts</div>
                    <div class="feat-item">✓ 100% Client Code & Repository Handover</div>
                    <div class="feat-item">✓ Zero Clunky Drag-and-Drop Templates</div>
                </div>

                <div class="brand-contact-card">
                    <div class="bcc-row">
                        <div class="bcc-item">
                            <span class="bcc-label">🌐 OFFICIAL WEBSITE</span>
                            <span class="bcc-val">www.zeltriodigital.online</span>
                        </div>
                        <div class="bcc-item">
                            <span class="bcc-label">✉️ INQUIRIES</span>
                            <span class="bcc-val">contact@zeltriodigital.online</span>
                        </div>
                    </div>
                    <div class="cta-banner">
                        <span>👉 DM us "GROW" or click the Link in Bio to claim 1 of the 8 slots!</span>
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
    padding: 64px 72px;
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
    padding-bottom: 24px;
}

.brand {
    display: flex;
    align-items: center;
    gap: 16px;
}

.logo {
    width: 56px;
    height: 56px;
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

.badge-danger {
    background: rgba(239, 68, 68, 0.2);
    color: #F87171;
    border: 1px solid rgba(248, 113, 113, 0.4);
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
    font-size: 64px;
    font-weight: 800;
    line-height: 1.15;
    letter-spacing: -0.02em;
    color: #FFFFFF;
    margin-bottom: 24px;
}

.gradient-text {
    background: linear-gradient(135deg, #60A5FA 0%, #38BDF8 50%, #93C5FD 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.hero-sub {
    font-size: 22px;
    line-height: 1.5;
    color: #94A3B8;
    max-width: 860px;
    margin-bottom: 48px;
}

.slide-title {
    font-family: 'IBM Plex Sans', sans-serif;
    font-size: 46px;
    font-weight: 800;
    line-height: 1.2;
    letter-spacing: -0.01em;
    color: #FFFFFF;
    margin-bottom: 16px;
}

.text-danger {
    color: #EF4444;
}

.slide-desc {
    font-size: 19px;
    line-height: 1.5;
    color: #94A3B8;
    margin-bottom: 32px;
}

/* CONTENT BLOCKS */
.highlight-box {
    display: flex;
    align-items: center;
    background: rgba(15, 23, 42, 0.8);
    border: 1px solid #1E3A5F;
    border-radius: 20px;
    padding: 30px 40px;
    gap: 24px;
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.4);
}

.highlight-item {
    display: flex;
    flex-direction: column;
    flex: 1;
}

.hl-num {
    font-family: 'JetBrains Mono', monospace;
    font-size: 28px;
    font-weight: 800;
    color: #38BDF8;
}

.hl-txt {
    font-size: 17px;
    font-weight: 600;
    color: #E2E8F0;
    margin-top: 4px;
}

.hl-divider {
    font-size: 28px;
    color: #475569;
}

/* COMPARISON CARDS */
.comparison-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
    margin-bottom: 28px;
}

.compare-card {
    border-radius: 18px;
    padding: 28px 24px;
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
    font-size: 22px;
    font-weight: 700;
    color: #FFFFFF;
    margin-bottom: 16px;
}

.compare-card ul {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.compare-card li {
    font-size: 15px;
    line-height: 1.4;
    color: #CBD5E1;
}

.callout-box {
    display: flex;
    align-items: center;
    gap: 18px;
    background: rgba(37, 99, 235, 0.12);
    border: 1px solid #2563EB;
    border-radius: 16px;
    padding: 20px 24px;
}

.callout-icon {
    font-size: 32px;
}

.callout-text {
    font-size: 16px;
    line-height: 1.45;
    color: #E2E8F0;
}

/* STACK LIST (SLIDE 3) */
.stack-list {
    display: flex;
    flex-direction: column;
    gap: 18px;
    margin-bottom: 24px;
}

.stack-item {
    display: flex;
    align-items: flex-start;
    gap: 20px;
    background: rgba(15, 23, 42, 0.7);
    border: 1px solid #1E3A5F;
    border-radius: 16px;
    padding: 20px 24px;
}

.stack-icon {
    font-family: 'JetBrains Mono', monospace;
    font-size: 15px;
    font-weight: 800;
    padding: 10px 16px;
    border-radius: 10px;
    min-width: 80px;
    text-align: center;
}

.html-bg { background: #EA580C; color: #FFFFFF; }
.css-bg { background: #0284C7; color: #FFFFFF; }
.js-bg { background: #EAB308; color: #000000; }

.stack-content h4 {
    font-size: 19px;
    font-weight: 700;
    color: #FFFFFF;
    margin-bottom: 6px;
}

.stack-content p {
    font-size: 14px;
    line-height: 1.45;
    color: #94A3B8;
}

.metric-row {
    background: rgba(37, 99, 235, 0.1);
    border: 1px dashed rgba(96, 165, 250, 0.4);
    border-radius: 14px;
    padding: 16px 24px;
}

.mb-val {
    font-family: 'JetBrains Mono', monospace;
    font-weight: 800;
    color: #60A5FA;
    font-size: 15px;
    text-transform: uppercase;
    display: block;
}

.mb-sub {
    font-size: 15px;
    color: #E2E8F0;
    font-weight: 500;
}

/* TECH GRID (SLIDE 4) */
.tech-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 18px;
    margin-bottom: 24px;
}

.tech-card {
    background: rgba(15, 23, 42, 0.8);
    border: 1px solid #1E3A5F;
    border-radius: 16px;
    padding: 22px 20px;
}

.tc-top {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 10px;
}

.tc-pill {
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.08em;
    padding: 3px 8px;
    border-radius: 6px;
}

.pill-blue { background: rgba(37, 99, 235, 0.3); color: #93C5FD; }
.pill-cyan { background: rgba(6, 182, 212, 0.3); color: #67E8F9; }
.pill-emerald { background: rgba(16, 185, 129, 0.3); color: #6EE7B7; }
.pill-purple { background: rgba(147, 51, 234, 0.3); color: #D8B4FE; }

.tc-name {
    font-size: 16px;
    font-weight: 700;
    color: #FFFFFF;
}

.tc-body {
    font-size: 13.5px;
    line-height: 1.45;
    color: #94A3B8;
}

.pro-tip-box {
    background: rgba(245, 158, 11, 0.1);
    border: 1px solid rgba(245, 158, 11, 0.35);
    border-radius: 14px;
    padding: 16px 20px;
    font-size: 14.5px;
    line-height: 1.45;
    color: #FDE68A;
}

/* PILLARS (SLIDE 5) */
.pro-pillars {
    display: flex;
    flex-direction: column;
    gap: 16px;
    margin-bottom: 24px;
}

.pillar-card {
    display: flex;
    align-items: flex-start;
    gap: 20px;
    background: rgba(15, 23, 42, 0.8);
    border: 1px solid #1E3A5F;
    border-radius: 16px;
    padding: 20px 24px;
}

.pillar-num {
    font-family: 'JetBrains Mono', monospace;
    font-size: 24px;
    font-weight: 800;
    color: #38BDF8;
    background: rgba(56, 189, 248, 0.12);
    padding: 6px 14px;
    border-radius: 10px;
}

.pillar-details h4 {
    font-size: 18px;
    font-weight: 700;
    color: #FFFFFF;
    margin-bottom: 4px;
}

.pillar-details p {
    font-size: 14px;
    line-height: 1.45;
    color: #94A3B8;
}

.stat-highlight {
    display: flex;
    align-items: center;
    gap: 20px;
    background: rgba(16, 185, 129, 0.1);
    border: 1px solid #10B981;
    border-radius: 14px;
    padding: 16px 24px;
}

.sh-val {
    font-family: 'JetBrains Mono', monospace;
    font-size: 32px;
    font-weight: 900;
    color: #34D399;
}

.sh-txt {
    font-size: 15px;
    font-weight: 600;
    color: #E2E8F0;
}

/* PROJECT CARDS (SLIDE 6) */
.project-cards {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.proj-card {
    background: rgba(15, 23, 42, 0.8);
    border: 1px solid #1E3A5F;
    border-radius: 16px;
    padding: 22px 24px;
}

.proj-badge {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    font-weight: 700;
    color: #60A5FA;
    letter-spacing: 0.08em;
    margin-bottom: 8px;
}

.proj-card h4 {
    font-size: 18px;
    font-weight: 700;
    color: #FFFFFF;
    margin-bottom: 6px;
}

.proj-card p {
    font-size: 14px;
    line-height: 1.4;
    color: #94A3B8;
    margin-bottom: 12px;
}

.proj-tech {
    display: inline-block;
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    color: #38BDF8;
    background: rgba(56, 189, 248, 0.1);
    border: 1px solid rgba(56, 189, 248, 0.25);
    padding: 4px 10px;
    border-radius: 6px;
}

/* PROMOTIONAL SLIDE (SLIDE 7) */
.promo-header {
    text-align: center;
    margin-bottom: 24px;
}

.urgency-badge {
    display: inline-block;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.1em;
    background: #EF4444;
    color: #FFFFFF;
    padding: 6px 18px;
    border-radius: 30px;
    margin-bottom: 14px;
    box-shadow: 0 4px 14px rgba(239, 68, 68, 0.4);
}

.promo-headline {
    font-family: 'IBM Plex Sans', sans-serif;
    font-size: 44px;
    font-weight: 800;
    line-height: 1.2;
    color: #FFFFFF;
    margin-bottom: 12px;
}

.gradient-promo {
    background: linear-gradient(135deg, #FDE047 0%, #F59E0B 50%, #EF4444 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.promo-sub {
    font-size: 16px;
    line-height: 1.45;
    color: #CBD5E1;
    max-width: 820px;
    margin: 0 auto;
}

.deal-card {
    background: linear-gradient(135deg, rgba(37, 99, 235, 0.25) 0%, rgba(30, 58, 138, 0.4) 100%);
    border: 2px solid #3B82F6;
    border-radius: 20px;
    padding: 24px 32px;
    margin-bottom: 24px;
    box-shadow: 0 8px 32px rgba(37, 99, 235, 0.25);
    position: relative;
}

.deal-tag {
    position: absolute;
    top: -12px;
    left: 32px;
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
    font-size: 56px;
    font-weight: 900;
    color: #FACC15;
    letter-spacing: -0.02em;
}

.slots-alert {
    font-size: 20px;
    font-weight: 800;
    color: #FFFFFF;
}

.slots-sub {
    font-size: 14px;
    color: #93C5FD;
    font-weight: 500;
}

.features-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    margin-bottom: 24px;
}

.feat-item {
    font-size: 13.5px;
    font-weight: 600;
    color: #E2E8F0;
    background: rgba(15, 23, 42, 0.7);
    border: 1px solid #1E3A5F;
    border-radius: 10px;
    padding: 10px 14px;
}

.brand-contact-card {
    background: rgba(10, 25, 47, 0.9);
    border: 1px solid #334155;
    border-radius: 18px;
    padding: 20px 24px;
}

.bcc-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    border-bottom: 1px solid rgba(226, 232, 240, 0.1);
    padding-bottom: 14px;
    margin-bottom: 14px;
}

.bcc-item {
    display: flex;
    flex-direction: column;
}

.bcc-label {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #94A3B8;
    margin-bottom: 4px;
}

.bcc-val {
    font-family: 'JetBrains Mono', monospace;
    font-size: 14px;
    font-weight: 700;
    color: #38BDF8;
}

.cta-banner {
    font-size: 16px;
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
    padding-top: 24px;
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

print("\nAll 7 Instagram Carousel slides rendered successfully!")
