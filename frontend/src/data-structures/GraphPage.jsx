import { useState, useRef, useEffect } from 'react';
import MarkAsDoneButton from '../components/MarkAsDoneButton';
import DSNavigator from '../components/DSNavigator';
import './GraphPage.css';
import './DSCommon.css';

const SECTIONS = [
  { id: 'theory', label: 'Theory & Topologies', icon: '📖' },
  { id: 'practical', label: 'Practical Operations', icon: '⚙️', badge: 'Visuals' },
  { id: 'operations', label: 'Interactive Visualizer', icon: '🎮', badge: 'Live' },
  { id: 'code', label: 'Code Implementation', icon: '💻' },
  { id: 'complexity', label: 'Complexity & Big-O', icon: '⏱️' },
];

export default function GraphPage() {
  const [nodes, setNodes] = useState([]); // {id, x, y, label}
  const [edges, setEdges] = useState([]); // {u, v}
  const [nodeInput, setNodeInput] = useState('');
  const [edgeSource, setEdgeSource] = useState('');
  const [edgeTarget, setEdgeTarget] = useState('');
  const [logs, setLogs] = useState(['Welcome! Build a Graph and run BFS/DFS. Drag nodes to customize.']);
  const [activeNodes, setActiveNodes] = useState([]);
  const [activeEdges, setActiveEdges] = useState([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [draggingNode, setDraggingNode] = useState(null);

  // Practical operations tab state
  const [activePracticalOp, setActivePracticalOp] = useState('dijkstra');

  const containerRef = useRef(null);
  const logEndRef = useRef(null);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const addLog = (msg) => setLogs((prev) => [...prev, msg]);
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  // --- Pointer Handlers for Dragging ---
  const handlePointerDown = (e, id) => {
    if (isAnimating) return;
    setDraggingNode(id);
    e.target.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (draggingNode === null || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setNodes((prev) => prev.map((n) => (n.id === draggingNode ? { ...n, x, y } : n)));
  };

  const handlePointerUp = (e) => {
    if (draggingNode !== null) {
      e.target.releasePointerCapture(e.pointerId);
      setDraggingNode(null);
    }
  };

  // --- Operations ---
  const handleAddNode = () => {
    if (nodes.length >= 12) return setLogs(['Error: Max 12 nodes allowed.']);

    const radius = 120;
    const center = { x: containerRef.current ? containerRef.current.clientWidth / 2 : 250, y: 175 };
    const angle = (nodes.length / 12) * (2 * Math.PI);

    const newNode = {
      id: nodes.length,
      label: nodeInput.trim() || String.fromCharCode(65 + nodes.length),
      x: center.x + radius * Math.cos(angle),
      y: center.y + radius * Math.sin(angle),
    };

    setNodes([...nodes, newNode]);
    addLog(`Added Node [${newNode.label}]. You can drag it to position it!`);
    setNodeInput('');
  };

  const handleAddEdge = () => {
    const s = edgeSource.trim();
    const t = edgeTarget.trim();
    if (!s || !t) return setLogs(['Error: Please provide Source and Target node labels.']);

    const uNode = nodes.find((n) => n.label === s);
    const vNode = nodes.find((n) => n.label === t);

    if (!uNode || !vNode) return setLogs([`Error: Could not find nodes [${s}] and/or [${t}].`]);
    if (uNode.id === vNode.id) return setLogs(['Error: Self-loops not supported in this visualizer.']);

    const edgeExists = edges.some(
      (e) => (e.u === uNode.id && e.v === vNode.id) || (e.u === vNode.id && e.v === uNode.id)
    );
    if (edgeExists) return setLogs(['Error: Edge already exists.']);

    setEdges([...edges, { u: uNode.id, v: vNode.id }]);
    addLog(`Added Edge between [${s}] and [${t}].`);
    setEdgeSource('');
    setEdgeTarget('');
  };

  const handleBFS = async () => {
    if (nodes.length === 0) return setLogs(['Error: Graph is empty.']);
    setIsAnimating(true);
    setLogs([`--- Starting Breadth-First Search (BFS) ---`]);

    const adj = {};
    nodes.forEach((n) => (adj[n.id] = []));
    edges.forEach((e) => {
      adj[e.u].push(e.v);
      adj[e.v].push(e.u);
    });

    const startNode = nodes[0];
    const visited = new Set([startNode.id]);
    const queue = [startNode.id];

    addLog(`Starting at Node [${startNode.label}].`);

    while (queue.length > 0) {
      const currId = queue.shift();
      const curr = nodes.find((n) => n.id === currId);

      setActiveNodes((prev) => [...new Set([...prev, currId])]);
      addLog(`Visiting Node [${curr.label}]...`);
      await sleep(800);

      for (let neighborId of adj[currId]) {
        if (!visited.has(neighborId)) {
          visited.add(neighborId);
          queue.push(neighborId);
          setActiveEdges((prev) => [...prev, `${currId}-${neighborId}`, `${neighborId}-${currId}`]);

          const neighbor = nodes.find((n) => n.id === neighborId);
          addLog(`Found unvisited neighbor [${neighbor.label}]. Enqueuing it.`);
          await sleep(600);
        }
      }
    }

    addLog(`--- BFS Traversal Finished ---`);
    setIsAnimating(false);
  };

  const handleClear = () => {
    setNodes([]);
    setEdges([]);
    setActiveNodes([]);
    setActiveEdges([]);
    setLogs(['Graph cleared.']);
    setNodeInput('');
    setEdgeSource('');
    setEdgeTarget('');
  };

  return (
    <div className="ds-layout-wrapper">
      {/* Main Content Column */}
      <main className="ds-main-content">
        <header className="ds-header">
          <h2>Graph Operations</h2>
          <p>Examine network mesh topologies, graph search algorithms, and practical dependency resolvers.</p>
        </header>

        {/* =========================================================
            SECTION 1: THEORY & TOPOLOGIES
           ========================================================= */}
        <section id="theory" className="ds-section">
          <div className="ds-section-header">
            <span className="ds-section-tag">01 // THEORY &amp; TOPOLOGIES</span>
            <h3 className="ds-section-title">Vertices, Edges &amp; Connectivity</h3>
            <p className="ds-section-subtitle">
              A graph $G = (V, E)$ consists of a set of vertices (nodes) connected by edges (links). Graphs can be directed or undirected, weighted or unweighted, cyclic or acyclic.
            </p>
          </div>

          <div className="theory-grid">
            <div className="theory-card">
              <div className="theory-card-header">
                <span className="theory-icon">📋</span>
                <h4>Adjacency List vs Matrix</h4>
              </div>
              <p>
                <strong>Adjacency List:</strong> Uses $O(V + E)$ space, ideal for sparse graphs. <strong>Adjacency Matrix:</strong> Uses $O(V^2)$ space with $O(1)$ edge existence verification.
              </p>
              <div className="theory-card-footer">Adjacency List used in standard engines</div>
            </div>

            <div className="theory-card">
              <div className="theory-card-header">
                <span className="theory-icon">🔍</span>
                <h4>BFS vs DFS Paradigms</h4>
              </div>
              <p>
                <strong>BFS (Queue):</strong> Finds shortest unweighted path radius-by-radius. <strong>DFS (Stack / Recursion):</strong> Deep dives paths, detecting cycles and topological ordering.
              </p>
              <div className="theory-card-footer">O(V + E) linear traversal time</div>
            </div>

            <div className="theory-card">
              <div className="theory-card-header">
                <span className="theory-icon">🌐</span>
                <h4>Real-World Systems</h4>
              </div>
              <p>
                Internet BGP routing tables, social networks (friend connections), Google Maps road networks, and compiler package dependency resolution graphs.
              </p>
              <div className="theory-card-footer">Ubiquitous in systems engineering</div>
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
              Visual breakdowns of core graph engineering algorithms: Dijkstra's shortest path, build system topological sorting, and cycle deadlock detection.
            </p>
          </div>

          <div className="practical-ops-container">
            <div className="ops-tabs-nav">
              <button
                className={`ops-tab-btn ${activePracticalOp === 'dijkstra' ? 'active' : ''}`}
                onClick={() => setActivePracticalOp('dijkstra')}
                type="button"
              >
                <span className="ops-tab-num">OP 1</span>
                <span>Dijkstra's Shortest Path</span>
              </button>

              <button
                className={`ops-tab-btn ${activePracticalOp === 'toposort' ? 'active' : ''}`}
                onClick={() => setActivePracticalOp('toposort')}
                type="button"
              >
                <span className="ops-tab-num">OP 2</span>
                <span>Topological Sort (Build Resolver)</span>
              </button>

              <button
                className={`ops-tab-btn ${activePracticalOp === 'cycle' ? 'active' : ''}`}
                onClick={() => setActivePracticalOp('cycle')}
                type="button"
              >
                <span className="ops-tab-num">OP 3</span>
                <span>Cycle &amp; Deadlock Detection</span>
              </button>
            </div>

            {/* Practical Op 1: Dijkstra */}
            {activePracticalOp === 'dijkstra' && (
              <div className="op-visual-card">
                <div className="op-header-row">
                  <div className="op-info-col">
                    <h3>Dijkstra's Shortest Path Algorithm</h3>
                    <p>
                      Calculates the minimum cost path from a source node to all destinations using greedy edge relaxation paired with a Min-Priority Queue.
                    </p>
                  </div>
                  <span className="op-meta-pill">O((V + E) log V)</span>
                </div>

                <div className="op-stage-canvas">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%', alignItems: 'center' }}>
                    <div style={{ fontFamily: 'var(--mono)', fontSize: '0.82rem', color: '#94a3b8' }}>
                      Source: <strong style={{ color: '#00e699' }}>Node A (Cost: 0)</strong> &bull; Distance Table Relaxation
                    </div>

                    <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
                      <div style={{ padding: '10px 14px', background: 'rgba(0, 230, 153, 0.2)', border: '2px solid #00e699', borderRadius: '8px', color: '#00e699', fontFamily: 'var(--mono)', textAlign: 'center', fontWeight: 'bold' }}>
                        [A: 0] ★
                      </div>
                      <span style={{ color: '#64748b', fontSize: '0.75rem', fontFamily: 'var(--mono)' }}>-- (Cost 4) &rarr;</span>
                      <div style={{ padding: '10px 14px', background: 'rgba(56, 189, 248, 0.15)', border: '1px solid #38bdf8', borderRadius: '8px', color: '#38bdf8', fontFamily: 'var(--mono)', textAlign: 'center' }}>
                        [B: 4]
                      </div>
                      <span style={{ color: '#64748b', fontSize: '0.75rem', fontFamily: 'var(--mono)' }}>-- (Cost 1) &rarr;</span>
                      <div style={{ padding: '10px 14px', background: 'rgba(251, 191, 36, 0.15)', border: '1px solid #fbbf24', borderRadius: '8px', color: '#fbbf24', fontFamily: 'var(--mono)', textAlign: 'center', fontWeight: 'bold' }}>
                        [C: 5] ⚡ SHORTEST
                      </div>
                    </div>
                  </div>
                </div>

                <div className="op-steps-flow">
                  <div className="op-step-box">
                    <span className="op-step-badge">RELAXATION FORMULA</span>
                    <p className="op-step-desc">If <code>dist[u] + weight(u, v) &lt; dist[v]</code>, update <code>dist[v]</code> and push to priority queue.</p>
                  </div>
                  <div className="op-step-box">
                    <span className="op-step-badge">APPLICATIONS</span>
                    <p className="op-step-desc">Google Maps GPS navigation, network OSPF packet routing, game AI pathfinding.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Practical Op 2: Topological Sort */}
            {activePracticalOp === 'toposort' && (
              <div className="op-visual-card">
                <div className="op-header-row">
                  <div className="op-info-col">
                    <h3>Topological Sort (Build Dependency Resolver)</h3>
                    <p>
                      Orders vertices in a Directed Acyclic Graph (DAG) such that for every directed edge $u \to v$, node $u$ appears before $v$. Used to resolve build and compilation order.
                    </p>
                  </div>
                  <span className="op-meta-pill">O(V + E) Linear Time</span>
                </div>

                <div className="op-stage-canvas">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%', alignItems: 'center' }}>
                    <div style={{ fontFamily: 'var(--mono)', fontSize: '0.82rem', color: '#38bdf8' }}>
                      DAG Resolution Order: Prerequisites processed first
                    </div>

                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
                      <div style={{ padding: '8px 12px', background: 'rgba(0,230,153,0.15)', border: '1px solid #00e699', borderRadius: '6px', fontFamily: 'var(--mono)', color: '#00e699', fontSize: '0.8rem', fontWeight: 'bold' }}>
                        1. Core Lib
                      </div>
                      <span style={{ color: '#64748b' }}>&rarr;</span>
                      <div style={{ padding: '8px 12px', background: 'rgba(56,189,248,0.15)', border: '1px solid #38bdf8', borderRadius: '6px', fontFamily: 'var(--mono)', color: '#38bdf8', fontSize: '0.8rem' }}>
                        2. Utils
                      </div>
                      <span style={{ color: '#64748b' }}>&rarr;</span>
                      <div style={{ padding: '8px 12px', background: 'rgba(251,191,36,0.15)', border: '1px solid #fbbf24', borderRadius: '6px', fontFamily: 'var(--mono)', color: '#fbbf24', fontSize: '0.8rem' }}>
                        3. UI Components
                      </div>
                      <span style={{ color: '#64748b' }}>&rarr;</span>
                      <div style={{ padding: '8px 12px', background: 'rgba(192,132,252,0.15)', border: '1px solid #c084fc', borderRadius: '6px', fontFamily: 'var(--mono)', color: '#c084fc', fontSize: '0.8rem', fontWeight: 'bold' }}>
                        4. Final App
                      </div>
                    </div>
                  </div>
                </div>

                <div className="op-steps-flow">
                  <div className="op-step-box">
                    <span className="op-step-badge">KAHN'S ALGORITHM</span>
                    <p className="op-step-desc">Calculate in-degrees; enqueue vertices with in-degree 0; remove edges and repeat.</p>
                  </div>
                  <div className="op-step-box">
                    <span className="op-step-badge">SYSTEMS USED IN</span>
                    <p className="op-step-desc">Webpack, CMake, npm/yarn package install resolution, database migration runners.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Practical Op 3: Cycle Detection */}
            {activePracticalOp === 'cycle' && (
              <div className="op-visual-card">
                <div className="op-header-row">
                  <div className="op-info-col">
                    <h3>Cycle &amp; Deadlock Detection (3-Color DFS)</h3>
                    <p>
                      Identifies circular dependencies and database deadlocks using 3-color DFS states: <strong>White</strong> (unvisited), <strong>Gray</strong> (in current recursive stack), and <strong>Black</strong> (fully processed).
                    </p>
                  </div>
                  <span className="op-meta-pill">Deadlock Detection</span>
                </div>

                <div className="op-stage-canvas">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '20px', fontFamily: 'var(--mono)', fontSize: '0.78rem' }}>
                      <span style={{ color: '#64748b' }}>⚪ White: Unvisited</span>
                      <span style={{ color: '#ef4444', fontWeight: 'bold' }}>🔴 Gray: Active on Stack (CYCLE!)</span>
                      <span style={{ color: '#059669' }}>🟢 Black: Done</span>
                    </div>

                    <div style={{ padding: '10px 16px', background: 'rgba(239,68,68,0.12)', border: '2px solid #ef4444', borderRadius: '8px', color: '#ef4444', fontFamily: 'var(--mono)', fontSize: '0.82rem', fontWeight: 'bold' }}>
                      Back-Edge Detected: Node C &rarr; Node A (Node A is Gray &rarr; DEADLOCK DETECTED!)
                    </div>
                  </div>
                </div>

                <div className="op-steps-flow">
                  <div className="op-step-box">
                    <span className="op-step-badge">BACK-EDGE PROOF</span>
                    <p className="op-step-desc">Encountering an active ancestor currently in the call stack proves a directed cycle exists.</p>
                  </div>
                  <div className="op-step-box">
                    <span className="op-step-badge">DATABASE DEADLOCKS</span>
                    <p className="op-step-desc">RDBMS transaction wait-for graphs use this to choose a transaction to abort and roll back.</p>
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
            <h3 className="ds-section-title">Live Graph Canvas &amp; BFS Playground</h3>
            <p className="ds-section-subtitle">
              Construct graphs by adding custom nodes and edges. Drag nodes interactively and trigger Breadth-First Search traversals.
            </p>
          </div>

          <div
            className="graph-container"
            ref={containerRef}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
          >
            <svg className="graph-svg">
              {edges.map((e, i) => {
                const uNode = nodes.find((n) => n.id === e.u);
                const vNode = nodes.find((n) => n.id === e.v);
                if (!uNode || !vNode) return null;

                const isEdgeActive =
                  activeEdges.includes(`${e.u}-${e.v}`) || activeEdges.includes(`${e.v}-${e.u}`);

                return (
                  <line
                    key={i}
                    x1={uNode.x}
                    y1={uNode.y}
                    x2={vNode.x}
                    y2={vNode.y}
                    className={`graph-edge ${isEdgeActive ? 'active' : ''}`}
                  />
                );
              })}
            </svg>

            {nodes.map((node) => (
              <div
                key={node.id}
                onPointerDown={(e) => handlePointerDown(e, node.id)}
                className={`graph-node ${activeNodes.includes(node.id) ? 'active' : ''} ${
                  draggingNode === node.id ? 'dragging' : ''
                }`}
                style={{ left: node.x, top: node.y }}
              >
                {node.label}
              </div>
            ))}
            {nodes.length === 0 && <div className="graph-empty">Empty Graph &bull; Add a node to begin</div>}
          </div>

          <div className="ds-controls-box graph-controls-box">
            <div className="inputs-row">
              <div className="input-group">
                <label>New Node Label</label>
                <input
                  type="text"
                  value={nodeInput}
                  onChange={(e) => setNodeInput(e.target.value)}
                  disabled={isAnimating}
                  placeholder="Auto (A, B...)"
                  maxLength={3}
                />
              </div>
              <button onClick={handleAddNode} disabled={isAnimating}>Add Node</button>
            </div>

            <div className="inputs-row edge-inputs">
              <div className="input-group">
                <label>Source Node</label>
                <input
                  type="text"
                  value={edgeSource}
                  onChange={(e) => setEdgeSource(e.target.value)}
                  disabled={isAnimating}
                  placeholder="e.g. A"
                  maxLength={3}
                />
              </div>
              <div className="input-group">
                <label>Target Node</label>
                <input
                  type="text"
                  value={edgeTarget}
                  onChange={(e) => setEdgeTarget(e.target.value)}
                  disabled={isAnimating}
                  placeholder="e.g. B"
                  maxLength={3}
                />
              </div>
              <button onClick={handleAddEdge} disabled={isAnimating}>Add Edge</button>
            </div>

            <div className="buttons-row mt-3">
              <button onClick={handleBFS} disabled={isAnimating} className="btn-primary">Run BFS</button>
              <button onClick={handleClear} disabled={isAnimating} className="btn-danger">Clear Graph</button>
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
            <h3 className="ds-section-title">Adjacency List Graph Implementation</h3>
            <p className="ds-section-subtitle">
              Standard Graph class utilizing an Adjacency List for space-efficient BFS and DFS traversals.
            </p>
          </div>

          <div className="code-box">
            <div className="code-header-bar">
              <span className="code-lang-label">JAVASCRIPT / TYPESCRIPT</span>
              <span className="op-meta-pill">ES6 Class</span>
            </div>
            <pre className="code-content-pre">
{`class Graph {
  constructor() {
    this.adjacencyList = {};
  }

  addVertex(vertex) {
    if (!this.adjacencyList[vertex]) this.adjacencyList[vertex] = [];
  }

  addEdge(v1, v2) {
    this.addVertex(v1);
    this.addVertex(v2);
    this.adjacencyList[v1].push(v2);
    this.adjacencyList[v2].push(v1); // Undirected
  }

  // O(V + E) Breadth-First Search
  bfs(start) {
    const queue = [start];
    const visited = new Set([start]);
    const result = [];

    while (queue.length) {
      const curr = queue.shift();
      result.push(curr);

      for (let neighbor of this.adjacencyList[curr]) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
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
            <h3 className="ds-section-title">Adjacency List vs Matrix Complexity</h3>
            <p className="ds-section-subtitle">
              Evaluating the structural trade-offs between sparse Adjacency Lists and dense Adjacency Matrices.
            </p>
          </div>

          <div className="complexity-table-box">
            <table className="complexity-table">
              <thead>
                <tr>
                  <th>OPERATION</th>
                  <th>ADJACENCY LIST</th>
                  <th>ADJACENCY MATRIX</th>
                  <th>NOTES</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Space Complexity</strong></td>
                  <td><span className="comp-badge fast">O(V + E)</span></td>
                  <td><span className="comp-badge slow">O(V²)</span></td>
                  <td>Adjacency List is optimal for sparse real-world graphs.</td>
                </tr>
                <tr>
                  <td><strong>Add Vertex</strong></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                  <td><span className="comp-badge slow">O(V²)</span></td>
                  <td>Matrix requires resizing and copying V×V grid.</td>
                </tr>
                <tr>
                  <td><strong>Add Edge</strong></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                  <td>Both execute in constant time.</td>
                </tr>
                <tr>
                  <td><strong>Check if Edge Exists</strong></td>
                  <td><span className="comp-badge med">O(degree(V))</span></td>
                  <td><span className="comp-badge fast">O(1)</span></td>
                  <td>Matrix allows instant cell lookup <code>matrix[u][v]</code>.</td>
                </tr>
                <tr>
                  <td><strong>BFS / DFS Traversal</strong></td>
                  <td><span className="comp-badge fast">O(V + E)</span></td>
                  <td><span className="comp-badge slow">O(V²)</span></td>
                  <td>List iterates only actual connections; matrix checks all V slots.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Mark as Done */}
        <div className="ds-done-wrapper">
          <MarkAsDoneButton topicId="graph" topicName="Graph" />
        </div>
      </main>

      {/* Right Side Navigator Column */}
      <aside className="ds-sidebar-column">
        <DSNavigator sections={SECTIONS} title="GRAPH NAVIGATION" />
      </aside>
    </div>
  );
}
