<<<<<<< HEAD
***Important note***:

This assignment is meant to be completed within **a maximum of 2 hours**.

Just attempt this assignment, and submit your code before **2 hours** is up, regardless of whether it is fully completed.

You may provide **additional documentation** on how you would continue with this assignment if you were given more time.

# Overview

You are required to build a simple fullstack web application that displays a list of movies and movie details.

Within this project is an existing application boilerplate (React + Node), but you are free to modify it as you want to.

# Steps

1. Start editing code to complete this assignment

# Details

* The backend server should load data from the movies data file found in `server/movies_metadata.json`.
* The backend server should expose APIs to the frontend to achieve the following:
  * List movies
  * Get single movie by ID
* The frontend web application should display 2 different screens:
  * List movies page (shown initially)
    * Display the following fields (`title`, `tagline` and `vote_average` [calculated out of 10]) with **responsive web design** (e.g. show 4 columns on a desktop but show only 1 column on a mobile device)
  * Display single movie page upon clicking movie in list page
    * Display every field (`release_date` should be localized based on browser settings. `runtime` is calculated in minutes)
    * Display a button/link to return to list movies page

**Additional**

* Any criteria not stated above may not result in bonus points
* **Responsive web design** is explained here: [https://www.w3schools.com/html/html_responsive.asp](https://www.w3schools.com/html/html_responsive.asp)

# Code Submission

1. Upload to a public Github repository or a cloud drive (e.g. Google Drive, OneDrive) your code, and email the shared link

*Don't bother trying to email the code directly, because the email attachment will be blocked.*

# Further Project Details (Optional)

## Starter Project - create-react-app and Express

This starter project runs both a webpack development server for front-end work and a back-end server in the same project, at the same time. This is a common scenario when you're building your front end with [create-react-app], and your back end with [Express].

This starter app will get you on your way with this scenario!

## Forwarding requests via a proxy

In **package.json**...

1. if you set your `start` script to `"npm run production"`, it will build the React app and Express will serve the static bundle over port 3000.

2. if you set your `start` script to `"npm run development"`, it will concurrently start the webpack dev server/watcher and the Express server. The latter will be listening on port 3001, but you don't need to change anything in your code because: proxies!

As it stands, the server listens for requests to `/api`; to get this working in `development` mode, we're using [`http-proxy-middleware`] in **src/setupProxy.js** to forward any incoming request to `/api/whatever/endpoint/you/have` over to the `target`, i.e., the Express server.

[create-react-app]: https://create-react-app.dev
[Express]: https://expressjs.com/
[`http-proxy-middleware`]: https://github.com/chimurai/http-proxy-middleware



## ✅ What I implemented (quick highlights)
- Backend: Real **/api/movies** (search, pagination, sorting) and **/api/movies/:id** endpoints reading `server/movies_metadata.json`.
- Frontend: React UI with **search**, **sorting (top-rated/newest)**, **pagination**, and a **details modal** showing full movie info + raw JSON.
- UX touches to impress: skeleton loading, clean responsive cards, keyboard-friendly controls, and a README that describes how to run and what to extend next.


## 🚀 How to run locally
1. Install dependencies: `npm install`
2. Start both frontend and backend in development mode: `npm run development` (this uses concurrently)
3. The React dev server runs on port 3000 and the Express API on port 3001 by default.
4. Open http://localhost:3000 in your browser.


## ✨ Extra ideas (things to mention to the interviewer to impress)
- Add unit tests for API and React components (Jest + React Testing Library).
- Add Dockerfile + docker-compose so the app can be started with one command (great for screening).
- Add CI (GitHub Actions) to run lints and tests on each PR; include a simple workflow file.
- Convert the project to TypeScript for better maintainability and to show strong engineering practices.
- Implement caching on the server (Redis) and client (stale-while-revalidate) to improve performance.
- Add an analytics dashboard (e.g., chart top genres, rating distribution) using recharts or Chart.js.
- Show knowledge: mention how you'd add authentication, role-based access, input validation, rate limiting, and end-to-end tests.


If you want, I can now: (A) run a quick lint & start script check here, (B) help craft a short README/cover note you'll email with the repo, or (C) create a GitHub-ready commit history and push instructions.
=======
# Pi-Xcels-Project
A movie app using node.js and react.js
>>>>>>> 560f368b319e8085b1b5089617d1911b4a3624fe
