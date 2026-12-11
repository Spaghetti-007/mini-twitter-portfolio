import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

let posts = [
  { id: 1, name: "First post", content: "Hello Mini-Twitter!" },
  { id: 2, name: "REST is fun", content: "GET, POST, PUT, DELETE." },
];

let comments = [
  { id: 1, postId: 1, comment: "Welcome!" },
  { id: 2, postId: 1, comment: "Nice first post." },
];

let nextPostId = 3;
let nextCommentId = 3;

const findPost = (id) => posts.find((p) => p.id === Number(id));

app.get("/posts", (req, res) => {
  res.json(posts);
});

app.get("/posts/:id", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(post);
});

app.post("/posts", (req, res) => {
  const { name, content } = req.body;
  if (!name || !content) {
    return res.status(400).json({ error: "name and content are required" });
  }
  const newPost = { id: nextPostId++, name, content };
  posts.push(newPost);
  res.status(201).json(newPost);
});

app.put("/posts/:id", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) return res.status(404).json({ error: "Post not found" });

  const { name, content } = req.body;
  if (name === undefined && content === undefined) {
    return res.status(400).json({ error: "send name and/or content to update" });
  }
  if (name !== undefined) post.name = name;
  if (content !== undefined) post.content = content;
  res.json(post);
});

app.delete("/posts/:id", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) return res.status(404).json({ error: "Post not found" });

  posts = posts.filter((p) => p.id !== post.id);
  comments = comments.filter((c) => c.postId !== post.id);
  res.json({ message: "Post deleted", post });
});

app.get("/posts/:id/comments", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(comments.filter((c) => c.postId === post.id));
});

app.post("/posts/:id/comments", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) return res.status(404).json({ error: "Post not found" });

  const { comment } = req.body;
  if (!comment) return res.status(400).json({ error: "comment is required" });

  const newComment = { id: nextCommentId++, postId: post.id, comment };
  comments.push(newComment);
  res.status(201).json(newComment);
});

app.use((req, res) => {
  res.status(404).json({ error: `Cannot ${req.method} ${req.path}` });
});

app.listen(PORT, () => {
  console.log(`Mini-Twitter API running at http://localhost:${PORT}`);
});
