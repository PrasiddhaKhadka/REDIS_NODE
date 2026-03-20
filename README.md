# 🔴 Redis Caching — Learning Project

A hands-on exploration of Redis as a caching layer for a Node.js REST API, benchmarked with [autocannon](https://github.com/mcollina/autocannon).

---

## 📌 What This Project Does

This project wraps a product listing API (`/api/products`) with Redis caching to explore the real-world performance impact of in-memory caching. It compares response times and throughput with and without category filtering, using Redis to serve repeated queries from cache rather than hitting the database on every request.

---

## 🧱 Stack

| Layer       | Technology        |
|-------------|-------------------|
| Runtime     | Node.js           |
| HTTP Server | Express (or Fastify) |
| Cache       | Redis             |
| Benchmarking | autocannon       |

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- Redis running locally (`redis-server`)

### Install & Run

```bash
# Install dependencies
npm install

# Start Redis (if not already running)
redis-server

# Start the API server
node server.js

# Run benchmarks
node benchmark.js
```

---

## 📡 API Endpoints

| Method | Endpoint                             | Description               |
|--------|--------------------------------------|---------------------------|
| GET    | `/api/products`                      | Fetch all products        |
| GET    | `/api/products?category=Computers`   | Fetch filtered by category |

---

## 📊 Benchmark Results

Benchmarked with **autocannon** — 100 concurrent connections over **30 seconds**.

### 🔹 All Products (No Filter)

| Metric           | Value        |
|------------------|--------------|
| Total Requests   | 244,872      |
| Avg Req/sec      | 8,162        |
| Avg Latency      | 11.74 ms     |
| p99 Latency      | 31 ms        |
| Max Latency      | 164 ms       |
| Throughput (avg) | ~30.9 MB/s   |
| Errors           | 0            |

### 🔹 Filtered by Category (`?category=Computers`)

| Metric           | Value        |
|------------------|--------------|
| Total Requests   | 315,567      |
| Avg Req/sec      | 10,519       |
| Avg Latency      | 8.94 ms      |
| p99 Latency      | 22 ms        |
| Max Latency      | 184 ms       |
| Throughput (avg) | ~6.4 MB/s    |
| Errors           | 0            |

### ⚡ Head-to-Head

| Scenario    | Req/sec    | Avg Latency |
|-------------|------------|-------------|
| No Filter   | 8,162      | 11.74 ms    |
| With Filter | **10,519** | **8.94 ms** |

> The filtered endpoint is **~29% faster** in req/sec and **~24% lower** in latency, likely because cached filter results are smaller payloads and quicker to serialize.

---

## 🧠 Key Learnings

- **Redis dramatically reduces latency** for repeated queries by short-circuiting database calls.
- **Smaller payloads = faster responses** — filtered results have lower throughput in bytes but higher request throughput.
- **Cache key design matters** — category filters need to be part of the cache key to avoid stale/wrong data.
- **Zero errors under load** — Redis caching helps stabilize performance under high concurrency.
- **p99 vs avg latency** — averages can be misleading; tail latency (p99) is the truer measure of user-facing performance under stress.

---

## 📂 Project Structure

```
redis/
├── server.js          # Express API server with Redis caching
├── benchmark.js       # autocannon benchmark script
├── package.json
└── README.md
```

---

## 📝 Notes

- Cache TTL and invalidation strategy are not yet implemented — a natural next step.
- Warmup phase (10s) is included in the benchmark script before recording results.
- All benchmarks run locally; production numbers would vary based on network and Redis deployment.

---

## 🔮 What's Next

- [ ] Add cache TTL and expiry logic
- [ ] Implement cache invalidation on data mutations (POST/PUT/DELETE)
- [ ] Try Redis Cluster for horizontal scaling
- [ ] Add cache hit/miss logging and monitoring
- [ ] Explore Redis data structures (Sorted Sets, Hashes) for more complex queries
