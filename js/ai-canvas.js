/**
 * INTERSTOLIX - ENTERPRISE AI CANVAS & INTERACTION ENGINE (ai-canvas.js)
 * 1. Global Neural Network Background System
 * 2. Signature 3D AI Neural Globe (Homepage Hero)
 * 3. Magnetic Custom Cursor with Spring Physics
 * 4. Scroll Reveal Intersection Observer
 * Pure Vanilla JavaScript // Zero Dependencies // Strict Monochrome
 */

(function () {
    'use strict';

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || window.matchMedia('(pointer: coarse)').matches;

    /* --------------------------------------------------------------------------
       1. GLOBAL NEURAL NETWORK BACKGROUND
       -------------------------------------------------------------------------- */
    function initNeuralBackground() {
        const canvas = document.getElementById('neural-bg-canvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = 0;
        let height = 0;
        let particles = [];
        let pulses = [];
        let mouse = { x: -1000, y: -1000, targetX: -1000, targetY: -1000 };
        let animationFrameId = null;

        function resize() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            createParticles();
        }

        function createParticles() {
            particles = [];
            pulses = [];
            // Generous particle density for rich neural mesh
            const density = width < 768 ? 48 : width < 1200 ? 75 : 105;
            for (let i = 0; i < density; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 0.8,
                    vy: (Math.random() - 0.5) * 0.8,
                    radius: Math.random() * 2.2 + 1.2,
                    baseAlpha: Math.random() * 0.5 + 0.35,
                    pulseSpeed: Math.random() * 0.03 + 0.015,
                    pulsePhase: Math.random() * Math.PI * 2,
                    color: Math.random() > 0.3 ? '255, 255, 255' : '120, 200, 255' // crisp white + electric cyan-blue
                });
            }

            // Synaptic traveling pulses
            for (let k = 0; k < 16; k++) {
                pulses.push({
                    fromIdx: Math.floor(Math.random() * density),
                    toIdx: Math.floor(Math.random() * density),
                    progress: Math.random(),
                    speed: Math.random() * 0.012 + 0.006
                });
            }
        }

        window.addEventListener('resize', () => {
            clearTimeout(window.neuralResizeTimer);
            window.neuralResizeTimer = setTimeout(resize, 150);
        });

        window.addEventListener('mousemove', (e) => {
            mouse.targetX = e.clientX;
            mouse.targetY = e.clientY;
        }, { passive: true });

        window.addEventListener('mouseleave', () => {
            mouse.targetX = -1000;
            mouse.targetY = -1000;
        });

        function render(timestamp) {
            ctx.clearRect(0, 0, width, height);

            // Smooth mouse interpolation
            mouse.x += (mouse.targetX - mouse.x) * 0.1;
            mouse.y += (mouse.targetY - mouse.y) * 0.1;

            const maxDistance = width < 768 ? 120 : 155;
            const maxDistanceSq = maxDistance * maxDistance;

            // 1. Draw Connecting Neural Synapses
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];

                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p.x - p2.x;
                    const dy = p.y - p2.y;
                    const distSq = dx * dx + dy * dy;

                    if (distSq < maxDistanceSq) {
                        const dist = Math.sqrt(distSq);
                        const lineAlpha = (1 - dist / maxDistance) * 0.28;
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `rgba(140, 190, 240, ${lineAlpha})`;
                        ctx.lineWidth = 0.9;
                        ctx.stroke();
                    }
                }

                // Connect to Mouse Cursor
                if (mouse.x > 0) {
                    const mdx = p.x - mouse.x;
                    const mdy = p.y - mouse.y;
                    const mdistSq = mdx * mdx + mdy * mdy;
                    if (mdistSq < 28000) { // ~167px
                        const mdist = Math.sqrt(mdistSq);
                        const mAlpha = (1 - mdist / 167) * 0.5;
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(mouse.x, mouse.y);
                        ctx.strokeStyle = `rgba(180, 225, 255, ${mAlpha})`;
                        ctx.lineWidth = 1.2;
                        ctx.stroke();
                    }
                }
            }

            // 2. Draw Traveling Synaptic Pulses
            for (let k = 0; k < pulses.length; k++) {
                const pulse = pulses[k];
                pulse.progress += pulse.speed;
                if (pulse.progress >= 1) {
                    pulse.progress = 0;
                    pulse.fromIdx = Math.floor(Math.random() * particles.length);
                    pulse.toIdx = Math.floor(Math.random() * particles.length);
                }

                const p1 = particles[pulse.fromIdx];
                const p2 = particles[pulse.toIdx];
                if (p1 && p2) {
                    const dx = p2.x - p1.x;
                    const dy = p2.y - p1.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < maxDistance * 1.5) {
                        const px = p1.x + dx * pulse.progress;
                        const py = p1.y + dy * pulse.progress;
                        ctx.beginPath();
                        ctx.arc(px, py, 2.4, 0, Math.PI * 2);
                        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
                        ctx.shadowBlur = 8;
                        ctx.shadowColor = '#60a5fa';
                        ctx.fill();
                        ctx.shadowBlur = 0; // reset
                    }
                }
            }

            // 3. Update & Draw Particles (Nodes)
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];

                if (!prefersReducedMotion) {
                    p.x += p.vx;
                    p.y += p.vy;

                    // Wrap bounds with margin
                    if (p.x < -20) p.x = width + 20;
                    else if (p.x > width + 20) p.x = -20;
                    if (p.y < -20) p.y = height + 20;
                    else if (p.y > height + 20) p.y = -20;

                    // Subtle mouse deflection
                    if (mouse.x > 0) {
                        const dx = p.x - mouse.x;
                        const dy = p.y - mouse.y;
                        const dist = Math.sqrt(dx * dx + dy * dy);
                        if (dist < 150) {
                            const force = (150 - dist) / 150 * 0.8;
                            p.x += (dx / dist) * force;
                            p.y += (dy / dist) * force;
                        }
                    }
                }

                // Breathing pulse
                p.pulsePhase += p.pulseSpeed;
                const alpha = Math.min(0.9, Math.max(0.2, p.baseAlpha + Math.sin(p.pulsePhase) * 0.25));

                // Outer soft aura
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius * 2.2, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${p.color}, ${alpha * 0.2})`;
                ctx.fill();

                // Inner luminous node core
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${p.color}, ${alpha})`;
                ctx.shadowBlur = 6;
                ctx.shadowColor = '#93c5fd';
                ctx.fill();
                ctx.shadowBlur = 0;
            }

            if (!document.hidden) {
                animationFrameId = requestAnimationFrame(render);
            }
        }

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                if (animationFrameId) cancelAnimationFrame(animationFrameId);
            } else {
                animationFrameId = requestAnimationFrame(render);
            }
        });

        resize();
        animationFrameId = requestAnimationFrame(render);
    }

    /* --------------------------------------------------------------------------
       2. SIGNATURE 3D AI NEURAL GLOBE (Homepage Hero)
       -------------------------------------------------------------------------- */
    function initNeuralGlobe() {
        const canvas = document.getElementById('hero-globe-canvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let dpr = Math.min(window.devicePixelRatio || 1, 2);
        let width = 0;
        let height = 0;
        let globeRadius = 180;
        let nodes = [];
        let connections = [];
        let packets = [];
        let orbitalRings = [];
        let animationFrameId = null;

        let rotX = 0.2;
        let rotY = 0;
        let targetRotX = 0.2;
        let targetRotY = 0;
        let mouseActive = false;
        let time = 0;

        function resize() {
            const rect = canvas.getBoundingClientRect();
            width = rect.width || 460;
            height = rect.height || 460;

            dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            ctx.scale(dpr, dpr);

            globeRadius = Math.min(width, height) * 0.38;
            buildSphereTopology();
        }

        function buildSphereTopology() {
            nodes = [];
            connections = [];
            packets = [];

            const nodeCount = width < 500 ? 110 : 160;
            // Fibonacci sphere distribution for uniform 3D density
            const goldenRatio = (1 + Math.sqrt(5)) / 2;

            for (let i = 0; i < nodeCount; i++) {
                const theta = 2 * Math.PI * i / goldenRatio;
                const phi = Math.acos(1 - 2 * (i + 0.5) / nodeCount);
                const x = globeRadius * Math.sin(phi) * Math.cos(theta);
                const y = globeRadius * Math.sin(phi) * Math.sin(theta);
                const z = globeRadius * Math.cos(phi);

                nodes.push({
                    x, y, z,
                    origX: x, origY: y, origZ: z,
                    radius: Math.random() < 0.15 ? 2.5 : Math.random() < 0.4 ? 1.8 : 1.2,
                    isCore: Math.random() < 0.15,
                    pulsePhase: Math.random() * Math.PI * 2
                });
            }

            // Generate geodesic connection graph between nearby 3D vertices
            const threshold = globeRadius * 0.42;
            const thresholdSq = threshold * threshold;

            for (let i = 0; i < nodes.length; i++) {
                let nodeConnections = 0;
                for (let j = i + 1; j < nodes.length; j++) {
                    const dx = nodes[i].x - nodes[j].x;
                    const dy = nodes[i].y - nodes[j].y;
                    const dz = nodes[i].z - nodes[j].z;
                    const distSq = dx * dx + dy * dy + dz * dz;

                    if (distSq < thresholdSq && nodeConnections < 4) {
                        connections.push({ from: i, to: j, lengthSq: distSq });
                        nodeConnections++;
                    }
                }
            }

            // Spawn data packets traveling along connection lines
            const packetCount = 14;
            for (let k = 0; k < packetCount; k++) {
                const randomConn = connections[Math.floor(Math.random() * connections.length)];
                if (randomConn) {
                    packets.push({
                        conn: randomConn,
                        progress: Math.random(),
                        speed: Math.random() * 0.008 + 0.004,
                        size: Math.random() * 1.5 + 1.2
                    });
                }
            }

            // Define two tilted orbital paths
            orbitalRings = [
                { tiltX: 0.35, tiltZ: 0.15, radiusRatio: 1.25, angle: 0, speed: 0.006, dots: 16 },
                { tiltX: -0.45, tiltZ: -0.3, radiusRatio: 1.4, angle: Math.PI / 2, speed: -0.004, dots: 20 }
            ];
        }

        // Mouse interaction across hero area
        const heroSection = canvas.closest('.ai-hero-section') || canvas.parentElement;
        if (heroSection) {
            heroSection.addEventListener('mousemove', (e) => {
                const rect = canvas.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                const normX = (e.clientX - centerX) / (window.innerWidth / 2);
                const normY = (e.clientY - centerY) / (window.innerHeight / 2);

                targetRotY = normX * 0.85;
                targetRotX = -normY * 0.65;
                mouseActive = true;
            }, { passive: true });

            heroSection.addEventListener('mouseleave', () => {
                mouseActive = false;
            });
        }

        window.addEventListener('resize', () => {
            clearTimeout(window.globeResizeTimer);
            window.globeResizeTimer = setTimeout(resize, 150);
        });

        function renderGlobe() {
            ctx.clearRect(0, 0, width, height);
            time += 0.016;

            const cx = width / 2;
            const cy = height / 2;

            // Autonomous rotation + smooth spring to mouse
            if (!prefersReducedMotion) {
                if (mouseActive) {
                    rotX += (targetRotX - rotX) * 0.06;
                    rotY += (targetRotY - rotY) * 0.06;
                } else {
                    rotY += 0.004; // Continuous elegant rotation
                    rotX += (0.15 - rotX) * 0.03;
                }
            }

            const cosY = Math.cos(rotY);
            const sinY = Math.sin(rotY);
            const cosX = Math.cos(rotX);
            const sinX = Math.sin(rotX);

            // Subtle radius breathing
            const currentR = globeRadius * (1 + 0.015 * Math.sin(time * 1.5));
            const scaleFactor = currentR / globeRadius;

            // Project 3D nodes to 2D
            const projectedNodes = [];
            const fov = 480;

            for (let i = 0; i < nodes.length; i++) {
                const n = nodes[i];
                // Scale
                let x = n.origX * scaleFactor;
                let y = n.origY * scaleFactor;
                let z = n.origZ * scaleFactor;

                // Rotate around Y axis
                let x1 = x * cosY - z * sinY;
                let z1 = z * cosY + x * sinY;

                // Rotate around X axis
                let y2 = y * cosX - z1 * sinX;
                let z2 = z1 * cosX + y * sinX;

                // Perspective projection
                const pScale = fov / (fov + z2);
                const px = cx + x1 * pScale;
                const py = cy + y2 * pScale;
                const alpha = (z2 + globeRadius) / (2 * globeRadius); // 0 (back) to 1 (front)

                projectedNodes.push({
                    px, py, z2, pScale,
                    alpha: Math.max(0.1, Math.min(1, alpha)),
                    radius: n.radius * pScale,
                    isCore: n.isCore
                });
            }

            // Draw connections
            for (let c = 0; c < connections.length; c++) {
                const conn = connections[c];
                const p1 = projectedNodes[conn.from];
                const p2 = projectedNodes[conn.to];

                // Only draw if at least one point has positive depth or near surface
                const avgAlpha = (p1.alpha + p2.alpha) / 2;
                if (avgAlpha > 0.15) {
                    const lineOpacity = Math.pow(avgAlpha, 1.8) * 0.28;
                    ctx.beginPath();
                    ctx.moveTo(p1.px, p1.py);
                    ctx.lineTo(p2.px, p2.py);
                    ctx.strokeStyle = `rgba(255, 255, 255, ${lineOpacity})`;
                    ctx.lineWidth = Math.max(0.5, avgAlpha * 0.9);
                    ctx.stroke();
                }
            }

            // Draw traveling data packets
            if (!prefersReducedMotion) {
                for (let k = 0; k < packets.length; k++) {
                    const pkt = packets[k];
                    pkt.progress += pkt.speed;
                    if (pkt.progress > 1) {
                        pkt.progress = 0;
                        pkt.conn = connections[Math.floor(Math.random() * connections.length)];
                    }
                    if (!pkt.conn) continue;

                    const p1 = projectedNodes[pkt.conn.from];
                    const p2 = projectedNodes[pkt.conn.to];
                    const avgAlpha = (p1.alpha + p2.alpha) / 2;

                    if (avgAlpha > 0.25) {
                        const px = p1.px + (p2.px - p1.px) * pkt.progress;
                        const py = p1.py + (p2.py - p1.py) * pkt.progress;
                        const pktAlpha = avgAlpha * 0.9;

                        ctx.beginPath();
                        ctx.arc(px, py, pkt.size * p1.pScale, 0, Math.PI * 2);
                        ctx.fillStyle = `rgba(255, 255, 255, ${pktAlpha})`;
                        ctx.shadowColor = 'rgba(255, 255, 255, 0.8)';
                        ctx.shadowBlur = 6;
                        ctx.fill();
                        ctx.shadowBlur = 0;
                    }
                }
            }

            // Draw nodes
            for (let i = 0; i < projectedNodes.length; i++) {
                const pn = projectedNodes[i];
                const nodeAlpha = pn.alpha;

                ctx.beginPath();
                ctx.arc(pn.px, pn.py, pn.radius, 0, Math.PI * 2);

                if (pn.isCore && nodeAlpha > 0.5) {
                    ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, nodeAlpha * 1.2)})`;
                    ctx.shadowColor = 'rgba(255, 255, 255, 0.9)';
                    ctx.shadowBlur = 8;
                    ctx.fill();
                    ctx.shadowBlur = 0;
                } else {
                    ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0.12, nodeAlpha * 0.75)})`;
                    ctx.fill();
                }
            }

            // Draw outer orbital rings
            for (let r = 0; r < orbitalRings.length; r++) {
                const ring = orbitalRings[r];
                if (!prefersReducedMotion) {
                    ring.angle += ring.speed;
                }

                const ringRadius = globeRadius * ring.radiusRatio;
                ctx.beginPath();

                const steps = 60;
                let firstPoint = null;

                for (let s = 0; s <= steps; s++) {
                    const stepAngle = (s / steps) * Math.PI * 2 + ring.angle;
                    const rx = ringRadius * Math.cos(stepAngle);
                    const ry = ringRadius * Math.sin(stepAngle) * Math.cos(ring.tiltX);
                    const rz = ringRadius * Math.sin(stepAngle) * Math.sin(ring.tiltX);

                    // Apply main globe rotation
                    const rx1 = rx * cosY - rz * sinY;
                    const rz1 = rz * cosY + rx * sinY;
                    const ry2 = ry * cosX - rz1 * sinX;
                    const rz2 = rz1 * cosX + ry * sinX;

                    const pScale = fov / (fov + rz2);
                    const px = cx + rx1 * pScale;
                    const py = cy + ry2 * pScale;

                    if (s === 0) {
                        ctx.moveTo(px, py);
                        firstPoint = { px, py };
                    } else {
                        ctx.lineTo(px, py);
                    }
                }

                ctx.strokeStyle = r === 0 ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.05)';
                ctx.lineWidth = 1;
                ctx.setLineDash([4, 6]);
                ctx.stroke();
                ctx.setLineDash([]);
            }

            if (!document.hidden) {
                animationFrameId = requestAnimationFrame(renderGlobe);
            }
        }

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                if (animationFrameId) cancelAnimationFrame(animationFrameId);
            } else {
                animationFrameId = requestAnimationFrame(renderGlobe);
            }
        });

        resize();
        animationFrameId = requestAnimationFrame(renderGlobe);
    }

    /* --------------------------------------------------------------------------
       3. ANIMATED CUSTOM CURSOR ENGINE (Desktop only)
       -------------------------------------------------------------------------- */
    function initCustomCursor() {
        if (isTouchDevice) return;

        const core = document.getElementById('cursor-core');
        const ring = document.getElementById('cursor-ring');
        if (!core || !ring) return;

        let mouseX = -100;
        let mouseY = -100;
        let ringX = -100;
        let ringY = -100;
        let ringScale = 1;
        let isHovered = false;
        let magneticElement = null;

        document.body.classList.add('has-custom-cursor');

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            core.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
        }, { passive: true });

        // Magnetic Attraction & Hover States
        function bindCursorInteractions() {
            const clickables = document.querySelectorAll('a, button, .ai-btn, .showcase-tab, .filter-btn, .interactive-trigger');

            clickables.forEach(el => {
                el.addEventListener('mouseenter', () => {
                    isHovered = true;
                    ringScale = 1.65;
                    ring.classList.add('is-hovered');

                    if (el.classList.contains('ai-btn') || el.hasAttribute('data-magnetic')) {
                        magneticElement = el;
                        ring.classList.add('is-magnetic');
                    }
                });

                el.addEventListener('mouseleave', () => {
                    isHovered = false;
                    ringScale = 1;
                    magneticElement = null;
                    ring.classList.remove('is-hovered', 'is-magnetic');
                });
            });

            // Interactive Cards
            const cards = document.querySelectorAll('.ai-card, .product-card, .roadmap-card, .industry-matrix-card');
            cards.forEach(card => {
                card.addEventListener('mouseenter', () => {
                    ring.classList.add('is-card-hover');
                });
                card.addEventListener('mouseleave', () => {
                    ring.classList.remove('is-card-hover');
                });
            });
        }

        function renderCursor() {
            let targetX = mouseX;
            let targetY = mouseY;

            // Apply magnetic snap pull if hovering a button
            if (magneticElement) {
                const rect = magneticElement.getBoundingClientRect();
                const btnCenterX = rect.left + rect.width / 2;
                const btnCenterY = rect.top + rect.height / 2;
                // Pull ring 40% toward center of button
                targetX = mouseX + (btnCenterX - mouseX) * 0.4;
                targetY = mouseY + (btnCenterY - mouseY) * 0.4;
            }

            // Smooth spring lerp for outer ring
            ringX += (targetX - ringX) * 0.18;
            ringY += (targetY - ringY) * 0.18;

            ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) scale(${ringScale})`;

            requestAnimationFrame(renderCursor);
        }

        bindCursorInteractions();
        requestAnimationFrame(renderCursor);
    }

    /* --------------------------------------------------------------------------
       4. SCROLL REVEAL OBSERVER
       -------------------------------------------------------------------------- */
    function initScrollReveals() {
        const reveals = document.querySelectorAll('.reveal-on-scroll');
        if (!reveals.length) return;

        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-revealed');
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.12,
                rootMargin: '0px 0px -50px 0px'
            });

            reveals.forEach(el => observer.observe(el));
        } else {
            // Fallback
            reveals.forEach(el => el.classList.add('is-revealed'));
        }
    }

    // Initialize all systems
    function init() {
        initNeuralBackground();
        initNeuralGlobe();
        initCustomCursor();
        initScrollReveals();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
