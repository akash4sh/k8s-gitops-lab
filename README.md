# Kubernetes GitOps Lab

Use **DevOps Hub**, a small React website, to learn how a code change reaches Kubernetes through GitOps. Git holds the desired deployment state, including the container image to run. Argo CD watches Git and reconciles your local cluster with that state.

```text
Push application code → GitHub Actions builds and publishes an image to GHCR
                      → Actions commits the new image reference to Git
                      → Argo CD syncs that commit to your local Kubernetes cluster
```

## Prerequisites (Ubuntu)

- Git and a GitHub account with permission to manage your copy of the repository.
- Docker Engine installed and running. [Install Docker Engine on Ubuntu](https://docs.docker.com/engine/install/ubuntu/)
- `kubectl` to inspect the cluster and register the Argo CD Application. [Install kubectl on Linux](https://kubernetes.io/docs/tasks/tools/install-kubectl-linux/)
- A local Kubernetes cluster using Minikube or kind. [Install Minikube](https://minikube.sigs.k8s.io/docs/start/) · [kind quick start](https://kind.sigs.k8s.io/docs/user/quick-start/)
- Argo CD installed in your local cluster during setup below.

The workflow publishes a `linux/amd64` image. If your cluster runs on ARM64, update the workflow's build platform to match your nodes.

Node.js 22 and npm are only needed if you want to run the frontend locally. GitHub Actions installs Node.js on its runner. See the [application README](application/README.md).

## Repository layout

| Path | Purpose |
|---|---|
| [`application/`](application/) | Frontend source and Dockerfile |
| [`k8s/`](k8s/) | Namespace, Deployment, and Service |
| [`argocd/application.yaml`](argocd/application.yaml) | Tells Argo CD which repository, branch, and directory to watch |
| [`.github/workflows/build-and-push.yml`](.github/workflows/build-and-push.yml) | Builds and publishes the image and updates its reference in Git |

## Set up the lab

### 1. Prepare your GitHub repository

1. Fork this repository if you’re following the lab in your own account. Clone your copy. In `argocd/application.yaml`, set `spec.source.repoURL` to your fork's HTTPS URL and commit the change to `main`. Keep `targetRevision: main` and `path: k8s`.
2. In **Settings → Actions → General**, enable GitHub Actions and make sure your policy allows the checkout, Node.js, and Docker actions used by the workflow. The workflow requests `contents: write` and `packages: write` through its built-in `GITHUB_TOKEN`. [GitHub Actions settings](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-github-actions-settings-for-a-repository)
3. Check for rules that apply to `main`. In the repository's **Settings**, open **Rulesets** under **Code, planning, and automation**. You can also append `/rules` to the repository URL to view active rulesets. Check **Settings → Branches** for classic branch protection. This lab uses direct pushes for the bot's manifest commit. If your repository requires pull requests, the update step needs a PR-based workflow. [GitHub ruleset settings](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/managing-rulesets-for-a-repository)

### 2. Create the local cluster and install Argo CD

For a new lab cluster, choose one option.

**Minikube with Docker**

```sh
minikube start --driver=docker
```

**kind**

```sh
kind create cluster --name gitops-lab
```

If you already have a local cluster, use its context. Before installing Argo CD, confirm that `kubectl` points to your lab and that the node is ready.

```sh
kubectl config current-context
kubectl get nodes
```

Install Argo CD in the selected cluster using the [official local setup guide](https://argo-cd.readthedocs.io/en/stable/try_argo_cd_locally/).

#### Open the Argo CD UI

After installation, wait for the Argo CD server and start a port-forward. Leave this terminal running while you use the UI.

```sh
kubectl -n argocd rollout status deployment/argocd-server
kubectl -n argocd port-forward service/argocd-server 8080:443
```

In a second terminal, retrieve the initial admin password:

```sh
kubectl -n argocd get secret argocd-initial-admin-secret \
  -o jsonpath='{.data.password}' | base64 -d
printf '\n'
```

Open <https://localhost:8080> and sign in as `admin` with the password printed above. The default local installation uses a self-signed certificate, so your browser may show a certificate warning. If you already changed the password, use your current password. [Argo CD access and login](https://argo-cd.readthedocs.io/en/stable/getting_started/#3-access-argo-cd)

### 3. Publish the first image

1. With the workflow file on `main`, open **Actions → Build and publish DevOps Hub → Run workflow** and select `main`. A manual run lets you start the pipeline even when the latest commit contains only setup changes.
2. After the run, look for the `devops-hub` package on your GitHub profile. The image is named `ghcr.io/<lowercase-github-owner>/devops-hub:<12-character-commit-sha>`. The tag identifies the source commit, and the image records the full SHA in its metadata. A rerun can reuse the image for the same commit.
3. Keep the GHCR package private. If the package already existed and the workflow lacked access, add the repository with **Write** access under **Manage Actions access** and rerun the workflow. [GitHub package access and visibility](https://docs.github.com/en/packages/learn-github-packages/configuring-a-packages-access-control-and-visibility)
4. On `main`, check for a `chore(gitops): update DevOps Hub image to …` commit. It should update only the image field in [`k8s/02-deployment.yaml`](k8s/02-deployment.yaml). That commit falls outside the workflow's `application/**` trigger.

### 4. Let Argo CD deploy the app

Before registering the Application, create the registry Secret in the same namespace as the Deployment. Create a GitHub **personal access token (classic)** with `read:packages` using an account that can read the private package. From the repository root, run these commands in Bash and enter that account's username and token when prompted. [GHCR authentication](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry)

```bash
kubectl apply -f k8s/01-namespace.yaml
read -r -p 'GitHub username: ' GHCR_USERNAME
read -r -s -p 'GHCR read token: ' GHCR_TOKEN
printf '\n'
kubectl -n devops-hub create secret docker-registry ghcr-pull-secret \
  --docker-server=ghcr.io \
  --docker-username="$GHCR_USERNAME" \
  --docker-password="$GHCR_TOKEN"
unset GHCR_TOKEN
```

The Deployment references `ghcr-pull-secret` by name. Keep the token and the Secret contents out of Git. GitHub Actions uses its own built-in `GITHUB_TOKEN` to publish the image. [Kubernetes private image pulls](https://kubernetes.io/docs/tasks/configure-pod-container/pull-image-private-registry/)

From the repository root, register the Application once. Argo CD reads the manifests in `k8s/` from Git and applies them to the cluster.

```sh
kubectl apply -f argocd/application.yaml
```

Wait for **Synced** and **Healthy** in the Argo CD UI, then confirm which image is running and open the app:

```sh
kubectl -n devops-hub rollout status deployment/devops-hub
kubectl -n devops-hub get deployment devops-hub -o jsonpath='{.spec.template.spec.containers[0].image}{"\n"}'
kubectl -n devops-hub port-forward service/devops-hub 8081:80
```

With the port-forward running, open <http://localhost:8081>.

## Try an update

1. Pull the latest `main` to pick up the bot's manifest commit. Change the deployment message in [`application/src/config/appConfig.ts`](application/src/config/appConfig.ts), then commit and push to `main`.
2. In GitHub Actions, watch the workflow install dependencies, run any available tests, build the frontend, and publish a new SHA-tagged image. The current frontend build includes TypeScript checking.
3. Follow the bot's manifest commit in GitHub and watch Argo CD sync it. Open the **Deployment** page in DevOps Hub and check for your new message. If the port-forward stopped during the rollout, start it again.

To see **self-healing**, temporarily scale the lab Deployment to two replicas and watch Argo CD restore the single replica declared in Git:

```sh
kubectl -n devops-hub scale deployment/devops-hub --replicas=2
kubectl -n devops-hub get deployment devops-hub --watch
```

## Troubleshooting

| Symptom | What to check |
|---|---|
| No workflow run | Confirm the push was to `main` and changed `application/`. You can also run the workflow manually on `main`. |
| Frontend check or Docker build fails | Open the failed GitHub Actions step. Locally, run `npm ci` and `npm run build` from `application/`, or `docker build -f application/Dockerfile application/` from the repository root. |
| GHCR rejects the push | Verify the package's **Manage Actions access** settings and any organization publishing policy. |
| The bot cannot push to `main` | Check the branch rules and the workflow token's `contents: write` permission. Resolve the restriction and rerun the workflow. |
| Argo CD does not show the new image | Check the Application's repository URL, branch `main`, and path `k8s/`. Refresh the Application and review its sync status. |
| Pods show `ImagePullBackOff` | Run `kubectl -n devops-hub describe pods -l app.kubernetes.io/name=devops-hub`. Check that the tag exists, `ghcr-pull-secret` exists in `devops-hub`, its token can read the package, and the image matches the node architecture. |
