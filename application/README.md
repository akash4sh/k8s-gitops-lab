# DevOps Hub

DevOps Hub is a lightweight DevOps resource and sample application for a Kubernetes GitOps lab. It gives you a visible release to track through container builds, rollouts, synchronization, and self-healing exercises.

## Features

- Home page with an introduction to DevOps, popular tools, and the lab's delivery workflow.
- A catalog of nine DevOps tools, each with an icon, category, and short description.
- A deployment page with seven fields sourced from one TypeScript configuration file.
- An About page covering the project's purpose, GitOps, and the frontend stack.
- Responsive layouts and keyboard-accessible navigation.

The frontend uses React, TypeScript, Vite, Tailwind CSS, and Lucide React. The production container serves the static build with unprivileged Nginx.

## Directory structure

```text
application/
├── public/                  # Optional static files copied as-is by Vite
├── src/
│   ├── assets/              # Optional assets imported by the frontend
│   ├── components/          # Shared layout and content components
│   ├── config/appConfig.ts  # Application and release metadata
│   ├── pages/               # Home, Deployment, and About
│   ├── App.tsx              # Route selection and shared layout
│   ├── main.tsx             # React entry point
│   └── index.css            # Tailwind and site styles
├── Dockerfile               # Multi-stage build
├── nginx.conf               # Port 8080, asset caching, and route fallback
├── .dockerignore
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```

## Local development

Use Node.js 22 and npm. From the repository root:

```sh
cd application
npm ci
npm run dev
```

Open the URL printed by Vite, usually http://localhost:5173.

## Production build

From `application/`:

```sh
npm run typecheck
npm run build
npm run preview
```

Vite writes the static build to `dist/`. The preview command serves that build locally for verification.

## Docker

With Docker running, execute these commands from `application/`:

```sh
docker build -t devops-hub:local .
docker run --rm -p 8080:8080 devops-hub:local
```

Open http://localhost:8080. Nginx runs as UID 101, listens on port 8080, and serves the application at direct URLs such as `/deployment`. The final image contains the static output and web server.

## Demonstrate an application update

Edit `src/config/appConfig.ts` to update the version, release name, environment, or deployment message. These values are bundled into the frontend at build time. Rebuild the container image to pick up changes.

Once the GitOps pipeline is in place, publish the rebuilt image under a new tag, update the image reference in the Kubernetes deployment configuration in Git, and let Argo CD sync the change. Open the Deployment page to confirm that the new build is serving the updated values. The deployment information describes the build configuration and does not query a running cluster.
