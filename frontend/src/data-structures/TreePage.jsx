import { useState, useRef, useEffect } from 'react';
import MarkAsDoneButton from '../components/MarkAsDoneButton';
import DSNavigator from '../components/DSNavigator';
import './TreePage.css';
import './DSCommon.css';

class TreeNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
    this.id = Date.now() + Math.random();
  }
}

const cloneTree = (node) => {
  if (!node) return null;
  const copy = new TreeNode(node.val);
  copy.id = node.id;
  copy.left = cloneTree(node.left);
  copy.right = cloneTree(node.right);
  return copy;
};

const SECTIONS = [
  { id: 'theory', label: 'Theory & BST Model', icon: '📖' },
  { id: 'practical', label: 'Practical Operations', icon: '⚙️', badge: 'Visuals' },
  { id: 'operations', label: 'Interactive Visualizer', icon: '🎮', badge: 'Live' },
  { id: 'code', label: 'Code Implementation', icon: '💻' },
  { id: 'complexity', label: 'Complexity & Big-O', icon: '⏱️' },
];

export default function TreePage() {
  const [root, setRoot] = useState(null);
  const [valInput, setValInput] = useState('');
  const [logs, setLogs] = useState(['Welcome! Select a Tree operation.']);
  const [activeNodes, setActiveNodes] = useState([]);
  const [isAnimating, setIsAnimating] = useState(false);

  // Practical operations tab state
  const [activePracticalOp, setActivePracticalOp] = useState('deletion');

  const logEndRef = useRef(null);
  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const addLog = (msg) => setLogs((prev) => [...prev, msg]);
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const handleInsert = async () => {
    const val = parseInt(valInput);
    if (isNaN(val)) return setLogs(['Error: Please enter a valid Value.']);

    setIsAnimating(true);
    setLogs([`--- Starting BST Insertion of [${val}] ---`]);

    if (!root) {
      addLog(`Tree is empty. Making [${val}] the new Root.`);
      setRoot(new TreeNode(val));
      setIsAnimating(false);
      return;
    }

    const newRoot = cloneTree(root);
    let current = newRoot;
    let path = [];

    while (current) {
      path.push(current.id);
      setActiveNodes([...path]);
      addLog(`Visiting node [${current.val}].`);
      await sleep(800);

      if (val === current.val) {
        addLog(`Value [${val}] already exists in the tree! Ignoring.`);
        break;
      } else if (val < current.val) {
        addLog(`[${val}] is less than [${current.val}]. Going left...`);
        if (!current.left) {
          await sleep(400);
          current.left = new TreeNode(val);
          addLog(`Found empty spot! Inserting [${val}] as left child of [${current.val}].`);
          setRoot(newRoot);
          break;
        }
        current = current.left;
      } else {
        addLog(`[${val}] is greater than [${current.val}]. Going right...`);
        if (!current.right) {
          await sleep(400);
          current.right = new TreeNode(val);
          addLog(`Found empty spot! Inserting [${val}] as right child of [${current.val}].`);
          setRoot(newRoot);
          break;
        }
        current = current.right;
      }
    }

    await sleep(800);
    setActiveNodes([]);
    addLog(`--- Insertion Complete ---`);
    setIsAnimating(false);
  };

  const handleSearch = async () => {
    const val = parseInt(valInput);
    if (isNaN(val)) return setLogs(['Error: Please enter a valid Value.']);
    if (!root) return setLogs(['Error: Tree is empty.']);

    setIsAnimating(true);
    setLogs([`--- Searching for [${val}] in BST ---`]);
    let current = root;

    while (current) {
      setActiveNodes([current.id]);
      addLog(`Comparing with node [${current.val}]...`);
      await sleep(1000);

      if (val === current.val) {
        addLog(`Match found! Node [${val}] exists in the tree.`);
        addLog(`--- Search Successful ---`);
        setIsAnimating(false);
        return;
      } else if (val < current.val) {
        addLog(`[${val}] < [${current.val}]. Moving to left child.`);
        current = current.left;
      } else {
        addLog(`[${val}] > [${current.val}]. Moving to right child.`);
        current = current.right;
      }
    }

    setActiveNodes([]);
    addLog(`Reached a leaf. Value [${val}] was not found in the tree.`);
    addLog(`--- Search Failed ---`);
    setIsAnimating(false);
  };

  const handleInorder = async () => {
    if (!root) return setLogs(['Error: Tree is empty.']);
    setIsAnimating(true);
    setLogs([`--- Starting Inorder Traversal (Left, Root, Right) ---`]);

    const traverse = async (node) => {
      if (!node) return;

      addLog(`Navigating to left child of [${node.val}]...`);
      await traverse(node.left);

      setActiveNodes([node.id]);
      addLog(`Visiting Root: [${node.val}]`);
      await sleep(800);
      setActiveNodes([]);

      addLog(`Navigating to right child of [${node.val}]...`);
      await traverse(node.right);
    };

    await traverse(root);
    addLog(`--- Inorder Traversal Complete ---`);
    setIsAnimating(false);
  };

  const handleClear = () => {
    setRoot(null);
    setLogs(['Tree cleared.']);
    setActiveNodes([]);
    setValInput('');
  };

  const renderTree = (node) => {
    if (!node) return null;
    return (
      <div className="tf-tree">
        <ul>
          <li>
            <span className={`tf-nc ${activeNodes.includes(node.id) ? 'active' : ''}`}>
              {node.val}
            </span>
            {(node.left || node.right) && (
              <ul>
                <li>{node.left ? renderTree(node.left) : <span className="tf-nc empty"></span>}</li>
                <li>{node.right ? renderTree(node.right) : <span className="tf-nc empty"></span>}</li>
              </ul>
            )}
          </li>
        </ul>
      </div>
    );
  };

  return (
    <div className="ds-layout-wrapper">
      {/* Main Content Column */}
      <main className="ds-main-content">
        <header className="ds-header">
          <h2>Binary Search Tree (BST)</h2>
          <p>Explore hierarchical tree node structures, logarithmic search branching, and practical tree balancing operations.</p>
        </header>

        {/* =========================================================
            SECTION 1: THEORY & BST MODEL
           ========================================================= */}
        <section id="theory" className="ds-section">
          <div className="ds-section-header">
            <span className="ds-section-tag">01 // THEORY &amp; BST MODEL</span>
            <h3 className="ds-section-title">The Binary Search Invariant</h3>
            <p className="ds-section-subtitle">
              A Binary Search Tree enforces a fundamental ordering rule: for every node, all values in its left subtree are strictly smaller, and all values in its right subtree are strictly greater.
            </p>
          </div>

          <div className="theory-grid">
            <div className="theory-card">
              <div className="theory-card-header">
                <span className="theory-icon">⚡</span>
                <h4>O(log n) Halving Search</h4>
              </div>
              <p>
                At each step, comparing against the current node eliminates half of the remaining tree, matching the performance of binary search on sorted arrays.
              </p>
              <div className="theory-card-footer">Height h = log₂(n) when balanced</div>
            </div>

            <div className="theory-card">
              <div className="theory-card-header">
                <span className="theory-icon">📈</span>
                <h4>Inorder Sort Guarantee</h4>
              </div>
              <p>
                Performing an Inorder traversal (Left &rarr; Root &rarr; Right) visits all nodes in strictly ascending sorted order in $O(n)$ time.
              </p>
              <div className="theory-card-footer">Automatic sorting property</div>
            </div>

            <div className="theory-card">
              <div className="theory-card-header">
                <span className="theory-icon">⚠️</span>
                <h4>The Degenerate Skew Risk</h4>
              </div>
              <p>
                Inserting monotonically increasing numbers (1, 2, 3, 4...) degenerates the tree into a linked list with $O(n)$ height, requiring self-balancing AVL or Red-Black trees.
              </p>
              <div className="theory-card-footer">Worst-case O(n) without balancing</div>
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
              Visual breakdowns of crucial tree operations: node deletion across 3 cases, AVL self-balancing rotations, and hierarchical file systems.
            </p>
          </div>

          <div className="practical-ops-container">
            <div className="ops-tabs-nav">
              <button
                className={`ops-tab-btn ${activePracticalOp === 'deletion' ? 'active' : ''}`}
                onClick={() => setActivePracticalOp('deletion')}
                type="button"
              >
                <span className="ops-tab-num">OP 1</span>
                <span>BST Node Deletion (3 Cases)</span>
              </button>

              <button
                className={`ops-tab-btn ${activePracticalOp === 'rotation' ? 'active' : ''}`}
                onClick={() => setActivePracticalOp('rotation')}
                type="button"
              >
                <span className="ops-tab-num">OP 2</span>
                <span>Self-Balancing AVL Rotations</span>
              </button>

              <button
                className={`ops-tab-btn ${activePracticalOp === 'filesystem' ? 'active' : ''}`}
                onClick={() => setActivePracticalOp('filesystem')}
                type="button"
              >
                <span className="ops-tab-num">OP 3</span>
                <span>Hierarchical File System</span>
              </button>
            </div>

            {/* Practical Op 1: Deletion */}
            {activePracticalOp === 'deletion' && (
              <div className="op-visual-card">
                <div className="op-header-row">
                  <div className="op-info-col">
                    <h3>BST Node Deletion (The 3 Critical Cases)</h3>
                    <p>
                      Deleting a node from a BST must preserve the ordering property across three distinct structural scenarios:
                    </p>
                  </div>
                  <span className="op-meta-pill">O(log n) Average Time</span>
                </div>

                <div className="op-stage-canvas">
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px', width: '100%' }}>
                    {/* Case 1 */}
                    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '12px', textAlign: 'center' }}>
                      <span style={{ fontFamily: 'var(--mono)', fontSize: '0.72rem', color: '#059669', fontWeight: 'bold' }}>CASE 1: LEAF NODE</span>
                      <p style={{ fontSize: '0.8rem', color: '#475569', margin: '8px 0' }}>Node has 0 children.</p>
                      <div style={{ padding: '6px', background: 'rgba(239,68,68,0.12)', border: '1px solid #ef4444', borderRadius: '4px', fontFamily: 'var(--mono)', color: '#ef4444', fontSize: '0.75rem' }}>
                        Set parent pointer &rarr; NULL
                      </div>
                    </div>

                    {/* Case 2 */}
                    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '12px', textAlign: 'center' }}>
                      <span style={{ fontFamily: 'var(--mono)', fontSize: '0.72rem', color: '#0284c7', fontWeight: 'bold' }}>CASE 2: 1 CHILD</span>
                      <p style={{ fontSize: '0.8rem', color: '#475569', margin: '8px 0' }}>Node has 1 child.</p>
                      <div style={{ padding: '6px', background: 'rgba(2,132,199,0.12)', border: '1px solid #0284c7', borderRadius: '4px', fontFamily: 'var(--mono)', color: '#0284c7', fontSize: '0.75rem' }}>
                        Bypass: Parent adopts child
                      </div>
                    </div>

                    {/* Case 3 */}
                    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '12px', textAlign: 'center' }}>
                      <span style={{ fontFamily: 'var(--mono)', fontSize: '0.72rem', color: '#d97706', fontWeight: 'bold' }}>CASE 3: 2 CHILDREN</span>
                      <p style={{ fontSize: '0.8rem', color: '#475569', margin: '8px 0' }}>Node has both children.</p>
                      <div style={{ padding: '6px', background: 'rgba(217,119,6,0.12)', border: '1px solid #d97706', borderRadius: '4px', fontFamily: 'var(--mono)', color: '#d97706', fontSize: '0.75rem' }}>
                        Replace with Inorder Successor
                      </div>
                    </div>
                  </div>
                </div>

                <div className="op-steps-flow">
                  <div className="op-step-box">
                    <span className="op-step-badge">INORDER SUCCESSOR</span>
                    <p className="op-step-desc">Smallest element in right subtree: <code>curr = node.right; while (curr.left) curr = curr.left</code>.</p>
                  </div>
                  <div className="op-step-box">
                    <span className="op-step-badge">REPLACEMENT</span>
                    <p className="op-step-desc">Copy successor value into target node, then delete the duplicate successor from the right subtree.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Practical Op 2: Rotations */}
            {activePracticalOp === 'rotation' && (
              <div className="op-visual-card">
                <div className="op-header-row">
                  <div className="op-info-col">
                    <h3>Self-Balancing AVL Rotations</h3>
                    <p>
                      When a subtree's balance factor exceeds $\pm 1$, AVL tree performs an $O(1)$ Left or Right Rotation to restore balanced $O(\log n)$ height without violating BST ordering.
                    </p>
                  </div>
                  <span className="op-meta-pill">O(1) Local Pointer Swap</span>
                </div>

                <div className="op-stage-canvas">
                  <div style={{ display: 'flex', gap: '30px', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }}>
                    {/* Unbalanced */}
                    <div style={{ textAlign: 'center' }}>
                      <span style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem', color: '#ef4444', fontWeight: 'bold' }}>UNBALANCED (Left-Heavy)</span>
                      <div style={{ fontFamily: 'var(--mono)', fontSize: '0.8rem', color: '#0f172a', marginTop: '6px' }}>
                        [30] &rarr; Left: [20] &rarr; Left: [10]
                      </div>
                      <div style={{ fontSize: '0.7rem', color: '#64748b' }}>Height = 3 &bull; Balance Factor = +2</div>
                    </div>

                    <div style={{ color: '#059669', fontSize: '1.4rem', fontWeight: 'bold' }}>
                      &rarr; RIGHT ROTATION &rarr;
                    </div>

                    {/* Balanced */}
                    <div style={{ textAlign: 'center' }}>
                      <span style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem', color: '#059669', fontWeight: 'bold' }}>BALANCED</span>
                      <div style={{ fontFamily: 'var(--mono)', fontSize: '0.8rem', color: '#059669', marginTop: '6px', fontWeight: 'bold' }}>
                        ROOT: [20] &bull; Left: [10] &bull; Right: [30]
                      </div>
                      <div style={{ fontSize: '0.7rem', color: '#64748b' }}>Height = 2 &bull; Balance Factor = 0</div>
                    </div>
                  </div>
                </div>

                <div className="op-steps-flow">
                  <div className="op-step-box">
                    <span className="op-step-badge">POINTER TRANSFORMATION</span>
                    <p className="op-step-desc"><code>newRoot = root.left; root.left = newRoot.right; newRoot.right = root;</code></p>
                  </div>
                  <div className="op-step-box">
                    <span className="op-step-badge">APPLICATIONS</span>
                    <p className="op-step-desc">Linux kernel process scheduling (CFS uses Red-Black Tree), C++ <code>std::map</code>, Java <code>TreeMap</code>.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Practical Op 3: File System */}
            {activePracticalOp === 'filesystem' && (
              <div className="op-visual-card">
                <div className="op-header-row">
                  <div className="op-info-col">
                    <h3>Hierarchical Directory &amp; DOM Trees</h3>
                    <p>
                      Filesystems (Linux ext4, macOS APFS) and browser HTML DOM engines model nested directories and elements as general n-ary trees.
                    </p>
                  </div>
                  <span className="op-meta-pill">Operating System Architecture</span>
                </div>

                <div className="op-stage-canvas">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-start', fontFamily: 'var(--mono)', fontSize: '0.82rem', color: '#0f172a' }}>
                    <div>📁 <strong style={{ color: '#00e699' }}>/root</strong></div>
                    <div style={{ paddingLeft: '20px' }}>├── 📁 <strong style={{ color: '#38bdf8' }}>usr</strong></div>
                    <div style={{ paddingLeft: '40px' }}>│ &nbsp; ├── 📄 bin (executable)</div>
                    <div style={{ paddingLeft: '40px' }}>│ &nbsp; └── 📄 lib (shared libraries)</div>
                    <div style={{ paddingLeft: '20px' }}>├── 📁 <strong style={{ color: '#fbbf24' }}>etc</strong> (configuration files)</div>
                    <div style={{ paddingLeft: '20px' }}>└── 📁 <strong style={{ color: '#c084fc' }}>home</strong> &rarr; 📄 user.json</div>
                  </div>
                </div>

                <div className="op-steps-flow">
                  <div className="op-step-box">
                    <span className="op-step-badge">PATH RESOLUTION</span>
                    <p className="op-step-desc">Paths like <code>/usr/bin</code> are resolved by root-to-leaf tree branch traversal.</p>
                  </div>
                  <div className="op-step-box">
                    <span className="op-step-badge">INODE MODEL</span>
                    <p className="op-step-desc">Each directory node holds inode table pointers to child directories and file data blocks.</p>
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
            <h3 className="ds-section-title">Live BST Playground</h3>
            <p className="ds-section-subtitle">
              Interactive Binary Search Tree sandbox. Insert nodes, search keys with visual comparison paths, and run recursive Inorder traversal.
            </p>
          </div>

          <div className="ds-visualizer tree-visualizer">
            {!root ? <div className="tree-empty-msg">Empty Tree &bull; Insert a node to begin</div> : renderTree(root)}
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
                  placeholder="e.g. 50"
                />
              </div>
            </div>
            <div className="buttons-row">
              <button onClick={handleInsert} disabled={isAnimating}>Insert</button>
              <button onClick={handleSearch} disabled={isAnimating} className="btn-secondary">Search</button>
              <button onClick={handleInorder} disabled={isAnimating} className="btn-secondary">Inorder</button>
              <button onClick={handleClear} disabled={isAnimating} className="btn-danger">Clear</button>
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
            <h3 className="ds-section-title">Production BST Implementation</h3>
            <p className="ds-section-subtitle">
              Standard Binary Search Tree class with recursive insert, search, delete, and traversal methods.
            </p>
          </div>

          <div className="code-box">
            <div className="code-header-bar">
              <span className="code-lang-label">JAVASCRIPT / TYPESCRIPT</span>
              <span className="op-meta-pill">ES6 Class</span>
            </div>
            <pre className="code-content-pre">
{`class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

class BinarySearchTree {
  constructor() {
    this.root = null;
  }

  // O(log n) Insert
  insert(val) {
    const newNode = new TreeNode(val);
    if (!this.root) { this.root = newNode; return; }

    let curr = this.root;
    while (true) {
      if (val < curr.val) {
        if (!curr.left) { curr.left = newNode; break; }
        curr = curr.left;
      } else {
        if (!curr.right) { curr.right = newNode; break; }
        curr = curr.right;
      }
    }
  }

  // O(log n) Search
  search(val) {
    let curr = this.root;
    while (curr) {
      if (val === curr.val) return true;
      curr = val < curr.val ? curr.left : curr.right;
    }
    return false;
  }

  // O(n) Inorder Traversal (Sorted)
  inorder(node = this.root, result = []) {
    if (node) {
      this.inorder(node.left, result);
      result.push(node.val);
      this.inorder(node.right, result);
    }
    return result;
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
              Comparison between balanced binary search tree operations and worst-case degenerate skew behavior.
            </p>
          </div>

          <div className="complexity-table-box">
            <table className="complexity-table">
              <thead>
                <tr>
                  <th>OPERATION</th>
                  <th>AVERAGE CASE (BALANCED)</th>
                  <th>WORST CASE (SKEWED)</th>
                  <th>SPACE COMPLEXITY</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Search</strong></td>
                  <td><span className="comp-badge fast">O(log n)</span></td>
                  <td><span className="comp-badge slow">O(n)</span></td>
                  <td><span className="comp-badge fast">O(1) [Iterative]</span></td>
                </tr>
                <tr>
                  <td><strong>Insert</strong></td>
                  <td><span className="comp-badge fast">O(log n)</span></td>
                  <td><span className="comp-badge slow">O(n)</span></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                </tr>
                <tr>
                  <td><strong>Delete</strong></td>
                  <td><span className="comp-badge fast">O(log n)</span></td>
                  <td><span className="comp-badge slow">O(n)</span></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                </tr>
                <tr>
                  <td><strong>Inorder Traversal</strong></td>
                  <td><span className="comp-badge med">O(n)</span></td>
                  <td><span className="comp-badge med">O(n)</span></td>
                  <td><span className="comp-badge med">O(h) call stack</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Mark as Done */}
        <div className="ds-done-wrapper">
          <MarkAsDoneButton topicId="tree" topicName="Tree" />
        </div>
      </main>

      {/* Right Side Navigator Column */}
      <aside className="ds-sidebar-column">
        <DSNavigator sections={SECTIONS} title="TREE NAVIGATION" />
      </aside>
    </div>
  );
}
