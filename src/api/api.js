const API_URL = "http://localhost:3000";

const handleResponse = async (response) => {
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status} ${response.statusText}`);
  }
  return await response.json();
};

export const getAllPosts = async () => {
  try {
    const response = await fetch(`${API_URL}/posts`);
    return await handleResponse(response);
  } catch (error) {
    console.error("getAllPosts failed:", error);
    throw error;
  }
};

export const getPostDetails = async (postId) => {
  try {
    const postResponse = await fetch(`${API_URL}/posts/${postId}`);
    const post = await handleResponse(postResponse);

    const commentsResponse = await fetch(`${API_URL}/posts/${postId}/comments`);
    const comments = await handleResponse(commentsResponse);

    return { post, comments };
  } catch (error) {
    console.error(`getPostDetails(${postId}) failed:`, error);
    throw error;
  }
};

export const createNewPost = async (newPostData) => {
  try {
    const response = await fetch(`${API_URL}/posts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newPostData),
    });
    return await handleResponse(response);
  } catch (error) {
    console.error("createNewPost failed:", error);
    throw error;
  }
};

export const createNewComment = async (postId, newCommentData) => {
  try {
    const response = await fetch(`${API_URL}/posts/${postId}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCommentData),
    });
    return await handleResponse(response);
  } catch (error) {
    console.error(`createNewComment(${postId}) failed:`, error);
    throw error;
  }
};

export const updatePost = async (postId, updatedData) => {
  try {
    const response = await fetch(`${API_URL}/posts/${postId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData),
    });
    return await handleResponse(response);
  } catch (error) {
    console.error(`updatePost(${postId}) failed:`, error);
    throw error;
  }
};

export const deletePost = async (postId) => {
  try {
    const response = await fetch(`${API_URL}/posts/${postId}`, {
      method: "DELETE",
    });
    return await handleResponse(response);
  } catch (error) {
    console.error(`deletePost(${postId}) failed:`, error);
    throw error;
  }
};
