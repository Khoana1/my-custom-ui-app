import React, { useEffect, useState } from 'react';
import TunnelStatus from './components/TunnelStatus.jsx';
import './App.css';

const isInsideForge = window.self !== window.top;

function App() {
  const [data, setData] = useState(null);
  const [standalone, setStandalone] = useState(false);

  const handleFetchSuccess = (data) => {
    setData(data);
    if (data.length === 0) {
      throw new Error('No labels returned');
    }
  };
  const handleFetchError = () => {
    console.error('Failed to get label — running outside Jira?');
    setStandalone(true);
    setData(['bug', 'frontend', 'urgent']);
  };

  useEffect(() => {
    if (!isInsideForge) {
      setStandalone(true);
      setData(['bug', 'frontend', 'urgent']);
      return;
    }

    let subscription;
    import('@forge/bridge').then(({ invoke, events }) => {
      const fetchLabels = async () => invoke('fetchLabels');
      fetchLabels().then(handleFetchSuccess).catch(handleFetchError);

      subscription = events.on('JIRA_ISSUE_CHANGED', () => {
        fetchLabels().then(handleFetchSuccess).catch(handleFetchError);
      });
    });

    return () => {
      if (subscription) {
        subscription.then((sub) => sub.unsubscribe());
      }
    };
  }, []);

  if (!data) {
    return (
      <div className="app-container">
        <div className="loading-state">
          <div className="spinner" />
          <span>Loading labels...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <div className="app-header">
        <h3>Issue Labels</h3>
        <TunnelStatus>Hello World</TunnelStatus>
        {standalone && <span className="standalone-badge">Dev Mode</span>}
      </div>

      <div className="labels-section">
        {data.length > 0 ? (
          data.map((label, i) => (
            <span className="label-badge" key={i}>s
              {label}
            </span>
          ))
        ) : (
          <span className="no-labels">No labels assigned</span>
        )}
      </div>

      <TunnelStatus />
    </div>
  );
}

export default App;
