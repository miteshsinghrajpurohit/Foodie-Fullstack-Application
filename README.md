# 🍽️ Foodie – Full Stack Food Ordering Application

**Foodie** is a containerized, production-ready **full stack food ordering application** built using **React, Node.js, MongoDB, Docker, and Kubernetes**.
The project follows a **microservice-oriented architecture** and supports both **Docker Compose** and **Kubernetes (K8s)** deployments.

---

## 📌 Project Overview

This project provides:

* A user-facing food ordering frontend
* An admin dashboard for application management
* A backend REST API
* A MongoDB database
* Dockerized services
* Kubernetes manifests for cloud-native deployment

It is designed for **real-world full stack development**, **DevOps workflows**, and **container orchestration practice**.

---


## ⚙️ Tech Stack

### Frontend & Admin

* React (Vite)
* JavaScript
* Axios
* React Router
* Nginx

### Backend

* Node.js
* Express.js
* MongoDB

### DevOps & Cloud Native

* Docker
* Docker Compose
* Kubernetes
* Nginx Ingress Controller

---

## 🔐 Environment Configuration For K8s

### Backend (`Backend/.env`)

```env
PORT=4000
MONGO_URI=mongodb://mongo:27017/foodie
FRONTEND_URL=
ADMIN_URL=
```

### Frontend & Admin

```env
VITE_API_BASE_URL=
```

---

## 🐳 Docker Deployment

### Prerequisites

* Docker
* Docker Compose

### Run Application

```bash
docker-compose up --build
```

### Stop Application

```bash
docker-compose down
```

---

## ☸️ Kubernetes Deployment

The `K8s/` folder contains **all Kubernetes manifests** required to deploy the application in a cluster.

### Kubernetes Components

* **Deployments**

  * MongoDB
  * Backend 
  * Frontend
  * Admin

---

### Deploy to Kubernetes

```bash
kubectl apply -f K8s/
```

### Check Status

```bash
kubectl get pods
kubectl get svc
kubectl get ingress
```
---

## 🧪 Local Development (Without Containers)

```bash
# Backend
cd Backend
npm install
npm run dev
```

```bash
# Frontend
cd Frontend
npm install
npm run dev
```

```bash
# Admin
cd Admin
npm install
npm run dev
```

---

