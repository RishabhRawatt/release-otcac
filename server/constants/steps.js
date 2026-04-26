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

export function computeStatus(stepsState) {
  const values = Object.values(stepsState || {});
  const completedCount = values.filter(Boolean).length;

  if (completedCount === 0)               return "planned";
  if (completedCount === STEPS.length)    return "done";
  return "ongoing";
}
