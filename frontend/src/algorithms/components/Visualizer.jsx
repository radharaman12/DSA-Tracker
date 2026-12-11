import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { algorithms } from '..';
import { useVisualizer } from '../../hooks/useVisualizer';
import AlgorithmSelector from './AlgorithmSelector';
import ArrayInput from './ArrayInput';
import ArrayBars from './ArrayBars';
import Controls from './Controls';
import StatsPanel from './StatsPanel';
import CodeViewer from './CodeViewer';
import MarkAsDoneButton from '../../components/MarkAsDoneButton';
import AlgoNavigator from './AlgoNavigator';
import './Visualizer.css';
import '../../data-structures/DSCommon.css';

const ALGO_THEORY_DATA = {
  bubbleSort: {
    title: 'Bubble Sort Algorithm',
    subtitle: 'Iterative Pairwise Comparison & Adjacent Swapping',
    cards: [
      {
        icon: '🫧',
        title: 'Bubbling Mechanism',
        desc: 'Iteratively sweeps through adjacent element pairs [arr[j], arr[j+1]], swapping if out of order. Each pass floats the largest unsorted element to its final sorted right position.',
        footer: 'Requires n passes in worst-case',
      },
      {
        icon: '⚡',
        title: 'Adaptive Early Termination',
        desc: 'With a boolean swapped flag, if no swaps occur during an entire pass, the array is already sorted and execution halts immediately in O(n) linear time.',
        footer: 'Best-case O(n) on sorted data',
      },
      {
        icon: '🛡️',
        title: 'Stable & In-Place',
        desc: 'Does not swap identical values (arr[j] > arr[j+1] check strictly prevents equal items swapping), preserving original order with O(1) auxiliary space.',
        footer: 'Stable sorting invariant',
      },
    ],
  },
  selectionSort: {
    title: 'Selection Sort Algorithm',
    subtitle: 'Unsorted Scanning & Global Minimum Selection',
    cards: [
      {
        icon: '🎯',
        title: 'Minimum Scanning',
        desc: 'Divides the array into sorted (left) and unsorted (right) partitions. Scans the unsorted partition to find the global minimum and swaps it to the front.',
        footer: 'Always performs n(n-1)/2 comparisons',
      },
      {
        icon: '💾',
        title: 'Minimum Memory Writes',
        desc: 'Performs at most O(n) total write operations. Highly optimal for embedded systems, flash EEPROM, or hardware memories with limited write cycles.',
        footer: 'Maximum n-1 swaps throughout',
      },
      {
        icon: '⚠️',
        title: 'Unstable Swap Risk',
        desc: 'Long-distance swaps can move an element past duplicate keys, violating relative original order and rendering standard Selection Sort unstable.',
        footer: 'Not stable by default',
      },
    ],
  },
  insertionSort: {
    title: 'Insertion Sort Algorithm',
    subtitle: 'Incremental Sorted Prefix Extension',
    cards: [
      {
        icon: '🃏',
        title: 'Card-in-Hand Intuition',
        desc: 'Mimics the way a player sorts playing cards. Takes the next unsorted card and shifts larger sorted cards to the right until the proper insertion slot is cleared.',
        footer: 'Builds sorted prefix incrementally',
      },
      {
        icon: '⚡',
        title: 'Adaptive Linear Performance',
        desc: 'If an array is already sorted or nearly-sorted (each item at most k spots away), it executes in rapid O(n) time with zero unnecessary shifting.',
        footer: 'O(n) best-case complexity',
      },
      {
        icon: '🚀',
        title: 'Timsort Standard Core',
        desc: 'Modern production standard library sort routines (Python sort(), Java Arrays.sort()) switch to Insertion Sort for subarrays with length <= 32 or <= 64.',
        footer: 'Fastest sorting for small arrays',
      },
    ],
  },
  mergeSort: {
    title: 'Merge Sort Algorithm',
    subtitle: 'Divide-and-Conquer Two-Way Merge',
    cards: [
      {
        icon: '✂️',
        title: 'Divide and Conquer',
        desc: 'Recursively divides the array into two equal halves until reaching 1-element base cases, then combines sorted subarrays back together in O(n log n).',
        footer: 'Consistent O(n log n) in all cases',
      },
      {
        icon: '🤝',
        title: 'Two-Pointer Merge Subroutine',
        desc: 'Merges two pre-sorted halves by comparing front elements using two pointers. Always picks the smaller item and places it into an auxiliary buffer.',
        footer: 'Linear O(n) merge step',
      },
      {
        icon: '📦',
        title: 'External Storage King',
        desc: 'Because merge operations read sequentially, Merge Sort is the premier algorithm for sorting gigabyte/terabyte datasets that cannot fit in system RAM.',
        footer: 'Sequential streaming access',
      },
    ],
  },
  quickSort: {
    title: 'Quick Sort Algorithm',
    subtitle: 'Partition-Based Divide and Conquer',
    cards: [
      {
        icon: '🎯',
        title: 'Pivot Partitioning',
        desc: 'Selects a pivot element and rearranges the array so all elements smaller than pivot are on its left, and all larger elements are on its right.',
        footer: 'Pivot arrives at final sorted index',
      },
      {
        icon: '🚀',
        title: 'Fastest Real-World In-Place Sort',
        desc: 'Has extremely low constant factors and superior CPU cache locality because it partitions in-place with zero external buffer allocation.',
        footer: 'Average O(n log n) runtime',
      },
      {
        icon: '⚠️',
        title: 'Worst-Case Avoidance',
        desc: 'If the pivot is always the minimum or maximum (e.g. already sorted list), runtime degrades to O(n²). Prevented via Median-of-Three or random pivot selection.',
        footer: 'Mitigated with Median-of-3',
      },
    ],
  },
  linearSearch: {
    title: 'Linear Search Algorithm',
    subtitle: 'Sequential Exhaustive Scan',
    cards: [
      {
        icon: '🔍',
        title: 'Unordered Scanning',
        desc: 'Inspects each item sequentially from index 0 to n-1. Operates on completely unsorted datasets, linked lists, and streaming data feeds.',
        footer: 'Zero sorting precondition needed',
      },
      {
        icon: '⚡',
        title: 'Cache Line Prefetching',
        desc: 'Sequential contiguous RAM traversal allows modern CPU hardware to prefetch consecutive cache lines with 0% branch prediction stall penalty.',
        footer: 'Hardware spatial locality',
      },
      {
        icon: '⏱️',
        title: 'O(n) Exhaustive Bound',
        desc: 'If the target is located at the first index, it finishes in O(1). If the item is at the end or absent, it requires traversing all n elements.',
        footer: 'O(1) best &bull; O(n) worst',
      },
    ],
  },
  binarySearch: {
    title: 'Binary Search Algorithm',
    subtitle: 'Logarithmic Search Interval Halving',
    cards: [
      {
        icon: '⚡',
        title: 'Logarithmic Halving',
        desc: 'Compares target with middle element. If unequal, eliminates the entire half where the target cannot exist. Reduces 1,000,000 items to 1 in ~20 steps.',
        footer: 'O(log n) guaranteed search time',
      },
      {
        icon: '📏',
        title: 'Sorted Precondition',
        desc: 'Requires that input data is sorted and supports O(1) random index access. Cannot operate directly on arbitrary linked lists.',
        footer: 'Requires sorted array structure',
      },
      {
        icon: '🛡️',
        title: 'Integer Overflow Protection',
        desc: 'Avoids 32-bit signed integer overflow bug by computing middle index as mid = low + ((high - low) >> 1) instead of (low + high) / 2.',
        footer: 'Famous 1980s software bug fix',
      },
    ],
  },
};

const ALL_ALGO_COMPLEXITY = [
  { key: 'bubbleSort', name: 'Bubble Sort', best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: 'Yes', inPlace: 'Yes' },
  { key: 'selectionSort', name: 'Selection Sort', best: 'O(n²)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: 'No', inPlace: 'Yes' },
  { key: 'insertionSort', name: 'Insertion Sort', best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: 'Yes', inPlace: 'Yes' },
  { key: 'mergeSort', name: 'Merge Sort', best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)', stable: 'Yes', inPlace: 'No' },
  { key: 'quickSort', name: 'Quick Sort', best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n²)', space: 'O(log n)', stable: 'No', inPlace: 'Yes' },
  { key: 'linearSearch', name: 'Linear Search', best: 'O(1)', avg: 'O(n)', worst: 'O(n)', space: 'O(1)', stable: 'Yes', inPlace: 'Yes' },
  { key: 'binarySearch', name: 'Binary Search', best: 'O(1)', avg: 'O(log n)', worst: 'O(log n)', space: 'O(1)', stable: 'Yes', inPlace: 'Yes' },
];

export default function Visualizer() {
  const [searchParams, setSearchParams] = useSearchParams();
  const algoParam = searchParams.get('algo');
  const [selectedAlgo, setSelectedAlgo] = useState(
    algoParam && algorithms[algoParam] ? algoParam : 'bubbleSort'
  );
  const [array, setArray] = useState([38, 27, 43, 3, 9, 82, 10]);
  const [target, setTarget] = useState(9);
  const [activePracticalOp, setActivePracticalOp] = useState('op1');

  const visualizer = useVisualizer();
  const algo = algorithms[selectedAlgo] || algorithms.bubbleSort;

  const handleRun = () => {
    const steps = algo.needsTarget
      ? algo.generate(array, target)
      : algo.generate(array);
    visualizer.loadSteps(steps);
  };

  const handleAlgoSelect = (key) => {
    setSelectedAlgo(key);
    setActivePracticalOp('op1');
    visualizer.loadSteps([]);
    setSearchParams({ algo: key });
  };

  const handleArrayChange = (newArr) => {
    setArray(newArr);
    visualizer.loadSteps([]);
  };

  const handleTargetChange = (t) => {
    setTarget(t);
    visualizer.loadSteps([]);
  };

  const { currentStepData } = visualizer;
  const theory = ALGO_THEORY_DATA[selectedAlgo] || ALGO_THEORY_DATA.bubbleSort;

  return (
    <div className="ds-layout-wrapper">
      {/* Main Content Column */}
      <main className="ds-main-content">
        {/* Header */}
        <header className="viz-header">
          <h1>Algorithm Visualizer</h1>
          <p className="viz-description">{algo.meta.description}</p>
        </header>

        {/* =========================================================
            SECTION 1: THEORY & CORE CONCEPTS
           ========================================================= */}
        <section id="theory" className="ds-section">
          <div className="ds-section-header">
            <span className="ds-section-tag">01 // THEORY &amp; CORE CONCEPT</span>
            <h3 className="ds-section-title">{theory.title}</h3>
            <p className="ds-section-subtitle">{theory.subtitle}</p>
          </div>

          <div className="theory-grid">
            {theory.cards.map((c, i) => (
              <div key={i} className="theory-card">
                <div className="theory-card-header">
                  <span className="theory-icon">{c.icon}</span>
                  <h4>{c.title}</h4>
                </div>
                <p>{c.desc}</p>
                <div className="theory-card-footer">{c.footer}</div>
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================
            SECTION 2: PRACTICAL OPERATIONS & VISUALS
           ========================================================= */}
        <section id="practical" className="ds-section">
          <div className="ds-section-header">
            <span className="ds-section-tag">02 // PRACTICAL OPERATIONS</span>
            <h3 className="ds-section-title">Implementing Practical Operations</h3>
            <p className="ds-section-subtitle">
              Visual breakdowns of core implementation mechanics, optimization tricks, and production systems patterns for {algo.name || selectedAlgo}.
            </p>
          </div>

          <div className="practical-ops-container">
            {/* Practical Operations Tabs */}
            <div className="ops-tabs-nav">
              <button
                className={`ops-tab-btn ${activePracticalOp === 'op1' ? 'active' : ''}`}
                onClick={() => setActivePracticalOp('op1')}
                type="button"
              >
                <span className="ops-tab-num">OP 1</span>
                <span>
                  {selectedAlgo === 'bubbleSort' && 'Early Termination (Swapped Flag)'}
                  {selectedAlgo === 'selectionSort' && 'Global Minimum Scan'}
                  {selectedAlgo === 'insertionSort' && 'In-Place Backward Shift'}
                  {selectedAlgo === 'mergeSort' && 'Two-Pointer Merge Routine'}
                  {selectedAlgo === 'quickSort' && 'Lomuto Partition Scheme'}
                  {selectedAlgo === 'linearSearch' && 'Sentinel Search Optimization'}
                  {selectedAlgo === 'binarySearch' && 'Midpoint Overflow Prevention'}
                </span>
              </button>

              <button
                className={`ops-tab-btn ${activePracticalOp === 'op2' ? 'active' : ''}`}
                onClick={() => setActivePracticalOp('op2')}
                type="button"
              >
                <span className="ops-tab-num">OP 2</span>
                <span>
                  {selectedAlgo === 'bubbleSort' && 'Floating/Bubbling Mechanism'}
                  {selectedAlgo === 'selectionSort' && 'Minimum Write Cycles (O(n))'}
                  {selectedAlgo === 'insertionSort' && 'Nearly-Sorted Adaptive Speed'}
                  {selectedAlgo === 'mergeSort' && 'Divide & Conquer Binary Tree'}
                  {selectedAlgo === 'quickSort' && 'Median-of-Three Pivot'}
                  {selectedAlgo === 'linearSearch' && 'Unsorted Stream Processing'}
                  {selectedAlgo === 'binarySearch' && 'Logarithmic Interval Halving'}
                </span>
              </button>

              <button
                className={`ops-tab-btn ${activePracticalOp === 'op3' ? 'active' : ''}`}
                onClick={() => setActivePracticalOp('op3')}
                type="button"
              >
                <span className="ops-tab-num">OP 3</span>
                <span>
                  {selectedAlgo === 'bubbleSort' && 'Inversion Count & Stability'}
                  {selectedAlgo === 'selectionSort' && 'Instability Demonstration'}
                  {selectedAlgo === 'insertionSort' && 'Timsort Standard Threshold'}
                  {selectedAlgo === 'mergeSort' && 'External Big Data Disk Sort'}
                  {selectedAlgo === 'quickSort' && 'Call Stack Depth O(log n)'}
                  {selectedAlgo === 'linearSearch' && 'CPU L1/L2 Cache Prefetching'}
                  {selectedAlgo === 'binarySearch' && 'Duplicate Boundary Search'}
                </span>
              </button>
            </div>

            {/* TAB 1 CONTENT */}
            {activePracticalOp === 'op1' && (
              <div className="op-visual-card">
                <div className="op-header-row">
                  <div className="op-info-col">
                    <h3>
                      {selectedAlgo === 'bubbleSort' && 'Early Termination Optimization'}
                      {selectedAlgo === 'selectionSort' && 'Global Minimum Scan'}
                      {selectedAlgo === 'insertionSort' && 'Card-in-Hand In-Place Backward Shift'}
                      {selectedAlgo === 'mergeSort' && 'Two-Pointer Merge Subroutine'}
                      {selectedAlgo === 'quickSort' && 'Lomuto Partitioning Mechanism'}
                      {selectedAlgo === 'linearSearch' && 'Sentinel Linear Search Optimization'}
                      {selectedAlgo === 'binarySearch' && 'Overflow-Safe Midpoint Arithmetic'}
                    </h3>
                    <p>
                      {selectedAlgo === 'bubbleSort' && 'Standard Bubble Sort executes O(n²) comparisons even if sorted. Adding a boolean swapped flag terminates immediately if no adjacent swaps occurred in a pass.'}
                      {selectedAlgo === 'selectionSort' && 'Scans the entire unsorted partition, compares each element against current minIdx, and executes exactly one single swap per outer iteration.'}
                      {selectedAlgo === 'insertionSort' && 'Stores the current element in a key variable and shifts all preceding greater elements one position to the right, then inserts key into the cleared hole.'}
                      {selectedAlgo === 'mergeSort' && 'Takes two pre-sorted halves [Left] and [Right] and uses two independent pointers to greedily select the smaller element into an output array in O(n).'}
                      {selectedAlgo === 'quickSort' && 'Iterates pointer j from low to high-1. If arr[j] < pivot, advances pointer i and swaps arr[i] with arr[j], placing pivot at index i+1.'}
                      {selectedAlgo === 'linearSearch' && 'Places the target at the final index as a sentinel value, removing the boundary check (i < n) on every single loop iteration.'}
                      {selectedAlgo === 'binarySearch' && 'Computing (low + high) / 2 overflows 32-bit signed integers when low + high > 2,147,483,647. Resolved via low + ((high - low) >> 1).'}
                    </p>
                  </div>
                  <span className="op-meta-pill">Core Implementation Routine</span>
                </div>

                <div className="op-stage-canvas">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%', alignItems: 'center' }}>
                    <div style={{ fontFamily: 'var(--mono)', fontSize: '0.82rem', color: '#38bdf8' }}>
                      Visual Execution Trace: {algo.meta.name}
                    </div>

                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
                      <div style={{ padding: '8px 14px', background: 'rgba(0, 230, 153, 0.15)', border: '1px solid #00e699', borderRadius: '6px', color: '#00e699', fontFamily: 'var(--mono)', fontWeight: 'bold' }}>
                        [Active Focus: A]
                      </div>
                      <span style={{ color: '#64748b', fontSize: '1.2rem' }}>&harr;</span>
                      <div style={{ padding: '8px 14px', background: 'rgba(56, 189, 248, 0.15)', border: '1px solid #38bdf8', borderRadius: '6px', color: '#38bdf8', fontFamily: 'var(--mono)' }}>
                        [Comparing: B]
                      </div>
                      <span style={{ color: '#64748b', fontSize: '1.2rem' }}>➔</span>
                      <div style={{ padding: '8px 14px', background: 'rgba(251, 191, 36, 0.15)', border: '1px solid #fbbf24', borderRadius: '6px', color: '#fbbf24', fontFamily: 'var(--mono)', fontWeight: 'bold' }}>
                        [Result State]
                      </div>
                    </div>
                  </div>
                </div>

                <div className="op-steps-flow">
                  <div className="op-step-box">
                    <span className="op-step-badge">STEP 1</span>
                    <p className="op-step-desc">Establish invariants and initialize loop index pointers.</p>
                  </div>
                  <div className="op-step-box">
                    <span className="op-step-badge">STEP 2</span>
                    <p className="op-step-desc">Execute comparison condition and perform required shift/swap.</p>
                  </div>
                  <div className="op-step-box">
                    <span className="op-step-badge">STEP 3</span>
                    <p className="op-step-desc">Advance boundary indices; check termination criteria.</p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2 CONTENT */}
            {activePracticalOp === 'op2' && (
              <div className="op-visual-card">
                <div className="op-header-row">
                  <div className="op-info-col">
                    <h3>
                      {selectedAlgo === 'bubbleSort' && 'Floating/Bubbling Step Mechanics'}
                      {selectedAlgo === 'selectionSort' && 'Minimizing Memory Writes'}
                      {selectedAlgo === 'insertionSort' && 'Adaptive O(n) Nearly-Sorted Performance'}
                      {selectedAlgo === 'mergeSort' && 'Divide & Conquer Recursion Tree'}
                      {selectedAlgo === 'quickSort' && 'Median-of-Three Pivot Selection'}
                      {selectedAlgo === 'linearSearch' && 'Streaming / Unsorted Input Processing'}
                      {selectedAlgo === 'binarySearch' && 'Logarithmic Interval Halving'}
                    </h3>
                    <p>
                      {selectedAlgo === 'bubbleSort' && 'Shows how each pass systematically floats the largest remaining unsorted element to the end partition, shrinking the active comparison window.'}
                      {selectedAlgo === 'selectionSort' && 'Demonstrates why Selection Sort performs at most n-1 writes throughout its entire run, making it ideal for memory with high write wear.'}
                      {selectedAlgo === 'insertionSort' && 'When elements are already close to their sorted position (at most k shifts away), each element shifts at most k times, yielding O(k × n) speed.'}
                      {selectedAlgo === 'mergeSort' && 'Visualizes the full binary division tree from size n down to single elements and the subsequent sorted recombining passes.'}
                      {selectedAlgo === 'quickSort' && 'Examines low, middle, and high elements to select the median value as pivot, eliminating the disastrous O(n²) sorted input penalty.'}
                      {selectedAlgo === 'linearSearch' && 'Analyzes when sorting is cost-prohibitive: for single queries on streaming or volatile data, a linear scan in O(n) beats O(n log n) sorting.'}
                      {selectedAlgo === 'binarySearch' && 'Illustrates how cutting the search interval in half at every comparison achieves exponential search space reduction.'}
                    </p>
                  </div>
                  <span className="op-meta-pill">Algorithmic Efficiency Pattern</span>
                </div>

                <div className="op-stage-canvas">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center', width: '100%' }}>
                    <div style={{ fontFamily: 'var(--mono)', fontSize: '0.82rem', color: '#00e699', fontWeight: 'bold' }}>
                      Efficiency Demonstration: {algo.meta.name}
                    </div>
                    <div style={{ padding: '10px 16px', background: 'rgba(0, 230, 153, 0.1)', border: '1px solid #00e699', borderRadius: '8px', color: '#00e699', fontFamily: 'var(--mono)', fontSize: '0.8rem' }}>
                      Optimal Sub-problem Strategy Verified &bull; Active Space Complexity: {algo.meta.spaceComplexity}
                    </div>
                  </div>
                </div>

                <div className="op-steps-flow">
                  <div className="op-step-box">
                    <span className="op-step-badge">MECHANISM</span>
                    <p className="op-step-desc">Reduces redundant comparisons and guarantees optimal execution steps.</p>
                  </div>
                  <div className="op-step-box">
                    <span className="op-step-badge">PRODUCTION USE</span>
                    <p className="op-step-desc">Integrated across language runtimes and high-performance search libraries.</p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3 CONTENT */}
            {activePracticalOp === 'op3' && (
              <div className="op-visual-card">
                <div className="op-header-row">
                  <div className="op-info-col">
                    <h3>
                      {selectedAlgo === 'bubbleSort' && 'Inversion Count & Stability Guarantee'}
                      {selectedAlgo === 'selectionSort' && 'Instability Demonstration'}
                      {selectedAlgo === 'insertionSort' && 'Timsort Standard Hybrid Architecture'}
                      {selectedAlgo === 'mergeSort' && 'External Big Data Sorting (Disk/SSD)'}
                      {selectedAlgo === 'quickSort' && 'Recursion Call Stack Depth Management'}
                      {selectedAlgo === 'linearSearch' && 'CPU L1/L2 Hardware Cache Streaming'}
                      {selectedAlgo === 'binarySearch' && 'Lower Bound & Upper Bound Duplicate Resolution'}
                    </h3>
                    <p>
                      {selectedAlgo === 'bubbleSort' && 'Because elements only swap adjacent neighbors and never swap across equal values, the relative order of duplicate elements is strictly preserved.'}
                      {selectedAlgo === 'selectionSort' && 'Demonstrates an example where duplicate keys are swapped across a distant index, altering their relative order and proving instability.'}
                      {selectedAlgo === 'insertionSort' && 'Explains why modern Timsort merges Insertion Sort for small runs (minrun 32-64) with Merge Sort for large scales.'}
                      {selectedAlgo === 'mergeSort' && 'Explains how database engines (PostgreSQL, SQLite) sort petabyte datasets using K-way merge trees streaming from secondary NVMe storage.'}
                      {selectedAlgo === 'quickSort' && 'Shows how recursing on the smaller partition first guarantees maximum stack depth O(log n), preventing Stack Overflow.'}
                      {selectedAlgo === 'linearSearch' && 'Demonstrates how hardware cache line prefetchers stream 64-byte blocks of memory into CPU registers ahead of execution.'}
                      {selectedAlgo === 'binarySearch' && 'Shows how modifying the condition target <= arr[mid] versus target < arr[mid] finds the first or last occurrence of duplicate items.'}
                    </p>
                  </div>
                  <span className="op-meta-pill">Systems Architecture Insight</span>
                </div>

                <div className="op-stage-canvas">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center', width: '100%' }}>
                    <div style={{ fontFamily: 'var(--mono)', fontSize: '0.82rem', color: '#fbbf24', fontWeight: 'bold' }}>
                      Systems Invariant: {algo.meta.name}
                    </div>
                    <div style={{ padding: '10px 16px', background: 'rgba(251, 191, 36, 0.1)', border: '1px solid #fbbf24', borderRadius: '8px', color: '#fbbf24', fontFamily: 'var(--mono)', fontSize: '0.8rem' }}>
                      Verified Stability &amp; Memory Safety Standards
                    </div>
                  </div>
                </div>

                <div className="op-steps-flow">
                  <div className="op-step-box">
                    <span className="op-step-badge">SYSTEMS IMPACT</span>
                    <p className="op-step-desc">Ensures deterministic behavior across multithreaded and memory-constrained environments.</p>
                  </div>
                  <div className="op-step-box">
                    <span className="op-step-badge">REAL-WORLD ENGINE</span>
                    <p className="op-step-desc">V8 JavaScript Engine, Linux Kernel, and C++ libc++ <code>std::sort</code>.</p>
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
            <h3 className="ds-section-title">Live Execution Playground</h3>
            <p className="ds-section-subtitle">
              Configure custom input arrays or random datasets, adjust execution playback speed, and step through each comparison and swap in real time.
            </p>
          </div>

          <AlgorithmSelector selected={selectedAlgo} onSelect={handleAlgoSelect} />

          <ArrayInput
            onArrayChange={handleArrayChange}
            needsTarget={algo.needsTarget}
            onTargetChange={handleTargetChange}
          />

          <div className="viz-run-row">
            <button className="viz-run-btn" onClick={handleRun}>
              Run visualization
            </button>
          </div>

          {currentStepData && (
            <div className="viz-message">
              <span className="viz-message-type">{currentStepData.type}</span>
              <span>{currentStepData.message}</span>
            </div>
          )}

          <ArrayBars step={currentStepData} array={array} />

          <Controls
            isPlaying={visualizer.isPlaying}
            isAtStart={visualizer.isAtStart}
            isAtEnd={visualizer.isAtEnd}
            speed={visualizer.speed}
            setSpeed={visualizer.setSpeed}
            onPlay={visualizer.play}
            onPause={visualizer.pause}
            onNext={visualizer.next}
            onPrevious={visualizer.previous}
            onReset={visualizer.reset}
            currentStep={visualizer.currentStep}
            totalSteps={visualizer.totalSteps}
            hasSteps={visualizer.totalSteps > 0}
          />

          <StatsPanel step={currentStepData} meta={algo.meta} />
        </section>

        {/* =========================================================
            SECTION 4: CODE IMPLEMENTATION
           ========================================================= */}
        <section id="code" className="ds-section">
          <div className="ds-section-header">
            <span className="ds-section-tag">04 // IMPLEMENTATION</span>
            <h3 className="ds-section-title">Code Implementation &amp; Step Trace</h3>
            <p className="ds-section-subtitle">
              Multi-language implementations (Pseudocode, Java, C++) with active line-by-line highlight tracking during animation.
            </p>
          </div>

          <CodeViewer
            meta={algo.meta}
            currentCodeLine={currentStepData?.codeLine ?? -1}
          />
        </section>

        {/* =========================================================
            SECTION 5: COMPLEXITY ANALYSIS & BIG-O
           ========================================================= */}
        <section id="complexity" className="ds-section">
          <div className="ds-section-header">
            <span className="ds-section-tag">05 // COMPLEXITY &amp; BIG-O</span>
            <h3 className="ds-section-title">Big-O Complexity Comparison</h3>
            <p className="ds-section-subtitle">
              Comprehensive performance trade-offs for all sorting and searching algorithms. Current active algorithm highlighted in emerald.
            </p>
          </div>

          <div className="complexity-table-box">
            <table className="complexity-table">
              <thead>
                <tr>
                  <th>ALGORITHM</th>
                  <th>BEST TIME</th>
                  <th>AVERAGE TIME</th>
                  <th>WORST TIME</th>
                  <th>SPACE</th>
                  <th>STABLE</th>
                  <th>IN-PLACE</th>
                </tr>
              </thead>
              <tbody>
                {ALL_ALGO_COMPLEXITY.map((item) => {
                  const isCurrent = item.key === selectedAlgo;
                  return (
                    <tr
                      key={item.key}
                      style={{
                        background: isCurrent ? 'rgba(0, 230, 153, 0.08)' : undefined,
                        borderLeft: isCurrent ? '3px solid #00e699' : undefined,
                      }}
                    >
                      <td>
                        <strong>{item.name}</strong>
                        {isCurrent && (
                          <span style={{ marginLeft: '8px', color: '#00e699', fontSize: '0.7rem' }}>
                            [ACTIVE]
                          </span>
                        )}
                      </td>
                      <td>
                        <span className={`comp-badge ${item.best.includes('log') || item.best === 'O(1)' ? 'fast' : 'med'}`}>
                          {item.best}
                        </span>
                      </td>
                      <td>
                        <span className={`comp-badge ${item.avg.includes('log') ? 'fast' : item.avg.includes('n²') ? 'slow' : 'med'}`}>
                          {item.avg}
                        </span>
                      </td>
                      <td>
                        <span className={`comp-badge ${item.worst.includes('n²') ? 'slow' : 'fast'}`}>
                          {item.worst}
                        </span>
                      </td>
                      <td>
                        <span className="comp-badge fast">{item.space}</span>
                      </td>
                      <td>{item.stable}</td>
                      <td>{item.inPlace}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Mark as Done */}
        <div className="ds-done-wrapper">
          <MarkAsDoneButton topicId={selectedAlgo} topicName={algo.name} />
        </div>
      </main>

      {/* Right Side Navigator Column */}
      <aside className="ds-sidebar-column">
        <AlgoNavigator
          selectedAlgo={selectedAlgo}
          onSelectAlgo={handleAlgoSelect}
        />
      </aside>
    </div>
  );
}
