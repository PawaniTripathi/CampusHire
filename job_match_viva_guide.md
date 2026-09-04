# 🎓 Viva Study Guide: AI Job Match Score Feature

This guide explains the entire architecture, request flow, and file-by-file breakdown of the AI Job Match feature we built. Use this to prepare for your project evaluation or viva.

---

## 1. High-Level System Flow (The "Big Picture")

**Q: "Can you explain how the Job Match feature works from start to finish?"**

**Your Answer:**
"The feature calculates how well a student's skills match the required skills of a job posting. 
1. When a logged-in student views a **Job Card** or **Job Details** page, the React frontend detects their role.
2. It calls a dedicated API helper (`matchApi.js`) and sends the student's skills and the job's skills in a POST request.
3. This request hits our Express server (`server.js`), passes through authentication and role-checking middleware, and reaches the `matchRoutes.js` router.
4. The router forwards it to `matchController.js`. 
5. Inside the controller, we attempt to call the **OpenAI API** to intelligently compare the skills (e.g., treating 'React' and 'ReactJS' as a match).
6. **Crucially, we have a robust fallback mechanism.** If the AI API key is missing or the request times out, it falls back to a plain JavaScript calculation (case-insensitive exact string matching) so the app never crashes.
7. The backend returns a JSON object with a `matchPercent` and a `reason`.
8. The frontend receives this and passes it to a reusable `MatchBadge.jsx` UI component, which dynamically changes color based on the score and displays the reason on hover or inline."

---

## 2. File-by-File Breakdown

### A. The Backend Structure

#### 1. `backend/server.js` (The Entry Point)
**What we did:** Added `const matchRoutes = require("./routes/matchRoutes");` and mounted it using `app.use("/api/match-score", matchRoutes);`.
**Viva Point:** "We mounted the new match route onto our main Express application instance. This acts as the entry point for all incoming requests targeting `/api/match-score`."

#### 2. `backend/routes/matchRoutes.js` (The Router)
**What it does:** It creates an isolated Express Router just for this feature.
**Code Flow:**
```javascript
router.post(
  "/",
  authMiddleware,
  roleMiddleware("student"),
  calculateMatchScore
);
```
**Viva Point:** "I separated the routing logic to keep the codebase modular. Notice how we chained middlewares: first `authMiddleware` validates the JWT token, then `roleMiddleware("student")` ensures only students can access this feature (recruiters shouldn't need a match score for themselves). Only if both pass, it proceeds to the controller."

#### 3. `backend/controllers/matchController.js` (The Core Logic)
**What it does:** The brains of the operation. Extracts skills from `req.body` and returns a score.
**Code Flow:**
- **The Fallback:** A `calculateFallback()` function is defined first. It iterates over the required `jobSkills` and checks if they exist in `studentSkills` using `.includes()` and `.toLowerCase()`. It calculates `(overlapCount / jobSkills.length) * 100`.
- **The AI Call:** It checks for `process.env.AI_API_KEY`. If present, it creates a prompt instructing the AI to compare the two arrays and return a strictly formatted JSON string.
- **The Fetch:** It uses native `fetch()` to call OpenAI. We added an `AbortSignal.timeout(5000)` to ensure that if the AI takes longer than 5 seconds, the request aborts, throws an error, and triggers the local fallback instead of leaving the user hanging.
**Viva Point:** "The most important part of this controller is fault tolerance. I designed it so that external AI API failures do not bring down our application. By using a Try-Catch block around the fetch request and checking for the API key, the system seamlessly switches to a mathematical fallback if anything goes wrong."

#### 4. `backend/.env` & `backend/.env.example`
**What we did:** Added the `AI_API_KEY` variable.
**Viva Point:** "We added the key to the environment variables to keep sensitive API keys out of our source code for security purposes."

---

### B. The Frontend Structure

#### 5. `frontend/src/api/matchApi.js` (The API Helper)
**What it does:** A small, specialized file using Axios to make the HTTP POST request to our new backend route.
**Viva Point:** "I created a dedicated API helper to separate data-fetching logic from the UI components. This keeps components clean and makes the API call reusable across different pages."

#### 6. `frontend/src/components/MatchBadge.jsx` (The UI Component)
**What it does:** Takes `matchPercent` and `reason` as props. It uses `if/else` logic to assign Tailwind CSS color classes (Green for >= 80, Yellow for >= 50, Red for < 50).
**Viva Point:** "This is a dumb/presentational component. It doesn't fetch its own data; it only renders what it is given. I used Tailwind to create a visually appealing badge and added a conditional render: it can either show the 'reason' string in a CSS-based hover tooltip (for the small job cards) or inline as text (for the spacious Job Details page)."

#### 7. `frontend/src/components/JobCard.jsx` (The Job Listings Integration)
**What it does:** Represents a single job in the list.
**Code Flow:**
- Added local state: `const [matchScore, setMatchScore] = useState(null);`
- Added a `useEffect` hook: If `user.role === 'student'` and `token` exists, it triggers `getMatchScore()`.
- Updates the state, which triggers a re-render.
- If `matchScore` exists, it renders the `<MatchBadge />`.
**Viva Point:** "Because the JobCard is rendered multiple times on the listing page, each card independently fetches its own score. I guarded the `useEffect` so it only runs for students, saving unnecessary API calls for recruiters or guests."

#### 8. `frontend/src/pages/JobDetailsPage.jsx` (The Job Details Integration)
**What it does:** Shows the full details of a single job.
**Code Flow:** Similar to the `JobCard`, it uses `useState` and `useEffect` to fetch the score based on the current `job.skills`. Here, we pass `showReason={true}` to the `MatchBadge`.
**Viva Point:** "The implementation here mirrors the Job Card, but we utilize the flexible design of the `MatchBadge` to display the AI's generated reasoning persistently on the page, giving the student deeper insight into why they are a good or bad fit."

---

## 3. Potential Viva Questions & Answers

**Q: "Why did you use native `fetch` in the backend instead of the official OpenAI SDK?"**
**A:** "To keep the feature small, simple, and self-contained. The official SDK adds a large dependency to the `package.json`. Since we only needed to make a single, very specific POST request, the native Node.js `fetch` API was the most lightweight and efficient choice."

**Q: "What happens if the AI hallucinates and returns text instead of JSON?"**
**A:** "In the backend controller, I parse the AI's response using `JSON.parse()`. I also explicitly check if `parsed.matchPercent` is a number and `parsed.reason` is a string. If the AI hallucinates, it throws an Error. The `catch` block catches this error, logs it, and safely executes the mathematical fallback calculation, returning a valid response to the frontend."

**Q: "Why fetch the match score on the client-side (`JobCard.jsx` useEffect) instead of modifying the main `/api/jobs` backend route to include the score?"**
**A:** "To adhere to the requirement of keeping the feature isolated and not refactoring existing core logic. Modifying the main jobs endpoint would require changing how jobs are fetched globally. Fetching the score client-side keeps the core Jobs API clean and treats the AI Match feature as an independent, modular micro-feature."
