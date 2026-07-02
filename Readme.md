## Next.js Middleware – Important Bullet Points

* Middleware runs **before** a request reaches a page, route handler, or API.
* It acts as a **gatekeeper** between the client and your application.
* Middleware is created in **`middleware.ts`** or **`middleware.js`**.
* It receives a **`NextRequest`** object and returns a **`NextResponse`**.
* Use **`NextResponse.next()`** to allow the request to continue.
* Use **`NextResponse.redirect()`** to send users to another page.
* Use **`NextResponse.rewrite()`** to serve a different page without changing the URL.
* Middleware can **read cookies, headers, URL, and query parameters**.
* Middleware can **set, update, or delete cookies**.
* Use **`matcher`** to specify which routes should run the middleware.
* Common use cases include **authentication, authorization, route protection, logging, redirects, and internationalization (i18n)**.
* If Middleware returns a response, the requested page or API **does not execute**.
* Middleware should be **lightweight and fast**; avoid heavy business logic or database operations.
* Middleware runs **before Server Components and Route Handlers**.
* **Rule of Thumb:** Use Middleware for **request-level decisions**, not application business logic.
