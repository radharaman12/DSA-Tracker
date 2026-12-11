import { useState, useRef, useEffect } from 'react';
import MarkAsDoneButton from '../components/MarkAsDoneButton';
import DSNavigator from '../components/DSNavigator';
import './StackPage.css';
import './DSCommon.css';

const MAX_SIZE = 8;

const SECTIONS = [
  { id: 'theory', label: 'Theory & LIFO Model', icon: '📖' },
  { id: 'practical', label: 'Practical Operations', icon: '⚙️', badge: 'Visuals' },
  { id: 'operations', label: 'Interactive Visualizer', icon: '🎮', badge: 'Live' },
  { id: 'code', label: 'Code Implementation', icon: '💻' },
  { id: 'complexity', label: 'Complexity Analysis', icon: '⏱️' },
];

export default function StackPage() {
  const [stack, setStack] = useState([10, 20, 30]);
  const [valInput, setValInput] = useState('');
  const [logs, setLogs] = useState(['Welcome! Select a Stack operation.']);
  const [activeIndex, setActiveIndex] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  // Practical operations tab state
  const [activePracticalOp, setActivePracticalOp] = useState('parentheses');

  const logEndRef = useRef(null);
  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const addLog = (msg) => setLogs((prev) => [...prev, msg]);
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const handlePush = async () => {
    const val = parseInt(valInput);
    if (isNaN(val)) return setLogs(['Error: Please enter a valid Value.']);
    if (stack.length >= MAX_SIZE) return setLogs([`Error: Stack Overflow (Max ${MAX_SIZE}).`]);

    setIsAnimating(true);
    setLogs([`--- Starting Push Operation ---`]);
    addLog(`Creating new element [${val}]...`);
    await sleep(800);

    let newStack = [...stack, val];
    setStack(newStack);
    setActiveIndex(newStack.length - 1);

    addLog(`Pushed [${val}] onto the top of the stack.`);
    await sleep(1000);

    setActiveIndex(null);
    addLog(`--- Push Complete. Stack size is now ${newStack.length} ---`);
    setIsAnimating(false);
  };

  const handlePop = async () => {
    if (stack.length === 0) {
      setLogs(['Error: Stack Underflow. Stack is empty.']);
      return;
    }

    setIsAnimating(true);
    setLogs([`--- Starting Pop Operation ---`]);
    const topIdx = stack.length - 1;
    setActiveIndex(topIdx);
    addLog(`Identifying the top element: [${stack[topIdx]}].`);
    await sleep(1000);

    addLog(`Removing [${stack[topIdx]}] from the stack...`);
    let newStack = stack.slice(0, -1);
    setStack(newStack);

    await sleep(800);
    setActiveIndex(null);
    addLog(`--- Pop Complete. Stack size is now ${newStack.length} ---`);
    setIsAnimating(false);
  };

  const handlePeek = async () => {
    if (stack.length === 0) {
      setLogs(['Error: Stack is empty.']);
      return;
    }

    setIsAnimating(true);
    setLogs([`--- Starting Peek Operation ---`]);
    const topIdx = stack.length - 1;
    setActiveIndex(topIdx);
    addLog(`Reading the top element...`);
    await sleep(1000);

    addLog(`The top element is [${stack[topIdx]}]. The stack is unmodified.`);
    await sleep(800);
    setActiveIndex(null);
    addLog(`--- Peek Complete ---`);
    setIsAnimating(false);
  };

  const handleClear = () => {
    setStack([]);
    setLogs(['Stack cleared.']);
    setActiveIndex(null);
    setValInput('');
  };

  return (
    <div className="ds-layout-wrapper">
      {/* Main Content Column */}
      <main className="ds-main-content">
        <header className="ds-header">
          <h2>Stack (LIFO)</h2>
          <p>Explore Last-In, First-Out memory allocation, compiler syntax evaluation, and live stack frames.</p>
        </header>

        {/* =========================================================
            SECTION 1: THEORY & LIFO MODEL
           ========================================================= */}
        <section id="theory" className="ds-section">
          <div className="ds-section-header">
            <span className="ds-section-tag">01 // THEORY &amp; LIFO MODEL</span>
            <h3 className="ds-section-title">Strict Last-In, First-Out Discipline</h3>
            <p className="ds-section-subtitle">
              A Stack restricts additions and removals exclusively to a single end called the <code>TOP</code>. All operations occur in strict constant time $O(1)$.
            </p>
          </div>

          <div className="theory-grid">
            <div className="theory-card">
              <div className="theory-card-header">
                <span className="theory-icon">⚡</span>
                <h4>Guaranteed O(1) Operations</h4>
              </div>
              <p>
                Because only the topmost element is accessed, <code>push()</code>, <code>pop()</code>, and <code>peek()</code> require zero search or iteration.
              </p>
              <div className="theory-card-footer">Constant time O(1) guaranteed</div>
            </div>

            <div className="theory-card">
              <div className="theory-card-header">
                <span className="theory-icon">💻</span>
                <h4>System Call Stack</h4>
              </div>
              <p>
                Every CPU maintains a hardware stack pointer register (<code>RSP</code>). When functions call other functions, local variables and return addresses are pushed to stack frames.
              </p>
              <div className="theory-card-footer">Hardware-level implementation</div>
            </div>

            <div className="theory-card">
              <div className="theory-card-header">
                <span className="theory-icon">⚠️</span>
                <h4>Overflow &amp; Underflow</h4>
              </div>
              <p>
                <strong>Stack Overflow</strong> occurs when pushing beyond allocated buffer limits (e.g. infinite recursion). <strong>Stack Underflow</strong> happens when popping an empty stack.
              </p>
              <div className="theory-card-footer">Boundary safety checks required</div>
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
              Practical visual implementations of real-world stack systems: syntax bracket matching, browser navigation history, and function call frames.
            </p>
          </div>

          <div className="practical-ops-container">
            <div className="ops-tabs-nav">
              <button
                className={`ops-tab-btn ${activePracticalOp === 'parentheses' ? 'active' : ''}`}
                onClick={() => setActivePracticalOp('parentheses')}
                type="button"
              >
                <span className="ops-tab-num">OP 1</span>
                <span>Balanced Parentheses Matching</span>
              </button>

              <button
                className={`ops-tab-btn ${activePracticalOp === 'browser' ? 'active' : ''}`}
                onClick={() => setActivePracticalOp('browser')}
                type="button"
              >
                <span className="ops-tab-num">OP 2</span>
                <span>Browser History (Two Stacks)</span>
              </button>

              <button
                className={`ops-tab-btn ${activePracticalOp === 'callstack' ? 'active' : ''}`}
                onClick={() => setActivePracticalOp('callstack')}
                type="button"
              >
                <span className="ops-tab-num">OP 3</span>
                <span>Call Stack &amp; Recursion</span>
              </button>
            </div>

            {/* Practical Op 1: Parentheses */}
            {activePracticalOp === 'parentheses' && (
              <div className="op-visual-card">
                <div className="op-header-row">
                  <div className="op-info-col">
                    <h3>Balanced Parentheses &amp; Syntax Parsing</h3>
                    <p>
                      Compilers validate matching bracket syntax <code>&#123; [ ( ) ] &#125;</code> using a stack: push opening brackets; on encountering a closing bracket, pop the top and check for matching pair.
                    </p>
                  </div>
                  <span className="op-meta-pill">O(n) Time &bull; O(n) Space</span>
                </div>

                <div className="op-stage-canvas">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%', alignItems: 'center' }}>
                    <div style={{ fontFamily: 'var(--mono)', fontSize: '0.85rem', color: '#94a3b8' }}>
                      Token Stream: <code>&#123; &rarr; [ &rarr; ( &rarr; ) &rarr; ] &rarr; &#125;</code>
                    </div>

                    <div style={{ display: 'flex', gap: '20px', alignItems: 'center', justifyContent: 'center' }}>
                      {/* Left: Input */}
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <span style={{ padding: '6px 10px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', fontFamily: 'var(--mono)', color: '#64748b' }}>&#123;</span>
                        <span style={{ padding: '6px 10px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', fontFamily: 'var(--mono)', color: '#64748b' }}>[</span>
                        <span style={{ padding: '6px 10px', background: 'rgba(0,230,153,0.2)', border: '1px solid #00e699', borderRadius: '4px', fontFamily: 'var(--mono)', color: '#00e699', fontWeight: 'bold' }}>) [Next]</span>
                      </div>

                      <span style={{ color: '#00e699', fontSize: '1.2rem' }}>&rarr;</span>

                      {/* Right: Stack Inspection */}
                      <div style={{ width: '120px', display: 'flex', flexDirection: 'column', border: '2px solid #0284c7', borderTop: 'none', borderRadius: '0 0 8px 8px', padding: '6px', gap: '4px', background: '#ffffff' }}>
                        <div style={{ padding: '6px', background: 'rgba(2,132,199,0.15)', border: '1px solid #0284c7', borderRadius: '4px', textAlign: 'center', fontFamily: 'var(--mono)', color: '#0284c7', fontWeight: 'bold' }}>
                          TOP: '(' &larr; MATCH!
                        </div>
                        <div style={{ padding: '6px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '4px', textAlign: 'center', fontFamily: 'var(--mono)', color: '#0f172a' }}>
                          '['
                        </div>
                        <div style={{ padding: '6px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '4px', textAlign: 'center', fontFamily: 'var(--mono)', color: '#0f172a' }}>
                          '&#123;'
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="op-steps-flow">
                  <div className="op-step-box">
                    <span className="op-step-badge">ON OPENING</span>
                    <p className="op-step-desc">Encountering <code>(</code>, <code>[</code>, or <code>&#123;</code>: Push immediately to Stack.</p>
                  </div>
                  <div className="op-step-box">
                    <span className="op-step-badge">ON CLOSING</span>
                    <p className="op-step-desc">Encountering <code>)</code>, <code>]</code>, or <code>&#125;</code>: Pop top; if mismatch or empty &rarr; Invalid syntax.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Practical Op 2: Browser History */}
            {activePracticalOp === 'browser' && (
              <div className="op-visual-card">
                <div className="op-header-row">
                  <div className="op-info-col">
                    <h3>Browser Navigation History (Two Stacks)</h3>
                    <p>
                      Web browsers model Back and Forward navigation using two independent stacks: <code>backStack</code> and <code>forwardStack</code>.
                    </p>
                  </div>
                  <span className="op-meta-pill">Real-World Browser Engine</span>
                </div>

                <div className="op-stage-canvas">
                  <div style={{ display: 'flex', gap: '30px', alignItems: 'center', justifyContent: 'center', width: '100%', flexWrap: 'wrap' }}>
                    {/* Back Stack */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                      <span style={{ fontFamily: 'var(--mono)', fontSize: '0.74rem', color: '#059669', fontWeight: 'bold' }}>BACK STACK</span>
                      <div style={{ width: '130px', display: 'flex', flexDirection: 'column', border: '2px solid #059669', borderTop: 'none', borderRadius: '0 0 8px 8px', padding: '6px', gap: '4px', background: '#ffffff' }}>
                        <div style={{ padding: '6px', background: 'rgba(5,150,105,0.15)', border: '1px solid #059669', borderRadius: '4px', textAlign: 'center', fontFamily: 'var(--mono)', color: '#059669', fontSize: '0.75rem', fontWeight: 'bold' }}>
                          github.com [TOP]
                        </div>
                        <div style={{ padding: '6px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '4px', textAlign: 'center', fontFamily: 'var(--mono)', color: '#0f172a', fontSize: '0.75rem' }}>
                          google.com
                        </div>
                      </div>
                    </div>

                    <div style={{ textAlign: 'center', fontFamily: 'var(--mono)' }}>
                      <div style={{ padding: '8px 14px', background: 'rgba(251,191,36,0.15)', border: '1px solid #fbbf24', borderRadius: '8px', color: '#fbbf24', fontWeight: 'bold', fontSize: '0.85rem' }}>
                        CURRENT: leetcode.com
                      </div>
                      <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: '4px' }}>&larr; Back | Forward &rarr;</div>
                    </div>

                    {/* Forward Stack */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                      <span style={{ fontFamily: 'var(--mono)', fontSize: '0.74rem', color: '#38bdf8', fontWeight: 'bold' }}>FORWARD STACK</span>
                      <div style={{ width: '130px', display: 'flex', flexDirection: 'column', border: '2px solid #38bdf8', borderTop: 'none', borderRadius: '0 0 8px 8px', padding: '6px', gap: '4px', background: 'rgba(15,23,42,0.8)' }}>
                        <div style={{ padding: '6px', background: 'rgba(56,189,248,0.15)', border: '1px solid #38bdf8', borderRadius: '4px', textAlign: 'center', fontFamily: 'var(--mono)', color: '#38bdf8', fontSize: '0.75rem' }}>
                          youtube.com
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="op-steps-flow">
                  <div className="op-step-box">
                    <span className="op-step-badge">BACK CLICK</span>
                    <p className="op-step-desc">Push current page to <code>forwardStack</code>; pop new page from <code>backStack</code>.</p>
                  </div>
                  <div className="op-step-box">
                    <span className="op-step-badge">NEW VISIT</span>
                    <p className="op-step-desc">Push current page to <code>backStack</code> and clear <code>forwardStack</code> completely.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Practical Op 3: Call Stack */}
            {activePracticalOp === 'callstack' && (
              <div className="op-visual-card">
                <div className="op-header-row">
                  <div className="op-info-col">
                    <h3>Execution Call Stack &amp; Recursion Unwinding</h3>
                    <p>
                      Every recursive function call creates an independent stack frame storing argument parameters, local variables, and the return address.
                    </p>
                  </div>
                  <span className="op-meta-pill">Operating System Runtime</span>
                </div>

                <div className="op-stage-canvas">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center', width: '100%' }}>
                    <div style={{ fontFamily: 'var(--mono)', fontSize: '0.8rem', color: '#38bdf8' }}>
                      Calculating <code>factorial(3) = 3 × factorial(2)</code>
                    </div>

                    <div style={{ width: '220px', display: 'flex', flexDirection: 'column', border: '2px solid #ef4444', borderTop: 'none', borderRadius: '0 0 8px 8px', padding: '6px', gap: '4px', background: '#ffffff' }}>
                      <div style={{ padding: '8px', background: 'rgba(239,68,68,0.15)', border: '1px solid #ef4444', borderRadius: '4px', textAlign: 'center', fontFamily: 'var(--mono)', color: '#ef4444', fontSize: '0.75rem', fontWeight: 'bold' }}>
                        factorial(1) &rarr; returns 1 [BASE]
                      </div>
                      <div style={{ padding: '8px', background: 'rgba(217,119,6,0.12)', border: '1px solid #d97706', borderRadius: '4px', textAlign: 'center', fontFamily: 'var(--mono)', color: '#d97706', fontSize: '0.75rem' }}>
                        factorial(2) &rarr; waiting for 2 × 1
                      </div>
                      <div style={{ padding: '8px', background: 'rgba(2,132,199,0.12)', border: '1px solid #0284c7', borderRadius: '4px', textAlign: 'center', fontFamily: 'var(--mono)', color: '#0284c7', fontSize: '0.75rem' }}>
                        factorial(3) &rarr; waiting for 3 × 2
                      </div>
                    </div>
                  </div>
                </div>

                <div className="op-steps-flow">
                  <div className="op-step-box">
                    <span className="op-step-badge">WINDING</span>
                    <p className="op-step-desc">Recursive calls push deeper stack frames until hitting base case.</p>
                  </div>
                  <div className="op-step-box">
                    <span className="op-step-badge">UNWINDING</span>
                    <p className="op-step-desc">Base case returns value; frames pop in reverse order returning results up the chain.</p>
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
            <h3 className="ds-section-title">Live Stack Execution</h3>
            <p className="ds-section-subtitle">
              Interactive Last-In, First-Out playground. Push elements onto the stack or pop elements from the top.
            </p>
          </div>

          <div className="ds-visualizer stack-visualizer">
            <div className="stack-container">
              {stack.length === 0 && <div className="stack-empty">Empty Stack</div>}
              {stack.slice().reverse().map((val, idx) => {
                const actualIdx = stack.length - 1 - idx;
                return (
                  <div
                    key={actualIdx}
                    className={`stack-cell ${activeIndex === actualIdx ? 'active' : ''}`}
                  >
                    {val}
                  </div>
                );
              })}
              <div className="stack-base"></div>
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
                  placeholder="e.g. 10"
                />
              </div>
            </div>
            <div className="buttons-row">
              <button onClick={handlePush} disabled={isAnimating}>Push</button>
              <button onClick={handlePop} disabled={isAnimating} className="btn-danger">Pop</button>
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
            <h3 className="ds-section-title">Production Stack Implementation</h3>
            <p className="ds-section-subtitle">
              Standard ES6 Stack class with array or linked-list backend ensuring strict $O(1)$ operations.
            </p>
          </div>

          <div className="code-box">
            <div className="code-header-bar">
              <span className="code-lang-label">JAVASCRIPT / TYPESCRIPT</span>
              <span className="op-meta-pill">ES6 Class</span>
            </div>
            <pre className="code-content-pre">
{`class Stack {
  constructor() {
    this.items = [];
  }

  // O(1) Push item onto top
  push(element) {
    this.items.push(element);
  }

  // O(1) Remove and return top item
  pop() {
    if (this.isEmpty()) throw new Error("Stack Underflow");
    return this.items.pop();
  }

  // O(1) Inspect top item without removing
  peek() {
    if (this.isEmpty()) return null;
    return this.items[this.items.length - 1];
  }

  // O(1) Check if stack is empty
  isEmpty() {
    return this.items.length === 0;
  }

  // O(1) Get current size
  size() {
    return this.items.length;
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
              Performance metrics for Stack operations: all fundamental modifications operate in constant time.
            </p>
          </div>

          <div className="complexity-table-box">
            <table className="complexity-table">
              <thead>
                <tr>
                  <th>OPERATION</th>
                  <th>TIME COMPLEXITY</th>
                  <th>SPACE COMPLEXITY</th>
                  <th>DESCRIPTION</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Push(x)</strong></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                  <td>Places an element onto the top of the stack.</td>
                </tr>
                <tr>
                  <td><strong>Pop()</strong></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                  <td>Extracts and returns the current top element.</td>
                </tr>
                <tr>
                  <td><strong>Peek()</strong></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                  <td>Reads the top element without mutating the stack.</td>
                </tr>
                <tr>
                  <td><strong>Search(x)</strong></td>
                  <td><span className="comp-badge med">O(n)</span></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                  <td>Requires popping elements to inspect items below the top.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Mark as Done */}
        <div className="ds-done-wrapper">
          <MarkAsDoneButton topicId="stack" topicName="Stack" />
        </div>
      </main>

      {/* Right Side Navigator Column */}
      <aside className="ds-sidebar-column">
        <DSNavigator sections={SECTIONS} title="STACK NAVIGATION" />
      </aside>
    </div>
  );
}
