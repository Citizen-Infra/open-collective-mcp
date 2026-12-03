import { defineRailway, github, project, service } from "railway/iac";

export const partial = "open-collective-mcp";

export default defineRailway(() => {
  const openCollectiveMcp = service("open-collective-mcp", {
    source: github("Citizen-Infra/open-collective-mcp", {
      branch: "master",
      checkSuites: false,
    }),
    build: {
      builder: "NIXPACKS",
      buildCommand: "npm run build",
      watchPatterns: [
        "src/**",
        "package.json",
        "package-lock.json",
        "tsconfig.json",
        ".railway/railway.ts",
      ],
    },
    deploy: {
      startCommand: "node dist/index.js",
      restartPolicyType: "ON_FAILURE",
      restartPolicyMaxRetries: 5,
    },
  });

  return project("Citizen Infra", {
    variables: { managed: false },
    resources: [openCollectiveMcp],
  });
});
