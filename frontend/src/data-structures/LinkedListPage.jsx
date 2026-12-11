import { useState, useRef, useEffect } from 'react';
import MarkAsDoneButton from '../components/MarkAsDoneButton';
import DSNavigator from '../components/DSNavigator';
import './LinkedListPage.css';
import './DSCommon.css';

const MAX_NODES = 8;
const DEFAULT_LIST = [
  { id: '1', val: 10 },
  { id: '2', val: 20 },
  { id: '3', val: 30 },
  { id: '4', val: 40 },
];

const SECTIONS = [
  { id: 'theory', label: 'Theory & Node Model', icon: '📖' },
  { id: 'practical', label: 'Practical Operations', icon: '⚙️', badge: 'Visuals' },
  { id: 'operations', label: 'Interactive Visualizer', icon: '🎮', badge: 'Live' },
  { id: 'code', label: 'Code Implementation', icon: '💻' },
  { id: 'complexity', label: 'Complexity & Trade-offs', icon: '⏱️' },
];

export default function LinkedListPage() {
  const [list, setList] = useState([...DEFAULT_LIST]);
  const [valInput, setValInput] = useState('');
  const [idxInput, setIdxInput] = useState('');
  const [logs, setLogs] = useState(['Welcome! Select a Linked List operation.']);
  const [activeIndices, setActiveIndices] = useState([]);
  const [isAnimating, setIsAnimating] = useState(false);

  // Practical operations tab state
  const [activePracticalOp, setActivePracticalOp] = useState('reversal');

  const logEndRef = useRef(null);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const addLog = (msg) => setLogs((prev) => [...prev, msg]);
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const handleInsert = async () => {
    const idx = parseInt(idxInput);
    const val = parseInt(valInput);
    if (isNaN(idx) || isNaN(val)) {
      setLogs(['Error: Please enter valid Value and Index.']);
      return;
    }
    if (list.length >= MAX_NODES) {
      setLogs([`Error: List is full (Max ${MAX_NODES} nodes).`]);
      return;
    }
    if (idx < 0 || idx > list.length) {
      setLogs([`Error: Index out of bounds (0 to ${list.length}).`]);
      return;
    }

    setIsAnimating(true);
    setLogs([`--- Starting Insertion of ${val} at index ${idx} ---`]);
    addLog(`Creating new node with value [${val}] in heap memory...`);
    await sleep(1000);

    if (idx > 0) {
      addLog(`Traversing list from Head to find node at index ${idx - 1} (previous node)...`);
    }

    for (let i = 0; i < idx; i++) {
      setActiveIndices([i]);
      addLog(`Visiting node at index ${i}. (Value: ${list[i].val})`);
      await sleep(800);
    }

    setActiveIndices([idx]);
    if (idx === 0) {
      addLog(`Inserting at Head. New node points to current Head.`);
    } else if (idx === list.length) {
      addLog(`Inserting at Tail. Previous node points to new node. New node points to null.`);
    } else {
      addLog(`Inserting in middle. Previous node (index ${idx - 1}) points to new node. New node points to next node.`);
    }

    let newList = [...list];
    newList.splice(idx, 0, { id: Date.now().toString(), val });
    setList(newList);

    await sleep(1000);

    setActiveIndices([]);
    addLog(`--- Successfully inserted node. List size is now ${list.length + 1} ---`);
    setIsAnimating(false);
  };

  const handleDelete = async () => {
    const idx = parseInt(idxInput);
    if (isNaN(idx)) {
      setLogs(['Error: Please enter a valid Index.']);
      return;
    }
    if (list.length === 0) {
      setLogs(['Error: Linked List is already empty.']);
      return;
    }
    if (idx < 0 || idx >= list.length) {
      setLogs([`Error: Index out of bounds (0 to ${list.length - 1}).`]);
      return;
    }

    setIsAnimating(true);
    setLogs([`--- Starting Deletion of node at index ${idx} ---`]);
    addLog(`Traversing list from Head to find target node and its previous node...`);
    await sleep(800);

    for (let i = 0; i < idx; i++) {
      setActiveIndices([i]);
      addLog(`Visiting node at index ${i}.`);
      await sleep(800);
    }

    setActiveIndices([idx]);
    addLog(`Target node found: [${list[idx].val}] at index ${idx}.`);
    await sleep(1000);

    if (idx === 0) {
      addLog(`Deleting Head. Head pointer shifts to next node.`);
    } else if (idx === list.length - 1) {
      addLog(`Deleting Tail. Previous node pointer now points to null.`);
    } else {
      addLog(`Deleting middle node. Previous node's next pointer points directly to target's next node, bypassing it.`);
    }

    let newList = [...list];
    newList.splice(idx, 1);
    setList(newList);

    await sleep(800);
    setActiveIndices([]);
    addLog(`--- Successfully deleted node. List size is now ${list.length - 1} ---`);
    setIsAnimating(false);
  };

  const handleUpdate = async () => {
    const idx = parseInt(idxInput);
    const val = parseInt(valInput);
    if (isNaN(idx) || isNaN(val)) {
      setLogs(['Error: Please enter valid Value and Index.']);
      return;
    }
    if (idx < 0 || idx >= list.length) {
      setLogs([`Error: Index out of bounds (0 to ${list.length - 1}).`]);
      return;
    }

    setIsAnimating(true);
    setLogs([`--- Starting Update of index ${idx} ---`]);
    addLog(`Traversing from Head to index ${idx}...`);
    await sleep(800);

    for (let i = 0; i <= idx; i++) {
      setActiveIndices([i]);
      addLog(`Traversing: at index ${i} (Value: ${list[i].val})`);
      await sleep(800);
    }

    addLog(`Reached index ${idx}. Updating value from [${list[idx].val}] to [${val}].`);
    let newList = [...list];
    newList[idx].val = val;
    setList(newList);

    await sleep(1000);
    setActiveIndices([]);
    addLog(`--- Successfully updated index ${idx} ---`);
    setIsAnimating(false);
  };

  const handleSearch = async () => {
    const val = parseInt(valInput);
    if (isNaN(val)) {
      setLogs(['Error: Please enter a valid Value to search.']);
      return;
    }

    setIsAnimating(true);
    setLogs([`--- Starting Search for value ${val} ---`]);
    addLog(`Beginning traversal from Head node...`);
    await sleep(800);

    for (let i = 0; i < list.length; i++) {
      setActiveIndices([i]);
      addLog(`Checking node at index ${i}: Value [${list[i].val}].`);
      await sleep(1000);

      if (list[i].val === val) {
        addLog(`Match found! Node with value [${val}] exists at index ${i}.`);
        addLog(`--- Search Successful ---`);
        setIsAnimating(false);
        return;
      }
    }

    setActiveIndices([]);
    addLog(`Reached End (null). Value [${val}] was not found in the list.`);
    addLog(`--- Search Failed ---`);
    setIsAnimating(false);
  };

  const handleReset = () => {
    setList([...DEFAULT_LIST]);
    setLogs(['Linked List reset to default state.']);
    setActiveIndices([]);
    setValInput('');
    setIdxInput('');
  };

  return (
    <div className="ds-layout-wrapper">
      {/* Main Content Column */}
      <main className="ds-main-content">
        <header className="ll-header">
          <h2>Linked List Operations</h2>
          <p>Examine non-contiguous pointer structures, pointer rewiring algorithms, and live traversal execution.</p>
        </header>

        {/* =========================================================
            SECTION 1: THEORY & NODE MODEL
           ========================================================= */}
        <section id="theory" className="ds-section">
          <div className="ds-section-header">
            <span className="ds-section-tag">01 // THEORY &amp; NODE MODEL</span>
            <h3 className="ds-section-title">Dynamic Pointer-Chained Data Structure</h3>
            <p className="ds-section-subtitle">
              Unlike arrays, linked lists allocate memory individually for each node. Each node contains data plus a reference (pointer) to the subsequent node in memory.
            </p>
          </div>

          <div className="theory-grid">
            <div className="theory-card">
              <div className="theory-card-header">
                <span className="theory-icon">🔗</span>
                <h4>O(1) Head Insert &amp; Delete</h4>
              </div>
              <p>
                Pre-pending an element requires only allocating a node and reassigning the <code>head</code> pointer. No shifting of subsequent nodes is ever needed.
              </p>
              <div className="theory-card-footer">Instantaneous O(1) time</div>
            </div>

            <div className="theory-card">
              <div className="theory-card-header">
                <span className="theory-icon">🚶</span>
                <h4>O(n) Sequential Traversal</h4>
              </div>
              <p>
                Because nodes are scattered non-contiguously in heap memory, jumping directly to index <code>k</code> is impossible. You must follow pointers sequentially from <code>head</code>.
              </p>
              <div className="theory-card-footer">No random memory access</div>
            </div>

            <div className="theory-card">
              <div className="theory-card-header">
                <span className="theory-icon">💾</span>
                <h4>Pointer Memory Overhead</h4>
              </div>
              <p>
                On 64-bit architectures, every single node consumes an extra 8 bytes for its <code>next</code> pointer, reducing spatial cache locality relative to dense arrays.
              </p>
              <div className="theory-card-footer">8 bytes per node pointer</div>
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
              Visual breakdowns of fundamental linked list algorithms used throughout systems programming and interview problems.
            </p>
          </div>

          <div className="practical-ops-container">
            {/* Tabs for Practical Ops */}
            <div className="ops-tabs-nav">
              <button
                className={`ops-tab-btn ${activePracticalOp === 'reversal' ? 'active' : ''}`}
                onClick={() => setActivePracticalOp('reversal')}
                type="button"
              >
                <span className="ops-tab-num">OP 1</span>
                <span>In-Place Reversal (3 Pointers)</span>
              </button>

              <button
                className={`ops-tab-btn ${activePracticalOp === 'floyd' ? 'active' : ''}`}
                onClick={() => setActivePracticalOp('floyd')}
                type="button"
              >
                <span className="ops-tab-num">OP 2</span>
                <span>Floyd's Cycle Detection</span>
              </button>

              <button
                className={`ops-tab-btn ${activePracticalOp === 'lru' ? 'active' : ''}`}
                onClick={() => setActivePracticalOp('lru')}
                type="button"
              >
                <span className="ops-tab-num">OP 3</span>
                <span>LRU Cache Node Splicing</span>
              </button>
            </div>

            {/* Practical Op 1: Reversal */}
            {activePracticalOp === 'reversal' && (
              <div className="op-visual-card">
                <div className="op-header-row">
                  <div className="op-info-col">
                    <h3>In-Place Linked List Reversal (3-Pointer Method)</h3>
                    <p>
                      Reverses the direction of all pointers in a single $O(n)$ pass without allocating new nodes, using three auxiliary pointers: <code>prev</code>, <code>curr</code>, and <code>next</code>.
                    </p>
                  </div>
                  <span className="op-meta-pill">O(n) Time &bull; O(1) Space</span>
                </div>

                <div className="op-stage-canvas">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '14px', alignItems: 'center', fontFamily: 'var(--mono)', fontSize: '0.82rem' }}>
                      <span style={{ color: '#94a3b8' }}>prev: <strong style={{ color: '#00e699' }}>Node(10)</strong></span>
                      <span style={{ color: '#cbd5e1' }}>|</span>
                      <span style={{ color: '#94a3b8' }}>curr: <strong style={{ color: '#38bdf8' }}>Node(20)</strong></span>
                      <span style={{ color: '#cbd5e1' }}>|</span>
                      <span style={{ color: '#94a3b8' }}>next: <strong style={{ color: '#fbbf24' }}>Node(30)</strong></span>
                    </div>

                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
                      <div style={{ padding: '10px 14px', background: 'rgba(0, 230, 153, 0.15)', border: '1px solid #00e699', borderRadius: '8px', color: '#00e699', fontFamily: 'var(--mono)', textAlign: 'center' }}>
                        [10]
                        <div style={{ fontSize: '0.65rem' }}>&larr; points to NULL</div>
                      </div>

                      <div style={{ color: '#00e699', fontSize: '1.2rem', fontWeight: 'bold' }}>&larr;</div>

                      <div style={{ padding: '10px 14px', background: 'rgba(56, 189, 248, 0.2)', border: '2px solid #38bdf8', borderRadius: '8px', color: '#38bdf8', fontFamily: 'var(--mono)', textAlign: 'center', boxShadow: '0 0 12px rgba(56,189,248,0.3)' }}>
                        [20]
                        <div style={{ fontSize: '0.65rem', color: '#00e699' }}>rewired &larr; to prev</div>
                      </div>

                      <div style={{ color: '#64748b', fontSize: '1.2rem' }}>&rarr;</div>

                      <div style={{ padding: '10px 14px', background: 'rgba(251, 191, 36, 0.15)', border: '1px solid #fbbf24', borderRadius: '8px', color: '#fbbf24', fontFamily: 'var(--mono)', textAlign: 'center' }}>
                        [30]
                        <div style={{ fontSize: '0.65rem' }}>stored in next</div>
                      </div>

                      <div style={{ color: '#64748b', fontSize: '1.2rem' }}>&rarr;</div>

                      <div style={{ padding: '10px 14px', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', color: '#64748b', fontFamily: 'var(--mono)', textAlign: 'center' }}>
                        [40] &rarr; null
                      </div>
                    </div>
                  </div>
                </div>

                <div className="op-steps-flow">
                  <div className="op-step-box">
                    <span className="op-step-badge">STEP 1</span>
                    <p className="op-step-desc">Save successor: <code>next = curr.next</code>.</p>
                  </div>
                  <div className="op-step-box">
                    <span className="op-step-badge">STEP 2</span>
                    <p className="op-step-desc">Reverse link: <code>curr.next = prev</code>.</p>
                  </div>
                  <div className="op-step-box">
                    <span className="op-step-badge">STEP 3</span>
                    <p className="op-step-desc">Advance: <code>prev = curr; curr = next</code>.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Practical Op 2: Floyd's Cycle Detection */}
            {activePracticalOp === 'floyd' && (
              <div className="op-visual-card">
                <div className="op-header-row">
                  <div className="op-info-col">
                    <h3>Floyd's Cycle-Finding Algorithm (Tortoise &amp; Hare)</h3>
                    <p>
                      Detects circular loops in a linked list by advancing two pointers at different speeds: <strong>Slow (1 step)</strong> and <strong>Fast (2 steps)</strong>. If a cycle exists, they are guaranteed to meet.
                    </p>
                  </div>
                  <span className="op-meta-pill">O(n) Time &bull; O(1) Space</span>
                </div>

                <div className="op-stage-canvas">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '20px', fontFamily: 'var(--mono)', fontSize: '0.82rem' }}>
                      <span style={{ color: '#00e699' }}>🐢 Slow Pointer: 1x Speed</span>
                      <span style={{ color: '#38bdf8' }}>🐇 Fast Pointer: 2x Speed</span>
                    </div>

                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <div style={{ padding: '8px 12px', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', fontFamily: 'var(--mono)', color: '#0f172a' }}>[10]</div>
                      <span style={{ color: '#64748b' }}>&rarr;</span>
                      <div style={{ padding: '8px 12px', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', fontFamily: 'var(--mono)', color: '#0f172a' }}>[20]</div>
                      <span style={{ color: '#64748b' }}>&rarr;</span>
                      <div style={{ padding: '8px 12px', background: 'rgba(5, 150, 105, 0.15)', border: '2px solid #059669', borderRadius: '6px', fontFamily: 'var(--mono)', color: '#059669', fontWeight: 'bold' }}>
                        [30] ⚡ MEET
                      </div>
                      <span style={{ color: '#64748b' }}>&rarr;</span>
                      <div style={{ padding: '8px 12px', background: 'rgba(2, 132, 199, 0.1)', border: '1px solid #0284c7', borderRadius: '6px', fontFamily: 'var(--mono)', color: '#0284c7' }}>[40]</div>
                      <span style={{ color: '#ef4444', fontSize: '1rem' }}>⤹ Loop to [20]</span>
                    </div>
                  </div>
                </div>

                <div className="op-steps-flow">
                  <div className="op-step-box">
                    <span className="op-step-badge">CYCLE PROOF</span>
                    <p className="op-step-desc">Relative speed = 1 node/step. Distance between them decreases by 1 each iteration until collision.</p>
                  </div>
                  <div className="op-step-box">
                    <span className="op-step-badge">FIND START OF LOOP</span>
                    <p className="op-step-desc">Reset slow pointer to head; advance both 1 step at a time. They collide at loop entry.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Practical Op 3: LRU Cache */}
            {activePracticalOp === 'lru' && (
              <div className="op-visual-card">
                <div className="op-header-row">
                  <div className="op-info-col">
                    <h3>LRU Cache (Doubly Linked List + Hash Map)</h3>
                    <p>
                      Combines a Doubly Linked List for $O(1)$ node splicing with a Hash Map for $O(1)$ key lookup. Accessing any key unhooks its node and splices it immediately to the Head.
                    </p>
                  </div>
                  <span className="op-meta-pill">O(1) Get / Put</span>
                </div>

                <div className="op-stage-canvas">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%', alignItems: 'center' }}>
                    <div style={{ fontFamily: 'var(--mono)', fontSize: '0.8rem', color: '#94a3b8' }}>
                      Hash Map: <code>"user:42" ➔ Pointer to Node B</code>
                    </div>

                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
                      <span style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem', color: '#00e699', fontWeight: 'bold' }}>HEAD (MRU)</span>
                      <span style={{ color: '#64748b' }}>&harr;</span>
                      <div style={{ padding: '10px 14px', background: 'rgba(0, 230, 153, 0.2)', border: '2px solid #00e699', borderRadius: '8px', color: '#00e699', fontFamily: 'var(--mono)', fontWeight: 'bold', boxShadow: '0 0 10px rgba(0,230,153,0.3)' }}>
                        [Node B: 42] ★
                      </div>
                      <span style={{ color: '#64748b' }}>&harr;</span>
                      <div style={{ padding: '10px 14px', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', color: '#0f172a', fontFamily: 'var(--mono)' }}>
                        [Node A: 10]
                      </div>
                      <span style={{ color: '#64748b' }}>&harr;</span>
                      <div style={{ padding: '10px 14px', background: 'rgba(244, 63, 94, 0.15)', border: '1px solid #f43f5e', borderRadius: '8px', color: '#f43f5e', fontFamily: 'var(--mono)' }}>
                        [Node C: 5]
                      </div>
                      <span style={{ color: '#64748b' }}>&harr;</span>
                      <span style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem', color: '#f43f5e', fontWeight: 'bold' }}>TAIL (LRU Evict)</span>
                    </div>
                  </div>
                </div>

                <div className="op-steps-flow">
                  <div className="op-step-box">
                    <span className="op-step-badge">NODE UNLINKING</span>
                    <p className="op-step-desc"><code>node.prev.next = node.next; node.next.prev = node.prev</code> in $O(1)$.</p>
                  </div>
                  <div className="op-step-box">
                    <span className="op-step-badge">EVICTION</span>
                    <p className="op-step-desc">When capacity full, delete tail node and remove its key from HashMap in $O(1)$.</p>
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
            <h3 className="ds-section-title">Live Linked List Execution</h3>
            <p className="ds-section-subtitle">
              Interactive pointer manipulation sandbox. Perform dynamic insertions, deletions, searches, and value updates.
            </p>
          </div>

          <div className="ll-visualizer">
            <div className="ll-head-label">Head</div>

            {list.map((node, i) => (
              <div key={node.id} className="ll-node-wrapper">
                <div className={`ll-node ${activeIndices.includes(i) ? 'active' : ''}`}>
                  <div className="ll-val">{node.val}</div>
                  <div className="ll-ptr">
                    <div className="ll-ptr-dot"></div>
                  </div>
                </div>

                <div className="ll-arrow">➔</div>
              </div>
            ))}

            <div className="ll-null-node">null</div>
          </div>

          <div className="ll-controls-box">
            <div className="inputs-row">
              <div className="input-group">
                <label>Value</label>
                <input
                  type="number"
                  value={valInput}
                  onChange={(e) => setValInput(e.target.value)}
                  disabled={isAnimating}
                  placeholder="e.g. 99"
                />
              </div>
              <div className="input-group">
                <label>Index</label>
                <input
                  type="number"
                  value={idxInput}
                  onChange={(e) => setIdxInput(e.target.value)}
                  disabled={isAnimating}
                  placeholder="0-7"
                />
              </div>
            </div>

            <div className="buttons-row">
              <button onClick={handleSearch} disabled={isAnimating}>Search (by Val)</button>
              <button onClick={handleInsert} disabled={isAnimating}>Insert</button>
              <button onClick={handleUpdate} disabled={isAnimating}>Update</button>
              <button onClick={handleDelete} disabled={isAnimating} className="btn-danger">Delete (by Idx)</button>
              <button onClick={handleReset} disabled={isAnimating} className="btn-secondary">Reset</button>
            </div>
          </div>

          <div className="ll-log-box">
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
            <h3 className="ds-section-title">Standard Singly Linked List Implementation</h3>
            <p className="ds-section-subtitle">
              Production-grade Node and LinkedList classes with traversal, insert, delete, and in-place reversal methods.
            </p>
          </div>

          <div className="code-box">
            <div className="code-header-bar">
              <span className="code-lang-label">JAVASCRIPT / TYPESCRIPT</span>
              <span className="op-meta-pill">ES6 Class</span>
            </div>
            <pre className="code-content-pre">
{`class ListNode {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

class SinglyLinkedList {
  constructor() {
    this.head = null;
    this.size = 0;
  }

  // O(1) Prepend to head
  insertAtHead(val) {
    const newNode = new ListNode(val, this.head);
    this.head = newNode;
    this.size++;
  }

  // O(n) Insertion at index k
  insertAt(index, val) {
    if (index < 0 || index > this.size) return false;
    if (index === 0) return this.insertAtHead(val);

    let prev = this.head;
    for (let i = 0; i < index - 1; i++) prev = prev.next;

    const newNode = new ListNode(val, prev.next);
    prev.next = newNode;
    this.size++;
  }

  // O(1) In-Place List Reversal
  reverse() {
    let prev = null;
    let curr = this.head;
    while (curr) {
      const next = curr.next;
      curr.next = prev;
      prev = curr;
      curr = next;
    }
    this.head = prev;
  }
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
            <h3 className="ds-section-title">Complexity vs Arrays Comparison</h3>
            <p className="ds-section-subtitle">
              Evaluating the structural trade-offs between dynamic contiguous arrays and heap-allocated linked lists.
            </p>
          </div>

          <div className="complexity-table-box">
            <table className="complexity-table">
              <thead>
                <tr>
                  <th>OPERATION</th>
                  <th>LINKED LIST TIME</th>
                  <th>ARRAY TIME</th>
                  <th>NOTES</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Access (Index Lookup)</strong></td>
                  <td><span className="comp-badge slow">O(n)</span></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                  <td>Array uses index math; Linked list must traverse pointers.</td>
                </tr>
                <tr>
                  <td><strong>Insert / Delete at Head</strong></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                  <td><span className="comp-badge slow">O(n)</span></td>
                  <td>Linked list updates head pointer; array shifts entire buffer.</td>
                </tr>
                <tr>
                  <td><strong>Insert at Known Node</strong></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                  <td><span className="comp-badge med">O(n)</span></td>
                  <td>Rewiring pointers takes constant time.</td>
                </tr>
                <tr>
                  <td><strong>Search (by Value)</strong></td>
                  <td><span className="comp-badge med">O(n)</span></td>
                  <td><span className="comp-badge med">O(n)</span></td>
                  <td>Both require linear search without indexing or sorted order.</td>
                </tr>
                <tr>
                  <td><strong>Memory Overhead</strong></td>
                  <td><span className="comp-badge med">O(n) + Pointers</span></td>
                  <td><span className="comp-badge fast">O(n) dense</span></td>
                  <td>Every node requires an extra 8 bytes for 64-bit address pointer.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Mark as Done */}
        <div className="ds-done-wrapper">
          <MarkAsDoneButton topicId="linkedlist" topicName="LinkedList" />
        </div>
      </main>

      {/* Right Side Navigator Column */}
      <aside className="ds-sidebar-column">
        <DSNavigator sections={SECTIONS} title="LINKED LIST NAV" />
      </aside>
    </div>
  );
}
