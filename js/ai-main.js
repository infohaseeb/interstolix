/**
 * INTERSTOLIX AI CONSULTANCY & ORCHESTRATION PLATFORM
 * Core Frontend Interactions (ai-main.js)
 * Strict Zero-Dependency Vanilla JavaScript
 */

function initAll() {
    console.log('[Interstolix AI Systems] Initializing core frontend interactions...');
    initNavigation();
    initAgentShowcase();
    initProductFilters();
    initContactForm();
    initTopologySwitcher();
    initIndustrySelector();
    initSchemaInspector();
    initSprintEstimator();
    initPartnerEcosystem();
    highlightActivePage();
    console.log('[Interstolix AI Systems] Operational.');
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
} else {
    initAll();
}

/* ---------------- NAVIGATION & MOBILE DRAWER ---------------- */
function initNavigation() {
    const siteHeader = document.querySelector('.site-header');
    const mobileToggle = document.getElementById('mobileNavToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const drawerClose = document.getElementById('drawerClose');
    const drawerBackdrop = document.getElementById('drawerBackdrop');
    const solutionsDropdown = document.getElementById('solutionsDropdown');
    const mobileSolutionsToggle = document.getElementById('mobileSolutionsToggle');

    // 1. Dynamic Scroll State for Floating Glass Header
    let ticking = false;
    function updateHeaderOnScroll() {
        if (!siteHeader) return;
        if (window.scrollY > 20) {
            siteHeader.classList.add('scrolled');
        } else {
            siteHeader.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                updateHeaderOnScroll();
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });

    // Run once on load to set initial state
    updateHeaderOnScroll();

    // 2. Desktop Dropdown with Hover Intent Buffer
    if (solutionsDropdown) {
        let hoverTimer = null;
        const toggleLink = solutionsDropdown.querySelector('.dropdown-toggle');

        solutionsDropdown.addEventListener('mouseenter', () => {
            if (window.innerWidth > 1024) {
                clearTimeout(hoverTimer);
                solutionsDropdown.classList.add('active');
                if (toggleLink) toggleLink.setAttribute('aria-expanded', 'true');
            }
        });

        solutionsDropdown.addEventListener('mouseleave', () => {
            if (window.innerWidth > 1024) {
                hoverTimer = setTimeout(() => {
                    solutionsDropdown.classList.remove('active');
                    if (toggleLink) toggleLink.setAttribute('aria-expanded', 'false');
                }, 140);
            }
        });
    }

    // 3. Mobile Hamburger and Drawer
    if (mobileToggle && mobileDrawer) {
        mobileToggle.addEventListener('click', (e) => {
            e.preventDefault();
            const isOpen = mobileDrawer.classList.contains('active');
            if (isOpen) {
                closeDrawer();
            } else {
                openDrawer();
            }
        });
    }

    if (drawerClose) {
        drawerClose.addEventListener('click', (e) => {
            e.preventDefault();
            closeDrawer();
        });
    }

    if (drawerBackdrop) {
        drawerBackdrop.addEventListener('click', (e) => {
            e.preventDefault();
            closeDrawer();
        });
    }

    // 4. Mobile Drawer Accordion for Solutions
    if (mobileSolutionsToggle) {
        mobileSolutionsToggle.addEventListener('click', (e) => {
            e.preventDefault();
            const parent = mobileSolutionsToggle.closest('.mobile-accordion');
            if (parent) {
                const isOpen = parent.classList.toggle('open');
                mobileSolutionsToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            }
        });
    }

    // 5. Close Mobile Drawer & Dropdowns on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (mobileDrawer && mobileDrawer.classList.contains('active')) {
                closeDrawer();
            }
            if (solutionsDropdown && solutionsDropdown.classList.contains('active')) {
                solutionsDropdown.classList.remove('active');
                const toggleLink = solutionsDropdown.querySelector('.dropdown-toggle');
                if (toggleLink) toggleLink.setAttribute('aria-expanded', 'false');
            }
        }
    });

    // 6. Generic Dropdown Click Toggles (touch devices & fallback)
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            if (window.innerWidth <= 1024) {
                e.preventDefault();
                const parent = toggle.closest('.nav-item-dropdown, .nav-item');
                if (parent) {
                    parent.classList.toggle('active');
                }
            }
        });
    });

    function openDrawer() {
        mobileDrawer.classList.add('active');
        mobileDrawer.setAttribute('aria-hidden', 'false');
        if (mobileToggle) {
            mobileToggle.classList.add('active');
            mobileToggle.setAttribute('aria-expanded', 'true');
        }
        document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
        mobileDrawer.classList.remove('active');
        mobileDrawer.setAttribute('aria-hidden', 'true');
        if (mobileToggle) {
            mobileToggle.classList.remove('active');
            mobileToggle.setAttribute('aria-expanded', 'false');
        }
        document.body.style.overflow = '';
    }
}

/* ---------------- ACTIVE PAGE LINK HIGHLIGHT ---------------- */
function highlightActivePage() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link, .mobile-link');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath || (currentPath === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

/* ---------------- HOMEPAGE INTERACTIVE AGENT SHOWCASE ---------------- */
function initAgentShowcase() {
    const tabs = document.querySelectorAll('.showcase-tab');
    const panels = document.querySelectorAll('.showcase-panel');

    if (!tabs.length || !panels.length) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = tab.getAttribute('data-target');
            if (!targetId) return;

            tabs.forEach(t => t.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));

            tab.classList.add('active');
            const targetPanel = document.getElementById(targetId);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });
}

/* ---------------- PRODUCT MARKETPLACE FILTERS ---------------- */
function initProductFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-item-wrap');

    if (!filterBtns.length || !productCards.length) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const filter = btn.getAttribute('data-filter');

            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            productCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

/* ---------------- CONTACT & STRATEGY CALL FORM HANDLER ---------------- */
function initContactForm() {
    const contactForm = document.getElementById('aiStrategyForm');
    const statusMsg = document.getElementById('formStatusMsg');

    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn ? submitBtn.innerText : 'Submit';

        // Basic client validation
        const nameInput = contactForm.querySelector('[name="name"]');
        const emailInput = contactForm.querySelector('[name="email"]');

        if (!nameInput || !nameInput.value.trim() || !emailInput || !emailInput.value.trim()) {
            if (statusMsg) {
                statusMsg.className = 'form-status-msg success';
                statusMsg.innerText = 'Please provide your name and work email.';
                statusMsg.style.display = 'block';
            }
            return;
        }

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerText = 'Transmitting Strategy Request...';
        }

        setTimeout(() => {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerText = originalText;
            }

            if (statusMsg) {
                statusMsg.className = 'form-status-msg success';
                statusMsg.innerHTML = '<strong>Request Received.</strong> An Interstolix Principal AI Architect will review your architecture specifications and reply within 24 hours to coordinate your AI Strategy Session.';
                statusMsg.style.display = 'block';
            }

            contactForm.reset();
        }, 800);
    });
}

/* ---------------- 1. AGENTIC AI TOPOLOGY SWITCHER ---------------- */
function initTopologySwitcher() {
    const topologyBtns = document.querySelectorAll('.topology-btn');
    const topoVisual = document.getElementById('topologyVisualContainer');
    const topoDesc = document.getElementById('topologyDescText');
    const topoMetric = document.getElementById('topologyMetricVal');

    if (!topologyBtns.length || !topoVisual) return;

    const topologies = {
        hierarchical: {
            title: 'Hierarchical Orchestration',
            desc: 'Root supervisor dynamically decomposes high-level goals into DAG tasks, allocating work to specialized domain sub-agents.',
            metric: 'Latency: 140ms // Accuracy: 99.4%',
            html: `
                <div class="topo-node coordinator">
                    <div class="mono">[Supervisor Node]</div>
                    <div class="text-secondary">GPT-4o / Claude 3.5 Sonnet</div>
                </div>
                <div class="topo-arrow">&darr; &darr;</div>
                <div class="schematic-flow">
                    <div class="topo-node"><span>Agent: Research</span></div>
                    <div class="topo-node"><span>Agent: Code Gen</span></div>
                    <div class="topo-node"><span>Agent: QA Audit</span></div>
                </div>
            `
        },
        mesh: {
            title: 'Decentralized Swarm Mesh',
            desc: 'Autonomous peer-to-peer agents communicating via shared vector memory bus with zero single-point of failure.',
            metric: 'Fault Tolerance: Byzantine Resilient // Nodes: 64 Active',
            html: `
                <div class="schematic-flow">
                    <div class="topo-node coordinator"><span>Peer Node Alpha</span></div>
                    <div class="topo-arrow">&harr;</div>
                    <div class="topo-node coordinator"><span>Peer Node Beta</span></div>
                    <div class="topo-arrow">&harr;</div>
                    <div class="topo-node coordinator"><span>Peer Node Gamma</span></div>
                </div>
                <div class="topo-node topo-node-bus">
                    <span class="mono">Shared Redis Vector Bus & Context Lock</span>
                </div>
            `
        },
        supervisor: {
            title: 'Supervisor-Worker Loop with Self-Healing',
            desc: 'Continuous critique, validation gate, and automatic code/action repair before committal.',
            metric: 'Self-Correction Rate: 94.2% // Zero Human Gate Needed',
            html: `
                <div class="schematic-flow">
                    <div class="topo-node"><span>Worker Agent</span></div>
                    <div class="topo-arrow">&rarr; Draft &rarr;</div>
                    <div class="topo-node coordinator"><span>Validator Gate</span></div>
                    <div class="topo-arrow">&larr; Feedback Loop &larr;</div>
                </div>
                <div class="text-muted mono topo-note">
                    [Validation Passed: Commit to Production CI/CD]
                </div>
            `
        },
        dag: {
            title: 'Deterministic Event-Driven DAG',
            desc: 'High-throughput deterministic graph execution pipeline for enterprise transactional processing.',
            metric: 'Throughput: 8,400 events/sec // Determinism: 100%',
            html: `
                <div class="schematic-flow">
                    <div class="topo-node"><span>Input Ingestion</span></div>
                    <div class="topo-arrow">&rarr;</div>
                    <div class="topo-node"><span>Vector Transform</span></div>
                    <div class="topo-arrow">&rarr;</div>
                    <div class="topo-node coordinator"><span>Action Dispatch</span></div>
                </div>
            `
        }
    };

    // Clean up inline styles from the template strings
    const cleanTopologies = {
        hierarchical: topologies.hierarchical,
        mesh: {
            ...topologies.mesh,
            html: `
                <div class="schematic-flow">
                    <div class="topo-node coordinator"><span>Peer Node Alpha</span></div>
                    <div class="topo-arrow">&harr;</div>
                    <div class="topo-node coordinator"><span>Peer Node Beta</span></div>
                    <div class="topo-arrow">&harr;</div>
                    <div class="topo-node coordinator"><span>Peer Node Gamma</span></div>
                </div>
                <div class="topo-node mt-16">
                    <span class="mono">Shared Redis Vector Bus & Context Lock</span>
                </div>
            `
        },
        supervisor: {
            ...topologies.supervisor,
            html: `
                <div class="schematic-flow">
                    <div class="topo-node"><span>Worker Agent</span></div>
                    <div class="topo-arrow">&rarr; Draft &rarr;</div>
                    <div class="topo-node coordinator"><span>Validator Gate</span></div>
                    <div class="topo-arrow">&larr; Feedback Loop &larr;</div>
                </div>
                <div class="text-muted mono mt-16 text-center text-xs">
                    [Validation Passed: Commit to Production CI/CD]
                </div>
            `
        },
        dag: topologies.dag
    };

    topologyBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const mode = btn.getAttribute('data-topology') || 'hierarchical';
            const data = cleanTopologies[mode];
            if (!data) return;

            topologyBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            topoVisual.innerHTML = data.html;
            if (topoDesc) topoDesc.innerText = data.desc;
            if (topoMetric) topoMetric.innerText = data.metric;
        });
    });
}

/* ---------------- 2. INDUSTRY SECTOR MATRIX SELECTOR ---------------- */
function initIndustrySelector() {
    const sectorBtns = document.querySelectorAll('.sector-chip-btn');
    const displayTitle = document.getElementById('sectorDisplayTitle');
    const displayDesc = document.getElementById('sectorDisplayDesc');
    const statVal1 = document.getElementById('sectorStat1');
    const statVal2 = document.getElementById('sectorStat2');
    const statVal3 = document.getElementById('sectorStat3');

    if (!sectorBtns.length || !displayTitle) return;

    const sectorData = {
        fintech: {
            title: 'Autonomous Financial Intelligence & Risk Swarms',
            desc: 'Sub-millisecond trade anomaly detection, automated SEC regulatory filings, synthetic fraud mitigation, and real-time portfolio risk balancing.',
            s1: '99.4%', s2: '< 18ms', s3: '4.8x'
        },
        health: {
            title: 'Clinical Data Fabric & MedTech Compliance',
            desc: 'HIPAA-enclaved EHR extraction pipelines, autonomous medical coding audits, and predictive diagnostic workflow automation.',
            s1: '100% HIPAA', s2: '88% Ops Cut', s3: '14.2x'
        },
        logistics: {
            title: 'Global Supply Chain Swarms & Dynamic Routing',
            desc: 'Multi-modal route optimization, container tracking telemetry, predictive fleet maintenance, and automated customs documentation.',
            s1: '32% Fuel Cut', s2: 'Real-Time', s3: '99.8%'
        },
        ecommerce: {
            title: 'High-Frequency E-Commerce & Agentic Merchandising',
            desc: 'Autonomous dynamic price elasticity engines, generative catalog enrichment, hyper-personalized neural ranking, and automated returns intake.',
            s1: '+24% Conv', s2: '6.2M SKUs', s3: '120ms'
        },
        legal: {
            title: 'LegalTech Contract Synthesis & Compliance Enclaves',
            desc: 'Multi-thousand-page contract synthesis, cross-border clause comparison, regulatory gap mapping, and automated audit trails.',
            s1: '10x Speed', s2: 'Zero Halluc', s3: 'SOC2 / ISO'
        },
        iot: {
            title: 'Industrial IoT & Edge Swarm Robotics',
            desc: 'On-device quantized vision models for zero-latency defect inspection, PLC telemetry parsing, and predictive downtime prevention.',
            s1: '99.99%', s2: '5ms Edge', s3: 'Zero Downtime'
        }
    };

    sectorBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const sector = btn.getAttribute('data-sector');
            const data = sectorData[sector];
            if (!data) return;

            sectorBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            displayTitle.innerText = data.title;
            displayDesc.innerText = data.desc;
            if (statVal1) statVal1.innerText = data.s1;
            if (statVal2) statVal2.innerText = data.s2;
            if (statVal3) statVal3.innerText = data.s3;
        });
    });
}

/* ---------------- 3. PRODUCT SCHEMA INSPECTOR ---------------- */
function initSchemaInspector() {
    const tabs = document.querySelectorAll('.schema-tab-btn');
    const codeView = document.getElementById('schemaCodeView');

    if (!tabs.length || !codeView) return;

    const schemas = {
        typescript: `// Interstolix Autonomous Agent Definition (v2.4)
import { defineAgent, MemoryBus, ToolRegistry } from '@interstolix/swarm-core';

export const RiskAuditorAgent = defineAgent({
    id: 'agent.fin.risk-auditor',
    model: 'claude-3-5-sonnet-20241022',
    temperature: 0.1,
    systemPrompt: 'You are an autonomous institutional risk auditor...',
    tools: [
        ToolRegistry.get('sec.edgar.fetch'),
        ToolRegistry.get('internal.ledger.verify')
    ],
    memory: MemoryBus.withVectorCluster({
        dimension: 1536,
        retrievalK: 8,
        enclave: 'hipaa-soc2-isolated'
    }),
    concurrency: 16
});`,
        docker: `# Interstolix Enterprise Production Swarm
version: '3.9'

services:
  swarm-coordinator:
    image: registry.interstolix.io/swarm/coordinator:v2.4
    environment:
      - ORCHESTRATION_MODE=hierarchical
      - VECTOR_STORE_URI=rediss://vector.internal.net:6379
      - ZERO_TRUST_ENCLAVE=strict
    deploy:
      replicas: 3
      resources:
        limits:
          cpus: '8.0'
          memory: 32G
    restart: always`,
        mcp: `{
  "name": "interstolix-enterprise-mcp",
  "version": "2.4.0",
  "description": "Model Context Protocol Tool Registry for Interstolix Swarms",
  "tools": [
    {
      "name": "query_vector_knowledge",
      "description": "Searches enterprise isolated semantic memory store",
      "parameters": {
        "type": "object",
        "properties": {
          "query": { "type": "string" },
          "top_k": { "type": "number", "default": 5 }
        },
        "required": ["query"]
      }
    }
  ]
}`
    };

    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            e.preventDefault();
            const type = tab.getAttribute('data-schema') || 'typescript';
            const code = schemas[type];
            if (!code) return;

            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const pre = codeView.querySelector('pre');
            if (pre) {
                pre.textContent = code;
            } else {
                codeView.textContent = code;
            }
        });
    });
}

/* ---------------- 4. SPRINT & ARCHITECTURE ESTIMATOR ---------------- */
function initSprintEstimator() {
    const tierBtns = document.querySelectorAll('[data-est-tier]');
    const scaleBtns = document.querySelectorAll('[data-est-scale]');
    const estWeeks = document.getElementById('estDurationWeeks');
    const estEnclave = document.getElementById('estEnclaveLevel');
    const estThroughput = document.getElementById('estThroughputRating');

    if (!tierBtns.length || !estWeeks) return;

    let selectedTier = 'frontier'; // frontier, private, hybrid
    let selectedScale = 'pilot';    // pilot, division, global

    function updateEstimation() {
        let weeks = '2 - 3 Weeks';
        let enclave = 'SOC2 Compliant Cloud';
        let throughput = '~2,400 req/min';

        if (selectedScale === 'pilot') {
            weeks = selectedTier === 'private' ? '3 - 4 Weeks' : '2 - 3 Weeks';
            enclave = selectedTier === 'private' ? 'Private Air-Gapped VPC' : 'SOC2 Enterprise Cloud';
            throughput = '~1,800 req/min';
        } else if (selectedScale === 'division') {
            weeks = selectedTier === 'private' ? '5 - 6 Weeks' : '4 - 5 Weeks';
            enclave = selectedTier === 'private' ? 'Zero-Trust Dedicated Cluster' : 'Multi-Region VPC';
            throughput = '~12,000 req/min';
        } else if (selectedScale === 'global') {
            weeks = selectedTier === 'private' ? '8 - 10 Weeks' : '6 - 8 Weeks';
            enclave = 'Global Distributed Enclave';
            throughput = '50,000+ req/min';
        }

        if (estWeeks) estWeeks.innerText = weeks;
        if (estEnclave) estEnclave.innerText = enclave;
        if (estThroughput) estThroughput.innerText = throughput;
    }

    tierBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            tierBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedTier = btn.getAttribute('data-est-tier');
            updateEstimation();
        });
    });

    scaleBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            scaleBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedScale = btn.getAttribute('data-est-scale');
            updateEstimation();
        });
    });
}

/* ---------------- 5. ENTERPRISE PARTNER & INVESTOR ECOSYSTEM (AI VIEW) ---------------- */
function initPartnerEcosystem() {
    const ecosystemGrid = document.getElementById('ecosystemGrid');
    const tabs = document.querySelectorAll('.eco-tab');
    const cards = document.querySelectorAll('.eco-card');
    const modeToggle = document.getElementById('telemetryModeToggle');
    const statusText = document.getElementById('telemetryStatusText');

    if (!ecosystemGrid || !cards.length) return;

    // 1. Category Filter Tabs
    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            e.preventDefault();
            const category = tab.getAttribute('data-category');

            tabs.forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');

            cards.forEach(card => {
                const cardCat = card.getAttribute('data-category');
                if (category === 'all' || cardCat === category) {
                    card.classList.remove('is-filtered-out');
                } else {
                    card.classList.add('is-filtered-out');
                }
            });
        });
    });

    // 2. Global AI Inspection HUD Toggle Mode
    if (modeToggle && statusText) {
        function toggleGlobalTelemetry(e) {
            if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
            if (e.type === 'keydown') e.preventDefault();

            const isCurrentlyActive = modeToggle.classList.contains('active');
            if (isCurrentlyActive) {
                modeToggle.classList.remove('active');
                ecosystemGrid.classList.remove('force-ai-view');
                statusText.textContent = 'INTERACTIVE HOVER';
            } else {
                modeToggle.classList.add('active');
                ecosystemGrid.classList.add('force-ai-view');
                statusText.textContent = 'FORCE HUD LOCK';
            }
        }

        modeToggle.addEventListener('click', toggleGlobalTelemetry);
        modeToggle.addEventListener('keydown', toggleGlobalTelemetry);
    }

    // 3. Card Mobile Tap & Keyboard Accessibility
    cards.forEach(card => {
        // Tap on touch devices to lock/unlock AI Inspection HUD
        card.addEventListener('click', (e) => {
            // Only toggle on touch/mobile viewports or explicit clicks
            if (window.innerWidth <= 1024) {
                const isCardActive = card.classList.contains('ai-active');
                cards.forEach(c => c.classList.remove('ai-active'));
                if (!isCardActive) {
                    card.classList.add('ai-active');
                }
            }
        });

        // Keyboard navigation (Enter or Space to inspect)
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                card.classList.toggle('ai-active');
            }
        });
    });
}

