import './AlgoNavigator.css';

const ALGO_TOPICS = [
  {
    name: 'Sorting',
    icon: '⚡',
    subparts: [
      { key: 'bubbleSort', label: 'Bubble Sort', badge: 'O(n²)' },
      { key: 'selectionSort', label: 'Selection Sort', badge: 'O(n²)' },
      { key: 'insertionSort', label: 'Insertion Sort', badge: 'O(n²)' },
      { key: 'mergeSort', label: 'Merge Sort', badge: 'O(n log n)' },
      { key: 'quickSort', label: 'Quick Sort', badge: 'O(n log n)' },
    ],
  },
  {
    name: 'Searching',
    icon: '🔍',
    subparts: [
      { key: 'linearSearch', label: 'Linear Search', badge: 'O(n)' },
      { key: 'binarySearch', label: 'Binary Search', badge: 'O(log n)' },
    ],
  },
];

export default function AlgoNavigator({ selectedAlgo, onSelectAlgo }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelect = (key) => {
    onSelectAlgo(key);
    // Smoothly scroll to the top of the content when switching algorithm
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="algo-navigator-card" aria-label="Algorithm Topics Navigation">
      <div className="algo-nav-card-header">
        <span className="algo-nav-pulse-dot"></span>
        <span className="algo-nav-card-title">ALGORITHM TOPICS</span>
      </div>

      <div className="algo-nav-topics-list">
        {ALGO_TOPICS.map((topic) => (
          <div key={topic.name} className="algo-topic-section">
            {/* Topic Header (e.g. Sorting, Searching) */}
            <div className="algo-topic-header">
              <span className="algo-topic-icon">{topic.icon}</span>
              <span className="algo-topic-title">{topic.name}</span>
              <span className="algo-topic-count">{topic.subparts.length}</span>
            </div>

            {/* Sub-parts (e.g. Bubble Sort, Quick Sort, etc.) */}
            <div className="algo-subparts-list">
              {topic.subparts.map((sub) => {
                const isSelected = selectedAlgo === sub.key;
                return (
                  <button
                    key={sub.key}
                    type="button"
                    className={`algo-subpart-item ${isSelected ? 'active' : ''}`}
                    onClick={() => handleSelect(sub.key)}
                  >
                    <span className="algo-subpart-bullet"></span>
                    <span className="algo-subpart-name">{sub.label}</span>
                    <span className="algo-subpart-badge">{sub.badge}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="algo-nav-footer">
        <button
          className="algo-nav-back-top-btn"
          onClick={scrollToTop}
          type="button"
          title="Scroll back to top"
        >
          <span className="arrow-up">↑</span> Back to Top
        </button>
      </div>
    </nav>
  );
}
