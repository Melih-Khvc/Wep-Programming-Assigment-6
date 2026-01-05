\# Post Dashboard Project



This project is a React application built with Vite that fetches posts from an external API, displays them in a structured list, and provides real-time filtering capabilities. It utilizes `useReducer` for state management and follows a strict folder structure.



\##File Organization



The project is structured to separate concerns into specific directories:



\- \*\*`src/api/`\*\*

&nbsp; - `postsApi.js`: Handles the asynchronous fetching of data from `jsonplaceholder`.

\- \*\*`src/components/`\*\*

&nbsp; - `FilterForm.jsx`: A controlled input component for filtering posts by title.

&nbsp; - `PostList.jsx`: A container component that maps through the post data.

&nbsp; - `Post.jsx`: A presentational component responsible for rendering individual post items.

\- \*\*`src/reducer/`\*\*

&nbsp; - `postsReducer.js`: Manages the application state (loading, error, success) using a reducer function.

\- \*\*`src/`\*\*

&nbsp; - `App.jsx`: The main logic component that connects the reducer, API, and UI components.

&nbsp; - `main.jsx`: The entry point that renders the React app into the DOM.



\## Challenges Faced \& Solutions



During the development process, the following challenges were encountered and resolved:



\### 1. Case Sensitivity \& Naming Conventions

\- \*\*Challenge:\*\* The project initially failed to run due to file naming inconsistencies. Specifically, `Main.jsx` was capitalized while the system expected `main.jsx`, and singular/plural naming (e.g., `postApi` vs `postsApi`) caused import failures.

\- \*\*Solution:\*\*I renamed the files to strictly match the import statements in `App.jsx` and `index.html`.



\### 2. Vite Server Port Configuration

\- \*\*Challenge:\*\* I encountered "Connection Refused" errors when trying to access the application

\- \*\*Solution:\*\* I checked the terminal output and realized Vite defaults to port `5173`. Accessing `http://localhost:5173` resolved the issue.



\### 3. Component Structure \& State Management

\- \*\*Challenge:\*\* Organizing the state logic away from the UI components required a clear understanding of the `useReducer` hook.

\- \*\*Solution:\*\* I successfully implemented a reducer to handle complex state transitions (FETCH\_START, FETCH\_SUCCESS, FETCH\_ERROR) separate from the view logic.

