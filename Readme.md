# Server Components and client Components

# Example

Suppose Instagram homepage.

Server Component does:

```
Fetch Posts

Fetch User

Fetch Followers

Fetch Images
```

Client Component does:

```
Like ❤️

Comment

Share

Bookmark
```

---

# Why?

Because fetching data doesn't require clicking.

Server can do it.

---

# Example

Imagine YouTube.

Homepage.

What should happen?

Server:

```
Fetch Videos

Titles

Views

Channel

Thumbnail
```

Browser:

```
Play Button

Like

Subscribe

Comments

Volume Slider
```

---

See the pattern?

Anything that needs user interaction...

belongs to Client.

---

# Practical Example

Imagine

```
app/page.tsx
```

```tsx
async function getUsers() {
    const res = await fetch("https://jsonplaceholder.typicode.com/users")

    return res.json()
}

export default async function Home(){

    const users = await getUsers()

    return(

        <>
        <h1>Users</h1>

        {users.map((user)=>(
            <p key={user.id}>{user.name}</p>
        ))}

        </>

    )

}
```

Notice something?

No

```
useEffect()

useState()

Loading...

```

Nothing.

Why?

Because server already fetched everything.

Browser receives

```
<h1>Users</h1>

<p>Leanne</p>

<p>Ervin</p>

<p>Clementine</p>
```

Already prepared.

---

# If this was React

You'd write

```jsx
const [users,setUsers]=useState([])
```

then

```jsx
useEffect(()=>{
fetch(...)
},[])
```

Loading...

Wait...

Then display.

---

Next.js

Server already did all that.

---

# Real Life Analogy

Imagine Exam Results.

Option A

Principal prints everyone's marks.

Hands you report card.

(Server Component)

Option B

Principal gives you answer sheets.

Calculator.

Formula.

Pen.

Then asks

"Calculate your own result."

(Client Fetch)

😂😂

Which is better?

Obviously first.

---

# Why Server Components are Faster

Browser downloads less JavaScript.

Less JavaScript means

```
Less Memory

Less CPU

Less Battery

Less Loading
```

Everything becomes faster.

---

# Another Example

Netflix Homepage.

Server

```
Movie List

Genres

Poster

Description
```

Browser

```
Hover Animation

Play Trailer

Add to Watchlist

Like
```

---

# Rule

Ask yourself one question.

> Does this need user interaction?

If NO

Server Component.

If YES

Client Component.

---

# Another Rule

Ask

Does this need browser APIs?

Like

```
window

document

localStorage

navigator

sessionStorage
```

Those only exist inside browser.

So

Client Component.

---

# Key Notes (Exam-Friendly)

### What is a Server Component?

* Runs on the **server**, not in the browser.
* Default component in the **App Router** (`app/` directory).
* Can fetch data directly using `await fetch()`.
* Sends ready-made HTML to the browser.
* Results in less JavaScript being downloaded.
* Improves performance, SEO, and initial page load.

### What is a Client Component?

* Runs in the **browser**.
* Must start with `"use client"`.
* Used for interactivity such as button clicks, forms, animations, and state updates.
* Supports React hooks like `useState`, `useEffect`, and `useRef`.
* Can access browser APIs like `window`, `document`, and `localStorage`.

### Simple Decision Rule

Use a **Server Component** when:

* Displaying data
* Fetching from a database or API
* Rendering static content
* You don't need user interaction

Use a **Client Component** when:

* Handling clicks
* Managing forms
* Using React hooks
* Accessing browser APIs
* Creating animations or live updates

---

