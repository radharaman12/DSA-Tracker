import { useState, useRef, useEffect } from 'react';
import MarkAsDoneButton from '../components/MarkAsDoneButton';
import DSNavigator from '../components/DSNavigator';
import './ArrayPage.css';
import './DSCommon.css';

const CAPACITY = 10;
const DEFAULT_ARRAY = [15, 28, 32, 45, 50, null, null, null, null, null];

const SECTIONS = [
  { id: 'theory', label: 'Theory & Architecture', icon: '📖' },
  { id: 'practical', label: 'Practical Operations', icon: '⚙️', badge: 'Visuals' },
  { id: 'operations', label: 'Interactive Visualizer', icon: '🎮', badge: 'Live' },
  { id: 'code', label: 'Code Implementation', icon: '💻' },
  { id: 'complexity', label: 'Complexity & Trade-offs', icon: '⏱️' },
];

export default function ArrayPage() {
  const [array, setArray] = useState([...DEFAULT_ARRAY]);
  const [size, setSize] = useState(5);
  const [valInput, setValInput] = useState('');
  const [idxInput, setIdxInput] = useState('');
  const [logs, setLogs] = useState(['Welcome! Select an operation to visualize.']);
  const [activeIndices, setActiveIndices] = useState([]);
  const [isAnimating, setIsAnimating] = useState(false);

  // Practical operations active tab state
  const [activePracticalOp, setActivePracticalOp] = useState('resizing');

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
    if (size >= CAPACITY) {
      setLogs(['Error: Array is full (Capacity is 10). Cannot insert.']);
      return;
    }
    if (idx < 0 || idx > size) {
      setLogs([`Error: Index out of bounds (0 to ${size}).`]);
      return;
    }

    setIsAnimating(true);
    setLogs([`--- Starting Insertion of ${val} at index ${idx} ---`]);
    addLog(`Initial check: Array size is ${size}, Capacity is ${CAPACITY}. We have space.`);
    await sleep(800);

    let newArray = [...array];

    if (idx < size) {
      addLog(`Need to insert at index ${idx}. Shifting elements to the right to make space...`);
    }

    for (let i = size; i > idx; i--) {
      setActiveIndices([i, i - 1]);
      addLog(`Step: Shifting element [${newArray[i - 1]}] from index ${i - 1} right to index ${i}.`);
      newArray[i] = newArray[i - 1];
      setArray([...newArray]);
      await sleep(1000);
    }

    setActiveIndices([idx]);
    addLog(`Step: Space cleared. Inserting value [${val}] at index ${idx}.`);
    newArray[idx] = val;
    setArray([...newArray]);
    setSize((s) => s + 1);
    await sleep(1000);

    setActiveIndices([]);
    addLog(`--- Successfully inserted ${val}. New size is ${size + 1} ---`);
    setIsAnimating(false);
  };

  const handleDelete = async () => {
    const idx = parseInt(idxInput);
    if (isNaN(idx)) {
      setLogs(['Error: Please enter a valid Index.']);
      return;
    }
    if (size === 0) {
      setLogs(['Error: Array is already empty.']);
      return;
    }
    if (idx < 0 || idx >= size) {
      setLogs([`Error: Index out of bounds (0 to ${size - 1}).`]);
      return;
    }

    setIsAnimating(true);
    setLogs([`--- Starting Deletion of element at index ${idx} ---`]);
    setActiveIndices([idx]);
    addLog(`Target identified: Element [${array[idx]}] at index ${idx}.`);
    await sleep(800);

    let newArray = [...array];

    if (idx < size - 1) {
      addLog(`Need to fill the gap. Shifting subsequent elements to the left...`);
    }

    for (let i = idx; i < size - 1; i++) {
      setActiveIndices([i, i + 1]);
      addLog(`Step: Shifting element [${newArray[i + 1]}] from index ${i + 1} left to index ${i}.`);
      newArray[i] = newArray[i + 1];
      setArray([...newArray]);
      await sleep(1000);
    }

    setActiveIndices([size - 1]);
    addLog(`Step: Clearing the leftover duplicate element at the end (index ${size - 1}).`);
    newArray[size - 1] = null;
    setArray([...newArray]);
    setSize((s) => s - 1);
    await sleep(1000);

    setActiveIndices([]);
    addLog(`--- Successfully deleted element. New size is ${size - 1} ---`);
    setIsAnimating(false);
  };

  const handleUpdate = async () => {
    const idx = parseInt(idxInput);
    const val = parseInt(valInput);
    if (isNaN(idx) || isNaN(val)) {
      setLogs(['Error: Please enter valid Value and Index.']);
      return;
    }
    if (idx < 0 || idx >= size) {
      setLogs([`Error: Index out of bounds (0 to ${size - 1}).`]);
      return;
    }

    setIsAnimating(true);
    setLogs([`--- Starting Update of index ${idx} ---`]);
    setActiveIndices([idx]);
    addLog(`Accessing index ${idx}. Current value is [${array[idx]}].`);
    await sleep(1000);

    let newArray = [...array];
    addLog(`Step: Replacing [${newArray[idx]}] with new value [${val}].`);
    newArray[idx] = val;
    setArray([...newArray]);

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
    setLogs([`--- Starting Linear Search for value ${val} ---`]);
    addLog(`Traversing array from index 0 to ${size - 1}...`);
    await sleep(800);

    for (let i = 0; i < size; i++) {
      setActiveIndices([i]);
      addLog(`Checking index ${i}: Is [${array[i]}] == ${val}?`);
      await sleep(1000);

      if (array[i] === val) {
        addLog(`Match found! Element [${val}] is located at index ${i}.`);
        addLog(`--- Search Successful ---`);
        setIsAnimating(false);
        return;
      } else {
        addLog(`No match. Continuing to next element.`);
      }
    }

    setActiveIndices([]);
    addLog(`Reached end of array. Element [${val}] was not found.`);
    addLog(`--- Search Failed ---`);
    setIsAnimating(false);
  };

  const handleReset = () => {
    setArray([...DEFAULT_ARRAY]);
    setSize(5);
    setLogs(['Array reset to default state.']);
    setActiveIndices([]);
    setValInput('');
    setIdxInput('');
  };

  return (
    <div className="ds-layout-wrapper">
      {/* Main Content Column */}
      <main className="ds-main-content">
        {/* Header */}
        <header className="array-header">
          <h2>Array Operations</h2>
          <p>Explore internal contiguous memory layout, practical system operations, and live interactive execution.</p>
        </header>

        {/* =========================================================
            SECTION 1: THEORY & ARCHITECTURE
           ========================================================= */}
        <section id="theory" className="ds-section">
          <div className="ds-section-header">
            <span className="ds-section-tag">01 // THEORY & ARCHITECTURE</span>
            <h3 className="ds-section-title">Contiguous Memory &amp; Index Arithmetic</h3>
            <p className="ds-section-subtitle">
              An array allocates a contiguous block of physical RAM. Every element resides at an exact byte address calculated via direct pointer arithmetic.
            </p>
          </div>

          <div className="theory-grid">
            <div className="theory-card">
              <div className="theory-card-header">
                <span className="theory-icon">⚡</span>
                <h4>O(1) Random Access</h4>
              </div>
              <p>
                Memory hardware retrieves any element instantly using the formula:
                <br />
                <code>Address(A[i]) = Base_Address + (i × sizeof(type))</code>
              </p>
              <div className="theory-card-footer">Zero traversal required</div>
            </div>

            <div className="theory-card">
              <div className="theory-card-header">
                <span className="theory-icon">📦</span>
                <h4>L1/L2 Cache Locality</h4>
              </div>
              <p>
                Because array elements are stored adjacent in RAM, loading one item pulls neighboring items into the CPU L1 cache line (Spatial Locality).
              </p>
              <div className="theory-card-footer">Highest CPU cache hit rate</div>
            </div>

            <div className="theory-card">
              <div className="theory-card-header">
                <span className="theory-icon">⚠️</span>
                <h4>O(n) Shift Overhead</h4>
              </div>
              <p>
                Inserting or deleting anywhere except the end requires shifting all downstream elements in memory to maintain order and continuity.
              </p>
              <div className="theory-card-footer">Worst-case at index 0</div>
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
              Interactive visual deep-dives into real-world production array mechanisms: dynamic memory resizing, sliding windows, and memory shifts.
            </p>
          </div>

          <div className="practical-ops-container">
            {/* Tabs for Practical Ops */}
            <div className="ops-tabs-nav">
              <button
                className={`ops-tab-btn ${activePracticalOp === 'resizing' ? 'active' : ''}`}
                onClick={() => setActivePracticalOp('resizing')}
                type="button"
              >
                <span className="ops-tab-num">OP 1</span>
                <span>Dynamic Resizing (Doubling)</span>
              </button>

              <button
                className={`ops-tab-btn ${activePracticalOp === 'sliding' ? 'active' : ''}`}
                onClick={() => setActivePracticalOp('sliding')}
                type="button"
              >
                <span className="ops-tab-num">OP 2</span>
                <span>Sliding Window Pattern</span>
              </button>

              <button
                className={`ops-tab-btn ${activePracticalOp === 'shifting' ? 'active' : ''}`}
                onClick={() => setActivePracticalOp('shifting')}
                type="button"
              >
                <span className="ops-tab-num">OP 3</span>
                <span>In-Place Memory Shifting</span>
              </button>
            </div>

            {/* Practical Op 1: Resizing Visual */}
            {activePracticalOp === 'resizing' && (
              <div className="op-visual-card">
                <div className="op-header-row">
                  <div className="op-info-col">
                    <h3>Dynamic Array Resizing (Geometric Growth)</h3>
                    <p>
                      When a dynamic array (like <code>std::vector</code> or <code>ArrayList</code>) exhausts its capacity, it allocates a new buffer of <strong>2× size</strong>, copies all existing items, and frees the old block.
                    </p>
                  </div>
                  <span className="op-meta-pill">Amortized O(1) Push</span>
                </div>

                <div className="op-stage-canvas">
                  {/* Step A: Old Capacity */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--mono)', fontSize: '0.78rem', color: '#94a3b8' }}>
                      <span>OLD BUFFER [Capacity: 4 / FULL]</span>
                      <span style={{ color: '#f43f5e' }}>Capacity Exhausted</span>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {[15, 28, 32, 45].map((val, i) => (
                        <div key={i} style={{ flex: 1, padding: '10px', background: 'rgba(244, 63, 94, 0.15)', border: '1px solid #f43f5e', borderRadius: '6px', textAlign: 'center', fontFamily: 'var(--mono)', color: '#fff', fontWeight: 'bold' }}>
                          {val}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ color: '#00e699', fontSize: '1.2rem', fontFamily: 'var(--mono)' }}>
                    ⬇ <span>Allocate New 2× Buffer in RAM (Capacity: 8)</span> ⬇
                  </div>

                  {/* Step B: New Doubled Capacity */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--mono)', fontSize: '0.78rem', color: '#94a3b8' }}>
                      <span>NEW BUFFER [Capacity: 8]</span>
                      <span style={{ color: '#00e699' }}>Copied &amp; Appended 50</span>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {[15, 28, 32, 45].map((val, i) => (
                        <div key={i} style={{ flex: 1, padding: '10px', background: 'rgba(56, 189, 248, 0.15)', border: '1px solid #38bdf8', borderRadius: '6px', textAlign: 'center', fontFamily: 'var(--mono)', color: '#38bdf8', fontWeight: 'bold' }}>
                          {val}
                        </div>
                      ))}
                      <div style={{ flex: 1, padding: '10px', background: 'rgba(0, 230, 153, 0.25)', border: '1px solid #00e699', borderRadius: '6px', textAlign: 'center', fontFamily: 'var(--mono)', color: '#00e699', fontWeight: 'bold', boxShadow: '0 0 10px rgba(0,230,153,0.4)' }}>
                        50 ★
                      </div>
                      {[null, null, null].map((_, i) => (
                        <div key={i} style={{ flex: 1, padding: '10px', background: '#ffffff', border: '1px dashed #cbd5e1', borderRadius: '6px', textAlign: 'center', fontFamily: 'var(--mono)', color: '#64748b' }}>
                          null
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="op-steps-flow">
                  <div className="op-step-box">
                    <span className="op-step-badge">STEP 1</span>
                    <p className="op-step-desc">Threshold check: <code>size == capacity</code> triggers re-allocation.</p>
                  </div>
                  <div className="op-step-box">
                    <span className="op-step-badge">STEP 2</span>
                    <p className="op-step-desc">OS allocates continuous chunk of size <code>capacity * 2</code>.</p>
                  </div>
                  <div className="op-step-box">
                    <span className="op-step-badge">STEP 3</span>
                    <p className="op-step-desc">Elements copied via <code>memmove</code>; old pointer deallocated.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Practical Op 2: Sliding Window Visual */}
            {activePracticalOp === 'sliding' && (
              <div className="op-visual-card">
                <div className="op-header-row">
                  <div className="op-info-col">
                    <h3>Sliding Window Optimization</h3>
                    <p>
                      Replaces redundant $O(n \times k)$ nested loops with $O(n)$ linear traversal by maintaining running sum: subtract the left exiting element and add the new right entering element.
                    </p>
                  </div>
                  <span className="op-meta-pill">O(n) Linear Time</span>
                </div>

                <div className="op-stage-canvas">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%', alignItems: 'center' }}>
                    <div style={{ fontFamily: 'var(--mono)', fontSize: '0.85rem', color: '#0f172a' }}>
                      Window Size <span style={{ color: '#059669', fontWeight: 'bold' }}>K = 3</span> &bull; Current Subarray Sum:{' '}
                      <span style={{ color: '#d97706', fontWeight: 'bold' }}>45 + 50 + 20 = 115</span>
                    </div>

                    <div style={{ display: 'flex', gap: '10px', width: '100%', justifyContent: 'center' }}>
                      <div style={{ padding: '12px 16px', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', color: '#64748b', fontFamily: 'var(--mono)' }}>
                        [15]
                        <div style={{ fontSize: '0.65rem', color: '#64748b' }}>idx 0</div>
                      </div>
                      <div style={{ padding: '12px 16px', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', color: '#64748b', fontFamily: 'var(--mono)' }}>
                        [28]
                        <div style={{ fontSize: '0.65rem', color: '#64748b' }}>idx 1</div>
                      </div>

                      {/* Active Window */}
                      <div style={{ padding: '12px 16px', background: 'rgba(5, 150, 105, 0.1)', border: '2px solid #059669', borderRadius: '8px', color: '#059669', fontFamily: 'var(--mono)', fontWeight: 'bold', position: 'relative' }}>
                        [45]
                        <div style={{ fontSize: '0.65rem', color: '#059669' }}>LEFT [idx 2]</div>
                      </div>
                      <div style={{ padding: '12px 16px', background: 'rgba(5, 150, 105, 0.1)', border: '2px solid #059669', borderRadius: '8px', color: '#059669', fontFamily: 'var(--mono)', fontWeight: 'bold' }}>
                        [50]
                        <div style={{ fontSize: '0.65rem', color: '#059669' }}>idx 3</div>
                      </div>
                      <div style={{ padding: '12px 16px', background: 'rgba(5, 150, 105, 0.1)', border: '2px solid #059669', borderRadius: '8px', color: '#059669', fontFamily: 'var(--mono)', fontWeight: 'bold' }}>
                        [20]
                        <div style={{ fontSize: '0.65rem', color: '#059669' }}>RIGHT [idx 4]</div>
                      </div>

                      <div style={{ padding: '12px 16px', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', color: '#64748b', fontFamily: 'var(--mono)' }}>
                        [80]
                        <div style={{ fontSize: '0.65rem', color: '#64748b' }}>idx 5</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="op-steps-flow">
                  <div className="op-step-box">
                    <span className="op-step-badge">NEXT STEP</span>
                    <p className="op-step-desc">Slide window right: <code>sum = sum - arr[2] + arr[5]</code>.</p>
                  </div>
                  <div className="op-step-box">
                    <span className="op-step-badge">APPLICATIONS</span>
                    <p className="op-step-desc">Real-time telemetry, network bandwidth averaging, longest substring.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Practical Op 3: In-Place Shifting Visual */}
            {activePracticalOp === 'shifting' && (
              <div className="op-visual-card">
                <div className="op-header-row">
                  <div className="op-info-col">
                    <h3>In-Place Element Shifting</h3>
                    <p>
                      Because physical memory has no gaps, inserting at index <code>k</code> requires shifting elements <code>k..size-1</code> backward in reverse order to avoid overwriting neighbors.
                    </p>
                  </div>
                  <span className="op-meta-pill">O(n - k) Operations</span>
                </div>

                <div className="op-stage-canvas">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%', alignItems: 'center' }}>
                    <div style={{ fontFamily: 'var(--mono)', fontSize: '0.8rem', color: '#0284c7' }}>
                      Inserting at Index 2: Elements shift 1 slot to the right ➔
                    </div>
                    <div style={{ display: 'flex', gap: '10px', width: '100%', justifyContent: 'center' }}>
                      <div style={{ padding: '10px', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', fontFamily: 'var(--mono)', color: '#0f172a' }}>[15] (Stay)</div>
                      <div style={{ padding: '10px', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', fontFamily: 'var(--mono)', color: '#0f172a' }}>[28] (Stay)</div>
                      <div style={{ padding: '10px', background: 'rgba(5, 150, 105, 0.15)', border: '1px dashed #059669', borderRadius: '6px', fontFamily: 'var(--mono)', color: '#059669', fontWeight: 'bold' }}>[NEW VAL]</div>
                      <div style={{ padding: '10px', background: 'rgba(217, 119, 6, 0.12)', border: '1px solid #d97706', borderRadius: '6px', fontFamily: 'var(--mono)', color: '#d97706' }}>[32] ➔</div>
                      <div style={{ padding: '10px', background: 'rgba(217, 119, 6, 0.12)', border: '1px solid #d97706', borderRadius: '6px', fontFamily: 'var(--mono)', color: '#d97706' }}>[45] ➔</div>
                      <div style={{ padding: '10px', background: 'rgba(217, 119, 6, 0.12)', border: '1px solid #d97706', borderRadius: '6px', fontFamily: 'var(--mono)', color: '#d97706' }}>[50] ➔</div>
                    </div>
                  </div>
                </div>

                <div className="op-steps-flow">
                  <div className="op-step-box">
                    <span className="op-step-badge">REVERSE TRAVERSAL</span>
                    <p className="op-step-desc">Must iterate backwards from <code>i = size</code> down to <code>idx + 1</code>.</p>
                  </div>
                  <div className="op-step-box">
                    <span className="op-step-badge">DELETION OPPOSITE</span>
                    <p className="op-step-desc">Deletion shifts forward from <code>idx</code> to <code>size - 2</code>.</p>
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
            <h3 className="ds-section-title">Live Array Execution</h3>
            <p className="ds-section-subtitle">
              Execute real-time operations on the fixed-capacity array. Watch shifting animations and memory state change step by step.
            </p>
          </div>

          <div className="array-visualizer">
            {array.map((val, i) => (
              <div
                key={i}
                className={`array-cell ${activeIndices.includes(i) ? 'active' : ''} ${i >= size ? 'empty' : ''}`}
              >
                <div className="array-val">{val !== null ? val : 'null'}</div>
                <div className="array-idx">{i}</div>
              </div>
            ))}
          </div>

          <div className="array-controls-box">
            <div className="inputs-row">
              <div className="input-group">
                <label>Value</label>
                <input
                  type="number"
                  value={valInput}
                  onChange={(e) => setValInput(e.target.value)}
                  disabled={isAnimating}
                  placeholder="e.g. 42"
                />
              </div>
              <div className="input-group">
                <label>Index</label>
                <input
                  type="number"
                  value={idxInput}
                  onChange={(e) => setIdxInput(e.target.value)}
                  disabled={isAnimating}
                  placeholder="0-9"
                />
              </div>
            </div>

            <div className="buttons-row">
              <button onClick={handleSearch} disabled={isAnimating}>Search (by Value)</button>
              <button onClick={handleInsert} disabled={isAnimating}>Insert</button>
              <button onClick={handleUpdate} disabled={isAnimating}>Update</button>
              <button onClick={handleDelete} disabled={isAnimating} className="btn-danger">Delete (by Index)</button>
              <button onClick={handleReset} disabled={isAnimating} className="btn-secondary">Reset</button>
            </div>
          </div>

          <div className="array-log-box">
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
            <h3 className="ds-section-title">Clean Production Implementation</h3>
            <p className="ds-section-subtitle">
              Standard dynamic array class structure implementing automatic growth and shifting routines.
            </p>
          </div>

          <div className="code-box">
            <div className="code-header-bar">
              <span className="code-lang-label">JAVASCRIPT / TYPESCRIPT</span>
              <span className="op-meta-pill">ES6 Class</span>
            </div>
            <pre className="code-content-pre">
{`class DynamicArray {
  constructor(initialCapacity = 4) {
    this.capacity = initialCapacity;
    this.size = 0;
    this.data = new Array(this.capacity);
  }

  // O(1) Amortized Append
  push(val) {
    if (this.size === this.capacity) {
      this._resize(this.capacity * 2);
    }
    this.data[this.size++] = val;
  }

  // O(n) Insertion at index with right-shift
  insert(index, val) {
    if (index < 0 || index > this.size) throw new Error("Index out of bounds");
    if (this.size === this.capacity) this._resize(this.capacity * 2);

    for (let i = this.size; i > index; i--) {
      this.data[i] = this.data[i - 1]; // Shift right
    }
    this.data[index] = val;
    this.size++;
  }

  // O(n) Deletion at index with left-shift
  delete(index) {
    if (index < 0 || index >= this.size) throw new Error("Index out of bounds");
    const removed = this.data[index];

    for (let i = index; i < this.size - 1; i++) {
      this.data[i] = this.data[i + 1]; // Shift left
    }
    this.data[--this.size] = null;
    return removed;
  }

  _resize(newCapacity) {
    const newBuffer = new Array(newCapacity);
    for (let i = 0; i < this.size; i++) newBuffer[i] = this.data[i];
    this.data = newBuffer;
    this.capacity = newCapacity;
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
            <h3 className="ds-section-title">Big-O Performance Summary</h3>
            <p className="ds-section-subtitle">
              Theoretical and practical time &amp; space complexities across all standard operations.
            </p>
          </div>

          <div className="complexity-table-box">
            <table className="complexity-table">
              <thead>
                <tr>
                  <th>OPERATION</th>
                  <th>BEST CASE</th>
                  <th>AVERAGE CASE</th>
                  <th>WORST CASE</th>
                  <th>SPACE COMPLEXITY</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Access (Index Lookup)</strong></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                </tr>
                <tr>
                  <td><strong>Append (at End)</strong></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                  <td><span className="comp-badge fast">O(1) [Amortized]</span></td>
                  <td><span className="comp-badge slow">O(n) [When resizing]</span></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                </tr>
                <tr>
                  <td><strong>Insert (Arbitrary Index)</strong></td>
                  <td><span className="comp-badge fast">O(1) [at end]</span></td>
                  <td><span className="comp-badge med">O(n)</span></td>
                  <td><span className="comp-badge slow">O(n) [at index 0]</span></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                </tr>
                <tr>
                  <td><strong>Delete (Arbitrary Index)</strong></td>
                  <td><span className="comp-badge fast">O(1) [at end]</span></td>
                  <td><span className="comp-badge med">O(n)</span></td>
                  <td><span className="comp-badge slow">O(n) [at index 0]</span></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                </tr>
                <tr>
                  <td><strong>Linear Search</strong></td>
                  <td><span className="comp-badge fast">O(1) [first item]</span></td>
                  <td><span className="comp-badge med">O(n)</span></td>
                  <td><span className="comp-badge slow">O(n) [item missing]</span></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Mark as Done */}
        <div className="ds-done-wrapper">
          <MarkAsDoneButton topicId="array" topicName="Array" />
        </div>
      </main>

      {/* Right Side Navigator Column */}
      <aside className="ds-sidebar-column">
        <DSNavigator sections={SECTIONS} title="ARRAY NAVIGATION" />
      </aside>
    </div>
  );
}
