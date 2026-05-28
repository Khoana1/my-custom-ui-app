import React, { useState, useEffect } from 'react';

function TunnelStatus() {
  const [time, setTime] = useState(new Date().toLocaleTimeString('vi-VN'));

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString('vi-VN'));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="tunnel-status">
      <h4>Forge Tunnel Active</h4>
      <p>
        Component rendered at <span className="timestamp">{time}</span>
      </p>
      <p>
        Hot-reload enabled — edit CSS or JSX, changes appear instantly without
        deploy.
      </p>
    </div>
  );
}

export default TunnelStatus;
