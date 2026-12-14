# cs465-fullstack
# Travlr Getaways – CS-465 Full Stack Development I

**Author:** Binal Patel
**Course:** CS-465 Full Stack Development I, Southern New Hampshire University
**Stack:** MongoDB, Express, Angular, Node.js (MEAN)

## Project Overview

Travlr Getaways is a full stack travel booking application with two sides:

- **Customer site:** Built with Express and Handlebars, it lets travelers browse trips, rooms, meals, news, and contact information.
- **Admin site:** An Angular single-page application (SPA) where authenticated administrators add, edit, and manage trips.

Both sides use a shared REST API backed by a MongoDB database. In the final iteration I secured the admin side with JSON Web Token (JWT) authentication.

### Running the Project

```bash
# Backend (Express + API)
cd travlr
npm install
npm start            # http://localhost:3000

# Admin SPA (Angular)
cd app_admin
npm install
ng serve             # http://localhost:4200
```

MongoDB must be running locally, and the database can be seeded with `node app_server/models/seed.js`.

---

## Architecture

**Compare and contrast the types of frontend development used: Express HTML, JavaScript, and the SPA.**

The project started as a static HTML website. I converted those pages into Express routes with Handlebars templates. The server renders each page and sends the browser complete HTML on every request. That approach is simple and SEO-friendly, but every click means a full page reload. Partials (header and footer) cut down on duplicated markup. JavaScript then moved the customer side from hardcoded data to dynamic content, as the controllers began pulling trip data from the API rather than from a static JSON file.

The admin side is an Angular SPA, and it works very differently. The browser loads the application once. After that, Angular handles routing on the client and requests only JSON data from the API, updating the page without reloading it. This gives administrators a faster, more app-like experience. The trade-off is more complexity: components, services, routing, and state all live in the browser. To sum up, Express/Handlebars puts the rendering on the server, while the SPA puts it on the client.

**Why did the backend use a NoSQL MongoDB database?**

MongoDB stores data as flexible, JSON-like documents. That maps directly onto the JavaScript objects used everywhere else in the MEAN stack, so there is no translation layer between the database, the Node/Express server, and the Angular frontend. Trip records are self-contained documents (code, name, length, start date, resort, price, image, description) and need no complex joins, so a document model fits them well. MongoDB's schema flexibility also made it easy to change the data model during development, and Mongoose gave me schema validation and an easy query interface on top of it.

---

## Functionality

**How is JSON different from JavaScript, and how does JSON tie together the frontend and backend?**

JavaScript is a programming language with variables, functions, logic, and behavior. JSON (JavaScript Object Notation) is only a text format for structuring data. It borrows JavaScript's object syntax, but it has strict rules (keys in double quotes, no functions, no comments), and nearly every language can read it. JSON is the shared language of this application. MongoDB stores documents in a JSON-like format (BSON), the Express API sends and receives JSON over HTTP, and both the Handlebars customer site and the Angular admin SPA consume that same JSON. Because every layer speaks JSON, the frontend and backend can be developed and changed independently, as long as the data contract stays the same.

**Instances of refactoring to improve functionality and efficiency, and the benefits of reusable UI components.**

- **Static HTML to Handlebars templates:** Shared elements such as the header and footer were moved into partials, removing repeated code across pages.
- **Hardcoded JSON to database-driven content:** I first moved the trip data into a JSON file and then into MongoDB, served through the API, so content changes no longer need code changes.
- **Controllers calling the API:** The customer-side controllers now call the REST API instead of querying the database directly, so the customer and admin sides use the same data source.
- **Angular services:** All HTTP calls were consolidated into a single `TripDataService`, and authentication logic went into an `AuthenticationService`, keeping components lean.
- **Reusable `trip-card` component:** One component displays each trip in the admin listing.

Reusable UI components ensure a consistent look and behavior, reduce duplicated code, make the app easier to test and maintain, and let a fix or design change in one place carry through the whole app. They also speed up development, because new features can be built from existing pieces.

---

## Testing

**Explain your understanding of methods, endpoints, and security in a full stack application.**

**Methods** are the HTTP verbs that define the action a request performs: `GET` retrieves data, `POST` creates it, `PUT` updates it, and `DELETE` removes it. **Endpoints** are the URLs those methods target, such as `GET /api/trips` (all trips), `GET /api/trips/:tripCode` (a single trip), `POST /api/trips` (add a trip), `PUT /api/trips/:tripCode` (update a trip), plus `POST /api/register` and `POST /api/login` for authentication.

I tested each endpoint with Postman and the browser to confirm correct status codes (200, 201, 400, 401, 404), correct JSON responses, and proper error handling. I also checked that the data in MongoDB changed as expected after each create and update.

**Security** added a layer that made testing harder. User passwords are stored as salted hashes, never in plain text. A successful login returns a JWT. The routes that change data (`POST` and `PUT` on trips) are protected by middleware that validates the token. To test those routes, I first had to call the login endpoint, copy the returned token, and include it in the `Authorization: Bearer <token>` header. I also tested the negative cases, confirming that requests with a missing, expired, or tampered token were rejected with a 401. On the Angular side, an HTTP interceptor attaches the token to outgoing requests automatically, and the UI hides edit and add options from users who aren't logged in. Security has to be enforced on the server, though: hiding a button on the client is not enough.

---

## Reflection

**How has this course helped you reach your professional goals? What skills have you learned, developed, or mastered that make you a more marketable candidate?**

I am pursuing a career in information security, with a focus on GRC, security analysis, and IT audit. This course gave me a hands-on view of how a modern web application is actually built, from the database to the browser. That matters in security work, because you can't assess or protect what you don't understand. Building the authentication layer myself showed me in practice how password hashing, JWTs, protected routes, and server-side validation work, and where applications commonly fail when those controls are missing or misconfigured.

Skills I developed in this course:

- Building a full MEAN stack application (MongoDB, Express, Angular, Node.js)
- Designing and testing RESTful APIs with Postman
- Data modeling with MongoDB and Mongoose
- Server-side rendering with Handlebars and client-side SPA development with Angular and TypeScript
- Implementing secure authentication with hashed credentials and JWT
- Version control with Git and GitHub, using a branch for each module
- Refactoring for reusability and maintainability

Together with my database work in CS-340 and my security coursework, this project gives me a portfolio piece that shows I can build, test, and secure a working application. That combination of development and security knowledge makes me a stronger candidate for security analyst and application security roles, where understanding how systems are built is key to evaluating their risks.
