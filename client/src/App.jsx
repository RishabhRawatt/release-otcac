import React, { useState } from 'react';
import ReleaseList from './components/ReleaseList';
import ReleaseDetail from './components/ReleaseDetail';
import CreateRelease from './components/CreateRelease';

export const STEPS = [
  { id: "code_freeze",          label: "Code Freeze"                  },
  { id: "tests_passing",        label: "All Tests Passing"            },
  { id: "staging_deployed",     label: "Deployed to Staging"          },
  { id: "qa_sign_off",          label: "QA Sign-off"                  },
  { id: "changelog_updated",    label: "Changelog Updated"            },
  { id: "security_review",      label: "Security Review Completed"    },
  { id: "prod_deployed",        label: "Deployed to Production"       },
  { id: "smoke_tests",          label: "Smoke Tests Passed"           },
  { id: "monitoring_confirmed", label: "Monitoring & Alerts Confirmed" },
];

function App() {
  const [view, setView] = useState('list'); // 'list', 'detail', 'create'
  const [selectedReleaseId, setSelectedReleaseId] = useState(null);

  const navigate = (newView, id = null) => {
    setView(newView);
    setSelectedReleaseId(id);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>ReleaseCheck</h1>
        <p>Your all-in-one release checklist tool</p>
      </header>
      <main className="app-main">
        {view === 'list' && <ReleaseList onNavigate={navigate} />}
        {view === 'detail' && <ReleaseDetail releaseId={selectedReleaseId} onNavigate={navigate} />}
        {view === 'create' && <CreateRelease onNavigate={navigate} />}
      </main>
    </div>
  );
}

export default App;
