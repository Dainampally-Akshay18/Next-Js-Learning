# Next.js SSR & SSG Notes 

---

# 1. Server-Side Rendering (SSR)

### Definition

* HTML is generated **on every user request**.
* The server fetches the latest data each time.
* Suitable for dynamic content.

---

### Flow

```
User Request
      ↓
Next.js Server
      ↓
Fetch Latest Data
      ↓
Generate HTML
      ↓
Send HTML to Browser
```

---

### Code Example

```tsx
// app/users/page.tsx

async function getUsers() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/users",
    {
      cache: "no-store",
    }
  );

  return res.json();
}

export default async function UsersPage() {
  const users = await getUsers();

  return (
    <div>
      <h1>Users</h1>

      {users.map((user: any) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}
```

---

### Key Points

* HTML generated on every request.
* Always shows fresh data.
* Good for frequently changing content.
* Slower than SSG.
* Higher server load.
* Excellent SEO.

---

### Uses

* User Dashboard
* Banking Applications
* Stock Market
* Live Weather
* Admin Panel

---

# 2. Static Site Generation (SSG)

### Definition

* HTML is generated **during build time**.
* Same HTML is served to every user.
* No data fetching on each request.

---

### Flow

```
Build Project
      ↓
Fetch Data
      ↓
Generate HTML
      ↓
Store HTML
      ↓
User Visits
      ↓
Serve Static HTML
```

---

### Code Example

```tsx
// app/posts/page.tsx

async function getPosts() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts"
  );

  return res.json();
}

export default async function PostsPage() {
  const posts = await getPosts();

  return (
    <div>
      <h1>Posts</h1>

      {posts.slice(0, 10).map((post: any) => (
        <p key={post.id}>{post.title}</p>
      ))}
    </div>
  );
}
```

---

### Key Points

* HTML generated once during build.
* Very fast page loading.
* Low server load.
* Excellent SEO.
* Content may become outdated until rebuilt (or revalidated).

---

### Uses

* Blog
* Portfolio
* Documentation
* Landing Page
* About Page
* Contact Page

---

# SSR vs SSG

| Feature        | SSR                   | SSG                    |
| -------------- | --------------------- | ---------------------- |
| Full Form      | Server-Side Rendering | Static Site Generation |
| HTML Generated | Every request         | Build time             |
| Data           | Fresh every request   | Static                 |
| Speed          | Slower                | Faster                 |
| Server Load    | High                  | Low                    |
| SEO            | Excellent             | Excellent              |
| Best For       | Dynamic pages         | Static pages           |

---

# How to Identify in Code

### SSR

```tsx
fetch(url, {
  cache: "no-store",
});
```

**Meaning:** Fetch fresh data on every request.

---

### SSG

```tsx
fetch(url);
```

or

```tsx
fetch(url, {
  cache: "force-cache",
});
```

**Meaning:** Cache data and generate the page statically (when eligible).

---

# Advantages of SSR

* Fresh data every request.
* Better for personalized content.
* Good SEO.
* Handles frequently changing data.

---

# Disadvantages of SSR

* Slower response time.
* Higher server usage.
* Increased hosting cost.

---

# Advantages of SSG

* Extremely fast.
* Better performance.
* Low server load.
* Can be served through a CDN.
* Excellent SEO.

---

# Disadvantages of SSG

* Data can become outdated.
* Requires rebuilding or revalidation for updates.

---

# One-Line Exam Definitions

### SSR

> **Server-Side Rendering (SSR)** is a rendering method in which HTML is generated on the server for every user request, ensuring the latest data is displayed.

### SSG

> **Static Site Generation (SSG)** is a rendering method in which HTML is generated at build time and served as a static page to all users.

---

# Exam Tip (Easy to Remember)

* **SSR = S**erver generates page **S**ometimes? ❌ → **Every request** ✅
* **SSG = S**tatic page generated **once during build** and reused.

A simple memory trick:

* **SSR → Fresh Data → Dynamic Websites**
* **SSG → Fast Pages → Static Websites**
