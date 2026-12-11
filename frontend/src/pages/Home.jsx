import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const CS_CONCEPTS = [
  {
    id: 'cpu',
    name: 'CPU Architecture',
    subtitle: 'Instruction Pipeline & ALU Execution',
    category: 'COMPUTER ARCHITECTURE',
    metric: 'Clock: 4.2 GHz • IPC: 2.4',
    status: 'EXEC STAGE [ALU]',
    log: '[CLK 4082] Fetch: 0x0040A1F0 • Decode: ADD RAX, RBX • ALU executing 64-bit integer addition in-register.',
  },
  {
    id: 'compiler',
    name: 'Compiler Pipeline',
    subtitle: 'Lexer ➔ AST ➔ IR ➔ CodeGen',
    category: 'SYSTEMS COMPILER',
    metric: 'Optimization: -O3 (SSA)',
    status: 'AST TREE TRAVERSAL',
    log: '[COMPILER] Token stream validated • AST built (depth: 4) • DeadCodeElimination pass complete • Emitted Assembly.',
  },
  {
    id: 'memory',
    name: 'Memory Hierarchy',
    subtitle: 'L1/L2/L3 Cache ➔ DRAM ➔ Storage',
    category: 'MEMORY SUBSYSTEM',
    metric: 'Cache Hit: 96.8% • 1.2ns',
    status: 'L1 CACHE HIT',
    log: '[MEM] CPU requested 0x7FFF80 • L1 Cache Hit (0.8ns latency) • Bypassing DDR5 bus fetch line.',
  },
  {
    id: 'scheduling',
    name: 'Process Scheduling',
    subtitle: 'Preemptive Round-Robin & Context Switching',
    category: 'OPERATING SYSTEMS',
    metric: 'Quantum: 10ms • Ctx: 1.4µs',
    status: 'PID: 4092 [RUNNING]',
    log: '[KERNEL] Time-slice expired for PID 1024 • Saving register state • Context switching to PID 4092.',
  },
  {
    id: 'networks',
    name: 'Computer Networks',
    subtitle: 'TCP 3-Way Handshake & Packet Routing',
    category: 'NETWORKING PROTOCOLS',
    metric: 'RTT: 14.2ms • ESTABLISHED',
    status: 'SYN-ACK RECEIVED',
    log: '[TCP] Client seq=100 SYN sent • Gateway ACK=101 SYN=300 received • 3-way handshake established.',
  },
  {
    id: 'vmem',
    name: 'Virtual Memory',
    subtitle: 'Page Table Translation & TLB Cache',
    category: 'VIRTUAL MEMORY',
    metric: 'Page: 4KB • TLB Hit',
    status: 'TLB HIT [FRAME 0x1A]',
    log: '[MMU] Virtual addr 0x7FFF0040 • TLB match on VPN 0x7F • Translated to Physical Frame 0x1A040.',
  },
  {
    id: 'database',
    name: 'Database Query Flow',
    subtitle: 'SQL Parser ➔ Cost Optimizer ➔ B+ Tree',
    category: 'DATABASE ENGINES',
    metric: 'Scan: B+ Tree • 0.12ms',
    status: 'INDEX SCAN [ID=42]',
    log: '[SQL ENGINE] Parsing AST • Cost-based optimizer selected B+ Tree index scan over full table scan (Cost: 1.2).',
  },
];

export default function Home() {
  const [activeConceptIdx, setActiveConceptIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState('1x');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Auto-cycle through concepts when playing
  useEffect(() => {
    if (!isPlaying) return;
    const delay = speed === '2x' ? 2500 : speed === '0.5x' ? 6500 : 4500;
    const timer = setInterval(() => {
      setActiveConceptIdx((prev) => (prev + 1) % CS_CONCEPTS.length);
    }, delay);

    return () => clearInterval(timer);
  }, [isPlaying, speed]);

  const currentConcept = CS_CONCEPTS[activeConceptIdx];

  const handleSpeedToggle = () => {
    if (speed === '1x') setSpeed('2x');
    else if (speed === '2x') setSpeed('0.5x');
    else setSpeed('1x');
  };

  return (
    <div className="home-ambient-wrapper">
      {/* Background Ambient Glows */}
      <div className="ambient-flare top-left"></div>
      <div className="ambient-flare top-right"></div>
      <div className="ambient-flare bottom-left"></div>

      <div className="home-container">
        {/* =========================================================
            SECTION 1: HERO (LEFT TEXT + RIGHT VISUALIZER CARD)
           ========================================================= */}
        <section className="home-hero-section">
          {/* Left Column: Hero Text & CTAs */}
          <div className="hero-content-col">
            <div className="hero-eyebrow">
              VISUALIZE &nbsp;•&nbsp; PRACTICE &nbsp;•&nbsp; TRACK
            </div>

            <h1 className="hero-main-title">
              Master DSA &amp; Systems<br />
              <span className="text-glow-emerald">Real-Time</span>{' '}
              <span className="text-glow-cyan">Visualization</span>
            </h1>

            <p className="hero-subtitle">
              Step inside code execution. Explore algorithms, core computer science systems, data structures, and solve 100+ curated interview problems — all in one place.
            </p>

            <div className="hero-cta-group">
              <Link to="/algorithms" className="btn-hero-primary">
                <span className="btn-icon">▶</span>
                <span>Launch Visualizer</span>
              </Link>
              <Link to="/sheet" className="btn-hero-secondary">
                <span className="btn-icon">📄</span>
                <span>Open Problem Sheet</span>
              </Link>
            </div>
          </div>

          {/* Right Column: CS Concept Visualizer Card */}
          <div className="hero-visualizer-col">
            <div className="visualizer-card-frame">
              {/* Card Controls Header */}
              <div className="card-controls-header">
                {/* Custom Concept Selector Dropdown */}
                <div className="scene-dropdown-wrapper">
                  <button
                    className="scene-dropdown-btn"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    type="button"
                  >
                    <span className="concept-dot"></span>
                    <span>{currentConcept.name}</span>
                    <span className="dropdown-caret">▾</span>
                  </button>

                  {isDropdownOpen && (
                    <div className="scene-dropdown-menu">
                      {CS_CONCEPTS.map((concept, idx) => (
                        <button
                          key={concept.id}
                          className={`dropdown-option ${activeConceptIdx === idx ? 'selected' : ''}`}
                          onClick={() => {
                            setActiveConceptIdx(idx);
                            setIsDropdownOpen(false);
                          }}
                          type="button"
                        >
                          <span className="option-bullet"></span>
                          <span className="option-text">{concept.name}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Play/Pause & Speed Controller */}
                <div className="playback-controls">
                  <button
                    className="btn-play-pause"
                    onClick={() => setIsPlaying(!isPlaying)}
                    title={isPlaying ? 'Pause Auto-cycle' : 'Resume Auto-cycle'}
                    type="button"
                  >
                    {isPlaying ? '⏸' : '▶'}
                  </button>

                  <div className="speed-control-slider" onClick={handleSpeedToggle} title="Click to cycle speed (0.5x, 1x, 2x)">
                    <div className="speed-track">
                      <div
                        className="speed-fill"
                        style={{
                          width: speed === '0.5x' ? '30%' : speed === '1x' ? '65%' : '100%',
                        }}
                      ></div>
                      <div
                        className="speed-thumb"
                        style={{
                          left: speed === '0.5x' ? '30%' : speed === '1x' ? '65%' : '100%',
                        }}
                      ></div>
                    </div>
                    <span className="speed-label">{speed}</span>
                  </div>
                </div>
              </div>

              {/* Visualizer Canvas Stage */}
              <div className="visualizer-canvas-stage">
                {/* 1. CPU ARCHITECTURE */}
                {currentConcept.id === 'cpu' && (
                  <div className="cs-stage-display cpu-stage fade-in-scene">
                    {/* Pipeline Stage Bar */}
                    <div className="cpu-pipeline-strip">
                      <div className="pipe-step done">FETCH <span className="p-sub">PC:0x40A1</span></div>
                      <span className="pipe-arrow">➔</span>
                      <div className="pipe-step done">DECODE <span className="p-sub">ADD</span></div>
                      <span className="pipe-arrow">➔</span>
                      <div className="pipe-step active">EXECUTE <span className="p-sub">ALU</span></div>
                      <span className="pipe-arrow">➔</span>
                      <div className="pipe-step pending">WRITEBACK <span className="p-sub">RAX</span></div>
                    </div>

                    {/* Central CPU Core & Registers */}
                    <div className="cpu-core-grid">
                      <div className="register-bank">
                        <div className="reg-row">
                          <span className="reg-name">RAX</span>
                          <span className="reg-val active-val">0x0059</span>
                        </div>
                        <div className="reg-row">
                          <span className="reg-name">RBX</span>
                          <span className="reg-val">0x002A</span>
                        </div>
                        <div className="reg-row">
                          <span className="reg-name">PC</span>
                          <span className="reg-val">0x08F4</span>
                        </div>
                      </div>

                      <div className="alu-block">
                        <div className="alu-glow-ring"></div>
                        <div className="alu-label">64-bit ALU</div>
                        <div className="alu-op">RAX + RBX</div>
                        <div className="alu-calc-result">➔ 0x0083</div>
                      </div>

                      <div className="bus-visualizer">
                        <div className="bus-wire">
                          <span className="bus-packet"></span>
                          <span className="bus-wire-label">SYSTEM BUS [64-BIT]</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. COMPILER PIPELINE */}
                {currentConcept.id === 'compiler' && (
                  <div className="cs-stage-display compiler-stage fade-in-scene">
                    {/* Pipeline Step Flow */}
                    <div className="compiler-pipeline-flow">
                      <div className="comp-step"><span className="comp-num">01</span> Lexer</div>
                      <span className="comp-sep">➔</span>
                      <div className="comp-step"><span className="comp-num">02</span> Parser</div>
                      <span className="comp-sep">➔</span>
                      <div className="comp-step active"><span className="comp-num">03</span> AST Tree</div>
                      <span className="comp-sep">➔</span>
                      <div className="comp-step"><span className="comp-num">04</span> Optimizer</div>
                      <span className="comp-sep">➔</span>
                      <div className="comp-step"><span className="comp-num">05</span> CodeGen</div>
                    </div>

                    {/* AST Visualizer */}
                    <div className="compiler-ast-view">
                      <div className="token-stream-box">
                        <span className="tok-tag kw">let</span>
                        <span className="tok-tag id">sum</span>
                        <span className="tok-tag op">=</span>
                        <span className="tok-tag val">a</span>
                        <span className="tok-tag op">+</span>
                        <span className="tok-tag val">42</span>
                      </div>

                      <svg className="ast-svg-canvas" viewBox="0 0 320 120">
                        <line x1="160" y1="20" x2="80" y2="60" className="ast-edge active" />
                        <line x1="160" y1="20" x2="240" y2="60" className="ast-edge active" />
                        <line x1="240" y1="60" x2="200" y2="100" className="ast-edge" />
                        <line x1="240" y1="60" x2="280" y2="100" className="ast-edge" />

                        <g className="ast-node root">
                          <rect x="120" y="10" width="80" height="24" rx="4" />
                          <text x="160" y="26">AssignExpr(=)</text>
                        </g>
                        <g className="ast-node leaf">
                          <rect x="50" y="50" width="60" height="22" rx="4" />
                          <text x="80" y="65">Id('sum')</text>
                        </g>
                        <g className="ast-node op active">
                          <rect x="205" y="50" width="70" height="22" rx="4" />
                          <text x="240" y="65">BinaryExpr(+)</text>
                        </g>
                        <g className="ast-node leaf">
                          <rect x="175" y="90" width="50" height="20" rx="4" />
                          <text x="200" y="104">Id('a')</text>
                        </g>
                        <g className="ast-node leaf lit">
                          <rect x="255" y="90" width="50" height="20" rx="4" />
                          <text x="280" y="104">Lit(42)</text>
                        </g>
                      </svg>
                    </div>
                  </div>
                )}

                {/* 3. MEMORY HIERARCHY */}
                {currentConcept.id === 'memory' && (
                  <div className="cs-stage-display memory-hier-stage fade-in-scene">
                    <div className="hier-pyramid">
                      <div className="hier-tier tier-1">
                        <span className="tier-name">CPU REGISTERS</span>
                        <span className="tier-spec">0.5 ns &bull; 1 KB &bull; In-Core</span>
                      </div>
                      <div className="hier-tier tier-2 active-tier">
                        <span className="tier-name">L1 / L2 SRAM CACHE</span>
                        <span className="tier-spec">1.2 ns &bull; 512 KB &bull; 96.8% HIT</span>
                        <span className="tier-hit-pill">⚡ CACHE HIT</span>
                      </div>
                      <div className="hier-tier tier-3">
                        <span className="tier-name">L3 SHARED CACHE</span>
                        <span className="tier-spec">10.4 ns &bull; 32 MB &bull; Multi-Core</span>
                      </div>
                      <div className="hier-tier tier-4">
                        <span className="tier-name">MAIN RAM (DDR5)</span>
                        <span className="tier-spec">62 ns &bull; 32 GB &bull; Bus Channel</span>
                      </div>
                      <div className="hier-tier tier-5">
                        <span className="tier-name">NVMe SSD STORAGE</span>
                        <span className="tier-spec">12 µs &bull; 2 TB &bull; PCIe 4.0</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. PROCESS SCHEDULING */}
                {currentConcept.id === 'scheduling' && (
                  <div className="cs-stage-display sched-stage fade-in-scene">
                    <div className="sched-top-row">
                      <div className="sched-core-box">
                        <div className="core-pulse-circle"></div>
                        <div className="core-info">
                          <span className="core-title">CPU CORE 0</span>
                          <span className="core-pid">PID 4092: RUNNING</span>
                        </div>
                      </div>

                      <div className="quantum-timer-box">
                        <div className="quantum-label">TIME QUANTUM: 10ms</div>
                        <div className="quantum-track">
                          <div className="quantum-progress"></div>
                        </div>
                      </div>
                    </div>

                    <div className="ready-queue-track">
                      <span className="rq-title">READY QUEUE (MLFQ)</span>
                      <div className="rq-processes">
                        <div className="proc-chip current">PID 4092 <span className="p-state">CPU</span></div>
                        <div className="proc-chip next">PID 1024 <span className="p-state">NEXT</span></div>
                        <div className="proc-chip ready">PID 2048 <span className="p-state">WAIT</span></div>
                        <div className="proc-chip io">PID 8192 <span className="p-state">I/O</span></div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 5. COMPUTER NETWORKS */}
                {currentConcept.id === 'networks' && (
                  <div className="cs-stage-display network-stage fade-in-scene">
                    <div className="net-nodes-row">
                      <div className="net-node client-node">
                        <div className="node-icon">💻</div>
                        <div className="node-label">CLIENT</div>
                        <div className="node-ip">192.168.1.10</div>
                      </div>

                      <div className="net-channel">
                        <div className="packet-flight-track">
                          <div className="traveling-packet syn-packet">SYN [seq=100] ➔</div>
                          <div className="traveling-packet ack-packet"> SYN-ACK [ack=101]</div>
                        </div>
                        <div className="channel-line"></div>
                        <div className="channel-stats">RTT: 14.2ms &bull; TCP/IP Handshake</div>
                      </div>

                      <div className="net-node server-node">
                        <div className="node-icon">🌐</div>
                        <div className="node-label">GATEWAY SERVER</div>
                        <div className="node-ip">10.0.0.1:443</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 6. VIRTUAL MEMORY */}
                {currentConcept.id === 'vmem' && (
                  <div className="cs-stage-display vmem-stage fade-in-scene">
                    <div className="vmem-flow-row">
                      <div className="vaddr-box">
                        <span className="box-tag">VIRTUAL ADDRESS</span>
                        <div className="vaddr-split">
                          <span className="v-part vpn">VPN: 0x7F</span>
                          <span className="v-part offset">Offset: 0x040</span>
                        </div>
                      </div>

                      <div className="mmu-tlb-box">
                        <div className="tlb-badge">⚡ TLB HIT</div>
                        <span className="tlb-trans">0x7F ➔ 0x1A</span>
                      </div>

                      <div className="paddr-box">
                        <span className="box-tag">PHYSICAL RAM ADDRESS</span>
                        <div className="paddr-val">0x1A040</div>
                        <span className="frame-tag">FRAME: 0x1A</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 7. DATABASE QUERY FLOW */}
                {currentConcept.id === 'database' && (
                  <div className="cs-stage-display db-stage fade-in-scene">
                    <div className="sql-input-pill">
                      <span className="sql-prompt">SQL:</span>
                      <code>SELECT * FROM users WHERE id = 42;</code>
                    </div>

                    <div className="db-engine-flow">
                      <div className="db-step"><span className="step-tag">01</span> Parser</div>
                      <span className="flow-arrow">➔</span>
                      <div className="db-step opt"><span className="step-tag">02</span> Optimizer (Cost: 1.2)</div>
                      <span className="flow-arrow">➔</span>
                      <div className="db-step btree active"><span className="step-tag">03</span> B+ Tree Index</div>
                      <span className="flow-arrow">➔</span>
                      <div className="db-step found"><span className="step-tag">04</span> Tuple [FOUND]</div>
                    </div>

                    <div className="btree-mini-viz">
                      <div className="btree-node root-n">ROOT: [20 | 50]</div>
                      <div className="btree-connector">│</div>
                      <div className="btree-node leaf-n active-leaf">LEAF: [40, 42 (★), 48] ➔ Buffer Pool</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Subtle Technical Log */}
              <div className="card-log-footer">
                <span className="log-code-icon">&gt;_</span>
                <span className="log-message">{currentConcept.log}</span>
                <span className="complexity-badge">{currentConcept.metric}</span>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 2: EXPLORE & GET STARTED (3 FEATURE CARDS)
           ========================================================= */}
        <section className="explore-section">
          <div className="explore-section-header">
            <h2>Explore &amp; Get Started</h2>
            <p>Choose what you want to explore and start learning.</p>
          </div>

          <div className="explore-cards-grid">
            {/* Card 1: Algorithms */}
            <div className="explore-card">
              <div className="card-content-top">
                <div className="card-icon-badge blue-badge">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="20" x2="18" y2="10" />
                    <line x1="12" y1="20" x2="12" y2="4" />
                    <line x1="6" y1="20" x2="6" y2="14" />
                  </svg>
                </div>
                <h3>Algorithms</h3>
                <p>Visualize and understand sorting &amp; searching algorithms step by step.</p>
                <div className="card-topic-tags">
                  <span>QuickSort</span>
                  <span>MergeSort</span>
                  <span>Binary Search</span>
                  <span>Bubble Sort</span>
                </div>
              </div>

              <div className="card-action-row">
                <Link to="/algorithms" className="btn-circle-action blue-action" aria-label="Explore Algorithms">
                  <span className="arrow-icon">→</span>
                </Link>
              </div>
            </div>

            {/* Card 2: Data Structures */}
            <div className="explore-card">
              <div className="card-content-top">
                <div className="card-icon-badge emerald-badge">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                    <line x1="12" y1="22.08" x2="12" y2="12" />
                  </svg>
                </div>
                <h3>Data Structures</h3>
                <p>Explore interactive memory models like arrays, linked lists, stacks, queues, trees and graphs.</p>
                <div className="card-topic-tags">
                  <span>Arrays</span>
                  <span>Linked Lists</span>
                  <span>Stacks &amp; Queues</span>
                  <span>Trees &amp; Graphs</span>
                </div>
              </div>

              <div className="card-action-row">
                <Link to="/data-structures" className="btn-circle-action emerald-action" aria-label="Explore Data Structures">
                  <span className="arrow-icon">→</span>
                </Link>
              </div>
            </div>

            {/* Card 3: Problem Sheet */}
            <div className="explore-card">
              <div className="card-content-top">
                <div className="card-icon-badge purple-badge">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                    <polyline points="10 9 9 9 8 9" />
                  </svg>
                </div>
                <h3>Problem Sheet</h3>
                <p>Solve 100+ curated problems with topic-wise tracking and progress.</p>
                <div className="card-topic-tags">
                  <span>Two Pointers</span>
                  <span>Sliding Window</span>
                  <span>Trees &amp; BST</span>
                  <span>DP &amp; Graphs</span>
                </div>
              </div>

              <div className="card-action-row">
                <Link to="/sheet" className="btn-circle-action purple-action" aria-label="Open Problem Sheet">
                  <span className="arrow-icon">→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 3: STATS & TELEMETRY ROW
           ========================================================= */}
        <section className="stats-row-section">
          <div className="stat-unit">
            <div className="stat-figure emerald-figure">7+</div>
            <div className="stat-name">Algorithms</div>
          </div>

          <div className="stat-divider-line"></div>

          <div className="stat-unit">
            <div className="stat-figure cyan-figure">6</div>
            <div className="stat-name">Data Structures</div>
          </div>

          <div className="stat-divider-line"></div>

          <div className="stat-unit">
            <div className="stat-figure purple-figure">100+</div>
            <div className="stat-name">Problems</div>
          </div>

          <div className="stat-divider-line"></div>

          <div className="stat-unit">
            <div className="stat-figure amber-figure">60fps</div>
            <div className="stat-name">Visual Engine</div>
          </div>
        </section>
      </div>
    </div>
  );
}
