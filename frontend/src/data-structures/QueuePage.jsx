import { useState, useRef, useEffect } from 'react';
import MarkAsDoneButton from '../components/MarkAsDoneButton';
import DSNavigator from '../components/DSNavigator';
import './QueuePage.css';
import './DSCommon.css';

const MAX_SIZE = 8;

const SECTIONS = [
  { id: 'theory', label: 'Theory & FIFO Model', icon: '📖' },
  { id: 'practical', label: 'Practical Operations', icon: '⚙️', badge: 'Visuals' },
  { id: 'operations', label: 'Interactive Visualizer', icon: '🎮', badge: 'Live' },
  { id: 'code', label: 'Code Implementation', icon: '💻' },
  { id: 'complexity', label: 'Complexity Analysis', icon: '⏱️' },
];

export default function QueuePage() {
  const [queue, setQueue] = useState([10, 20, 30]);
  const [valInput, setValInput] = useState('');
  const [logs, setLogs] = useState(['Welcome! Select a Queue operation.']);
  const [activeIndex, setActiveIndex] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  // Practical operations tab state
  const [activePracticalOp, setActivePracticalOp] = useState('circular');

  const logEndRef = useRef(null);
  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const addLog = (msg) => setLogs((prev) => [...prev, msg]);
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const handleEnqueue = async () => {
    const val = parseInt(valInput);
    if (isNaN(val)) return setLogs(['Error: Please enter a valid Value.']);
    if (queue.length >= MAX_SIZE) return setLogs([`Error: Queue is full (Max ${MAX_SIZE}).`]);

    setIsAnimating(true);
    setLogs([`--- Starting Enqueue Operation ---`]);
    addLog(`Creating new element [${val}]...`);
    await sleep(800);

    let newQueue = [...queue, val];
    setQueue(newQueue);
    setActiveIndex(newQueue.length - 1);

    addLog(`Enqueued [${val}] to the Rear of the queue.`);
    await sleep(1000);

    setActiveIndex(null);
    addLog(`--- Enqueue Complete. Queue size is now ${newQueue.length} ---`);
    setIsAnimating(false);
  };

  const handleDequeue = async () => {
    if (queue.length === 0) {
      setLogs(['Error: Queue is empty.']);
      return;
    }

    setIsAnimating(true);
    setLogs([`--- Starting Dequeue Operation ---`]);
    setActiveIndex(0);
    addLog(`Identifying the Front element: [${queue[0]}].`);
    await sleep(1000);

    addLog(`Removing [${queue[0]}] from the Front of the queue...`);
    let newQueue = queue.slice(1);
    setQueue(newQueue);

    await sleep(800);
    setActiveIndex(null);
    addLog(`--- Dequeue Complete. Queue size is now ${newQueue.length} ---`);
    setIsAnimating(false);
  };

  const handlePeek = async () => {
    if (queue.length === 0) {
      setLogs(['Error: Queue is empty.']);
      return;
    }

    setIsAnimating(true);
    setLogs([`--- Starting Peek Operation ---`]);
    setActiveIndex(0);
    addLog(`Reading the Front element...`);
    await sleep(1000);

    addLog(`The Front element is [${queue[0]}]. The queue is unmodified.`);
    await sleep(800);
    setActiveIndex(null);
    addLog(`--- Peek Complete ---`);
    setIsAnimating(false);
  };

  const handleClear = () => {
    setQueue([]);
    setLogs(['Queue cleared.']);
    setActiveIndex(null);
    setValInput('');
  };

  return (
    <div className="ds-layout-wrapper">
      {/* Main Content Column */}
      <main className="ds-main-content">
        <header className="ds-header">
          <h2>Queue (FIFO)</h2>
          <p>Examine First-In, First-Out architectures, circular ring buffers, and asynchronous task scheduling.</p>
        </header>

        {/* =========================================================
            SECTION 1: THEORY & FIFO MODEL
           ========================================================= */}
        <section id="theory" className="ds-section">
          <div className="ds-section-header">
            <span className="ds-section-tag">01 // THEORY &amp; FIFO MODEL</span>
            <h3 className="ds-section-title">First-In, First-Out Queue Discipline</h3>
            <p className="ds-section-subtitle">
              A Queue inserts elements at the <code>REAR</code> and removes elements exclusively from the <code>FRONT</code>, enforcing strict temporal ordering.
            </p>
          </div>

          <div className="theory-grid">
            <div className="theory-card">
              <div className="theory-card-header">
                <span className="theory-icon">⚡</span>
                <h4>O(1) Enqueue &amp; Dequeue</h4>
              </div>
              <p>
                Using a Circular Buffer or a Doubly-Linked List, both insertion at the tail and extraction from the head take true constant time $O(1)$.
              </p>
              <div className="theory-card-footer">Zero item shifting required</div>
            </div>

            <div className="theory-card">
              <div className="theory-card-header">
                <span className="theory-icon">🔄</span>
                <h4>The Linear Drift Problem</h4>
              </div>
              <p>
                In a naive array implementation, dequeuing leaves dead empty slots at the start. Shifting elements left takes $O(n)$, which is solved by circular modulo wrap-around.
              </p>
              <div className="theory-card-footer">Solved by Ring Buffers</div>
            </div>

            <div className="theory-card">
              <div className="theory-card-header">
                <span className="theory-icon">🖨️</span>
                <h4>System Task Spooling</h4>
              </div>
              <p>
                Operating systems use queues for printer spoolers, network socket buffers, disk I/O request queues, and CPU round-robin scheduling runqueues.
              </p>
              <div className="theory-card-footer">Core OS scheduling backbone</div>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 2: PRACTICAL OPERATIONS (VISUALS)
           ========================================================= */}
        <section id="practical" className="ds-section">
          <div className="ds-section-header">
            <span className="ds-section-tag">02 // PRACTICAL OPERATIONS</span>
            <h3 className="ds-section-title">Implementing Practical Operations</h3>
            <p className="ds-section-subtitle">
              Visual breakdowns of fundamental queue algorithms: circular ring buffers, asynchronous producer-consumer pipelines, and BFS frontiers.
            </p>
          </div>

          <div className="practical-ops-container">
            <div className="ops-tabs-nav">
              <button
                className={`ops-tab-btn ${activePracticalOp === 'circular' ? 'active' : ''}`}
                onClick={() => setActivePracticalOp('circular')}
                type="button"
              >
                <span className="ops-tab-num">OP 1</span>
                <span>Circular Ring Buffer (Modulo Index)</span>
              </button>

              <button
                className={`ops-tab-btn ${activePracticalOp === 'producer' ? 'active' : ''}`}
                onClick={() => setActivePracticalOp('producer')}
                type="button"
              >
                <span className="ops-tab-num">OP 2</span>
                <span>Producer-Consumer Task Dispatcher</span>
              </button>

              <button
                className={`ops-tab-btn ${activePracticalOp === 'bfs' ? 'active' : ''}`}
                onClick={() => setActivePracticalOp('bfs')}
                type="button"
              >
                <span className="ops-tab-num">OP 3</span>
                <span>BFS Level-Order Frontier</span>
              </button>
            </div>

            {/* Practical Op 1: Circular Buffer */}
            {activePracticalOp === 'circular' && (
              <div className="op-visual-card">
                <div className="op-header-row">
                  <div className="op-info-col">
                    <h3>Circular Ring Buffer (Modulo Indexing)</h3>
                    <p>
                      Wraps the <code>rear</code> and <code>front</code> indices around the end of the array using modulo arithmetic: <code>(index + 1) % capacity</code>. Reuses empty dequeued slots without shifting.
                    </p>
                  </div>
                  <span className="op-meta-pill">O(1) Enqueue &amp; Dequeue</span>
                </div>

                <div className="op-stage-canvas">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%', alignItems: 'center' }}>
                    <div style={{ fontFamily: 'var(--mono)', fontSize: '0.85rem', color: '#94a3b8' }}>
                      Ring Capacity = 6 &bull; Formula: <code>rear = (rear + 1) % 6</code>
                    </div>

                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
                      <div style={{ padding: '10px 14px', background: '#ffffff', border: '1px dashed #cbd5e1', borderRadius: '6px', textAlign: 'center', fontFamily: 'var(--mono)', color: '#64748b' }}>
                        [null]
                        <div style={{ fontSize: '0.65rem' }}>idx 0 (Empty)</div>
                      </div>

                      <div style={{ padding: '10px 14px', background: 'rgba(2,132,199,0.12)', border: '2px solid #0284c7', borderRadius: '6px', textAlign: 'center', fontFamily: 'var(--mono)', color: '#0284c7', fontWeight: 'bold' }}>
                        [10]
                        <div style={{ fontSize: '0.65rem', color: '#0284c7' }}>FRONT (idx 1)</div>
                      </div>

                      <div style={{ padding: '10px 14px', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', textAlign: 'center', fontFamily: 'var(--mono)', color: '#0f172a' }}>
                        [20]
                        <div style={{ fontSize: '0.65rem', color: '#64748b' }}>idx 2</div>
                      </div>

                      <div style={{ padding: '10px 14px', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', textAlign: 'center', fontFamily: 'var(--mono)', color: '#0f172a' }}>
                        [30]
                        <div style={{ fontSize: '0.65rem', color: '#64748b' }}>idx 3</div>
                      </div>

                      <div style={{ padding: '10px 14px', background: 'rgba(5,150,105,0.15)', border: '2px solid #059669', borderRadius: '6px', textAlign: 'center', fontFamily: 'var(--mono)', color: '#059669', fontWeight: 'bold' }}>
                        [40]
                        <div style={{ fontSize: '0.65rem', color: '#059669' }}>REAR (idx 4)</div>
                      </div>

                      <div style={{ padding: '10px 14px', background: 'rgba(217,119,6,0.12)', border: '1px dashed #d97706', borderRadius: '6px', textAlign: 'center', fontFamily: 'var(--mono)', color: '#d97706' }}>
                        [NEXT]
                        <div style={{ fontSize: '0.65rem' }}>idx 5 &rarr; wraps to 0</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="op-steps-flow">
                  <div className="op-step-box">
                    <span className="op-step-badge">ENQUEUE MATH</span>
                    <p className="op-step-desc"><code>rear = (rear + 1) % capacity; arr[rear] = val</code>.</p>
                  </div>
                  <div className="op-step-box">
                    <span className="op-step-badge">DEQUEUE MATH</span>
                    <p className="op-step-desc"><code>val = arr[front]; front = (front + 1) % capacity</code>.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Practical Op 2: Producer-Consumer */}
            {activePracticalOp === 'producer' && (
              <div className="op-visual-card">
                <div className="op-header-row">
                  <div className="op-info-col">
                    <h3>Producer-Consumer Task Dispatcher</h3>
                    <p>
                      Separates workload generation from execution. Producers append tasks into a thread-safe Queue; Worker threads pull and execute tasks in FIFO arrival order.
                    </p>
                  </div>
                  <span className="op-meta-pill">Distributed Architecture</span>
                </div>

                <div className="op-stage-canvas">
                  <div style={{ display: 'flex', gap: '24px', alignItems: 'center', justifyContent: 'center', width: '100%', flexWrap: 'wrap' }}>
                    {/* Producers */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <div style={{ padding: '8px 12px', background: 'rgba(56,189,248,0.15)', border: '1px solid #38bdf8', borderRadius: '6px', fontFamily: 'var(--mono)', fontSize: '0.75rem', color: '#38bdf8' }}>
                        Producer 1: Job #401
                      </div>
                      <div style={{ padding: '8px 12px', background: 'rgba(56,189,248,0.15)', border: '1px solid #38bdf8', borderRadius: '6px', fontFamily: 'var(--mono)', fontSize: '0.75rem', color: '#38bdf8' }}>
                        Producer 2: Job #402
                      </div>
                    </div>

                    <span style={{ color: '#00e699', fontSize: '1.4rem' }}>&rarr;</span>

                    {/* Queue Channel */}
                    <div style={{ padding: '12px 18px', background: 'rgba(0,230,153,0.1)', border: '2px solid #00e699', borderRadius: '10px', display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <span style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem', color: '#00e699', fontWeight: 'bold' }}>TASK QUEUE:</span>
                      <span style={{ padding: '4px 8px', background: 'rgba(0,230,153,0.2)', borderRadius: '4px', fontFamily: 'var(--mono)', fontSize: '0.72rem', color: '#00e699' }}>[#399]</span>
                      <span style={{ padding: '4px 8px', background: 'rgba(0,230,153,0.2)', borderRadius: '4px', fontFamily: 'var(--mono)', fontSize: '0.72rem', color: '#00e699' }}>[#400]</span>
                    </div>

                    <span style={{ color: '#00e699', fontSize: '1.4rem' }}>&rarr;</span>

                    {/* Workers */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <div style={{ padding: '8px 12px', background: 'rgba(251,191,36,0.15)', border: '1px solid #fbbf24', borderRadius: '6px', fontFamily: 'var(--mono)', fontSize: '0.75rem', color: '#fbbf24' }}>
                        Worker A: Executing #398
                      </div>
                      <div style={{ padding: '8px 12px', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', fontFamily: 'var(--mono)', fontSize: '0.75rem', color: '#64748b' }}>
                        Worker B: Idle
                      </div>
                    </div>
                  </div>
                </div>

                <div className="op-steps-flow">
                  <div className="op-step-box">
                    <span className="op-step-badge">DECOUPLING</span>
                    <p className="op-step-desc">Producers don't wait for execution; workloads buffer cleanly during traffic spikes.</p>
                  </div>
                  <div className="op-step-box">
                    <span className="op-step-badge">SYSTEMS USED IN</span>
                    <p className="op-step-desc">RabbitMQ, Kafka, Node.js Event Loop Task Queue, Redis Celery.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Practical Op 3: BFS Frontier */}
            {activePracticalOp === 'bfs' && (
              <div className="op-visual-card">
                <div className="op-header-row">
                  <div className="op-info-col">
                    <h3>Breadth-First Search (BFS) Frontier</h3>
                    <p>
                      Maintains the exploration frontier for level-order tree and graph traversals. Dequeuing the parent immediately enqueues all its unvisited children.
                    </p>
                  </div>
                  <span className="op-meta-pill">Graph &amp; Tree Traversal</span>
                </div>

                <div className="op-stage-canvas">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%', alignItems: 'center' }}>
                    <div style={{ fontFamily: 'var(--mono)', fontSize: '0.8rem', color: '#0284c7' }}>
                      Currently processing Depth 1: Dequeuing Node B &rarr; Enqueuing children [D, E]
                    </div>

                    <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                      <div style={{ padding: '8px 12px', background: 'rgba(239,68,68,0.15)', border: '1px solid #ef4444', borderRadius: '6px', fontFamily: 'var(--mono)', fontSize: '0.75rem', color: '#ef4444' }}>
                        DEQUEUED: [B]
                      </div>
                      <span style={{ color: '#64748b' }}>&rarr;</span>
                      <div style={{ display: 'flex', gap: '6px', padding: '10px 14px', background: '#ffffff', border: '2px solid #059669', borderRadius: '8px' }}>
                        <span style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem', color: '#0f172a' }}>FRONT: [C]</span>
                        <span style={{ color: '#64748b' }}>,</span>
                        <span style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem', color: '#059669', fontWeight: 'bold' }}>ENQUEUED: [D, E]</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="op-steps-flow">
                  <div className="op-step-box">
                    <span className="op-step-badge">SHORTEST PATH</span>
                    <p className="op-step-desc">BFS guarantees finding the shortest unweighted path because it explores by depth radius.</p>
                  </div>
                  <div className="op-step-box">
                    <span className="op-step-badge">FIFO INVARIANT</span>
                    <p className="op-step-desc">All nodes at depth <code>d</code> exit the queue before any node at depth <code>d + 1</code>.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* =========================================================
            SECTION 3: INTERACTIVE VISUALIZER PLAYGROUND
           ========================================================= */}
        <section id="operations" className="ds-section">
          <div className="ds-section-header">
            <span className="ds-section-tag">03 // INTERACTIVE VISUALIZER</span>
            <h3 className="ds-section-title">Live Queue Execution</h3>
            <p className="ds-section-subtitle">
              Interactive FIFO queue sandbox. Enqueue values to the rear, dequeue from the front, or inspect the head.
            </p>
          </div>

          <div className="ds-visualizer queue-visualizer">
            <div className="queue-container">
              <div className="queue-label front-label">Front</div>
              <div className="queue-track">
                {queue.length === 0 && <div className="queue-empty">Empty Queue</div>}
                {queue.map((val, idx) => (
                  <div
                    key={idx}
                    className={`queue-cell ${activeIndex === idx ? 'active' : ''}`}
                  >
                    {val}
                  </div>
                ))}
              </div>
              <div className="queue-label rear-label">Rear</div>
            </div>
          </div>

          <div className="ds-controls-box">
            <div className="inputs-row">
              <div className="input-group">
                <label>Value</label>
                <input
                  type="number"
                  value={valInput}
                  onChange={(e) => setValInput(e.target.value)}
                  disabled={isAnimating}
                  placeholder="e.g. 20"
                />
              </div>
            </div>
            <div className="buttons-row">
              <button onClick={handleEnqueue} disabled={isAnimating}>Enqueue</button>
              <button onClick={handleDequeue} disabled={isAnimating} className="btn-danger">Dequeue</button>
              <button onClick={handlePeek} disabled={isAnimating} className="btn-secondary">Peek</button>
              <button onClick={handleClear} disabled={isAnimating} className="btn-secondary">Clear</button>
            </div>
          </div>

          <div className="ds-log-box">
            {logs.map((log, i) => (
              <div key={i} className="log-entry">{log}</div>
            ))}
            <div ref={logEndRef} />
          </div>
        </section>

        {/* =========================================================
            SECTION 4: CODE IMPLEMENTATION
           ========================================================= */}
        <section id="code" className="ds-section">
          <div className="ds-section-header">
            <span className="ds-section-tag">04 // IMPLEMENTATION</span>
            <h3 className="ds-section-title">Circular Queue Implementation</h3>
            <p className="ds-section-subtitle">
              Circular Ring Buffer implementation preventing linear drift and ensuring constant time $O(1)$ operations.
            </p>
          </div>

          <div className="code-box">
            <div className="code-header-bar">
              <span className="code-lang-label">JAVASCRIPT / TYPESCRIPT</span>
              <span className="op-meta-pill">ES6 Class</span>
            </div>
            <pre className="code-content-pre">
{`class CircularQueue {
  constructor(capacity = 8) {
    this.capacity = capacity;
    this.buffer = new Array(capacity);
    this.front = 0;
    this.rear = -1;
    this.size = 0;
  }

  // O(1) Enqueue to rear
  enqueue(val) {
    if (this.isFull()) throw new Error("Queue Overflow");
    this.rear = (this.rear + 1) % this.capacity;
    this.buffer[this.rear] = val;
    this.size++;
  }

  // O(1) Dequeue from front
  dequeue() {
    if (this.isEmpty()) throw new Error("Queue Underflow");
    const item = this.buffer[this.front];
    this.buffer[this.front] = null;
    this.front = (this.front + 1) % this.capacity;
    this.size--;
    return item;
  }

  peek() {
    if (this.isEmpty()) return null;
    return this.buffer[this.front];
  }

  isEmpty() { return this.size === 0; }
  isFull() { return this.size === this.capacity; }
}`}
            </pre>
          </div>
        </section>

        {/* =========================================================
            SECTION 5: COMPLEXITY ANALYSIS
           ========================================================= */}
        <section id="complexity" className="ds-section">
          <div className="ds-section-header">
            <span className="ds-section-tag">05 // COMPLEXITY &amp; TRADE-OFFS</span>
            <h3 className="ds-section-title">Big-O Performance Summary</h3>
            <p className="ds-section-subtitle">
              Time and space performance breakdown for Circular Queue and Linked List backed Queues.
            </p>
          </div>

          <div className="complexity-table-box">
            <table className="complexity-table">
              <thead>
                <tr>
                  <th>OPERATION</th>
                  <th>CIRCULAR BUFFER</th>
                  <th>LINKED LIST QUEUE</th>
                  <th>NAIVE ARRAY SHIFT</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Enqueue(x)</strong></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                </tr>
                <tr>
                  <td><strong>Dequeue()</strong></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                  <td><span className="comp-badge slow">O(n) [Shifting]</span></td>
                </tr>
                <tr>
                  <td><strong>Front() / Peek()</strong></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                </tr>
                <tr>
                  <td><strong>Space Complexity</strong></td>
                  <td><span className="comp-badge fast">O(capacity)</span></td>
                  <td><span className="comp-badge med">O(n) + Pointers</span></td>
                  <td><span className="comp-badge fast">O(n)</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Mark as Done */}
        <div className="ds-done-wrapper">
          <MarkAsDoneButton topicId="queue" topicName="Queue" />
        </div>
      </main>

      {/* Right Side Navigator Column */}
      <aside className="ds-sidebar-column">
        <DSNavigator sections={SECTIONS} title="QUEUE NAVIGATION" />
      </aside>
    </div>
  );
}
