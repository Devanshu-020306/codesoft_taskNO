
const articleContent = document.getElementById("articleContent");

const params = new URLSearchParams(window.location.search);
const articleId = Number(params.get("id"));

const article = blogs.find(blog => blog.id === articleId);

if (article) {
    articleContent.innerHTML = `
        <span class="category">${article.category}</span>

        <h1 class="article-title">${article.title}</h1>

        <p class="article-meta">
            Published on ${article.date} · 5 min read
        </p>

        <img class="article-image"
             src="${article.image}"
             alt="${article.title}">

        <div class="article-body">
            <p>${article.excerpt}</p>

            <h2>Introduction</h2>
            <p>
                Welcome to BlogSpace! This article explores
                ${article.title.toLowerCase()}.
                Discover useful ideas, learn new concepts,
                and explore the topic in detail.
            </p>

            <h2>Why is it important?</h2>
            <p>
                Understanding this topic helps us gain new
                perspectives and develop valuable knowledge
                for the future.
            </p>

            <h2>Conclusion</h2>
            <p>
                Keep learning, stay curious, and continue
                exploring more stories on BlogSpace.
            </p>
        </div>
    `;
} else {
    articleContent.innerHTML = `
        <h2>Article Not Found!</h2>
        <a href="index.html">Return to Homepage</a>
    `;
}

// Comments
const commentForm = document.getElementById("commentForm");
const commentList = document.getElementById("commentList");

const storageKey = `comments_${articleId}`;

let comments = JSON.parse(localStorage.getItem(storageKey)) || [];

function displayComments() {
    commentList.innerHTML = "";

    comments.forEach(comment => {
        const div = document.createElement("div");
        div.className = "comment-item";

        const name = document.createElement("strong");
        name.textContent = comment.name;

        const message = document.createElement("p");
        message.textContent = comment.message;

        div.append(name, message);
        commentList.appendChild(div);
    });
}

commentForm.addEventListener("submit", function(e) {
    e.preventDefault();

    if (!article) return;

    const name = document.getElementById("commentName").value.trim();
    const message = document.getElementById("commentText").value.trim();

    if (!name || !message) return;

    comments.push({ name, message });

    localStorage.setItem(storageKey, JSON.stringify(comments));

    commentForm.reset();
    displayComments();
});

if (article) {
    displayComments();
}
