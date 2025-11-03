import React from 'react';

const CaseTimeline = ({ timeline }) => {
  return (
    <div>
      {timeline.map((t, idx) => (
        <div key={idx} style={{ borderLeft: '2px solid #ccc', margin: '10px', paddingLeft: '8px' }}>
          <div><strong>{t.status}</strong> <em>by {t.updatedBy}</em></div>
          <div>{t.note}</div>
          <div style={{ fontSize: '0.8em' }}>{new Date(t.timestamp).toLocaleString()}</div>
        </div>
      ))}
    </div>
  );
};

export default CaseTimeline;