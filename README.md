# Mini-Twitter

A small microblogging app I built independently for a university web development lab. It has a React frontend and a Node.js/Express REST API.

## What it does

- Browse a post feed and open individual posts with their comments.
- Create posts and add comments. After a submission, the app refreshes the relevant list from the API.
- The API also supports editing and deleting posts. The React interface does not expose those actions.

## Run locally

Install [Node.js](https://nodejs.org/) (22 or newer), then run:

```sh
npm ci
```

In one terminal, start the Express API:

```sh
npm run server
```

In a second terminal, start Vite:

```sh
npm run dev
```

Open the local URL printed by Vite. The frontend uses the API at `http://localhost:3000`.

This is a local prototype. Data is stored in memory and resets when the API restarts. There is no database or authentication.
