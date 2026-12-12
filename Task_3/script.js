
const blogs = [
    {
        id: 1,
        title: "The Future of Web Development",
        category: "Technology",
        excerpt: "Explore modern web technologies and discover how the digital world is evolving.",
        date: "December 12, 2026",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600"
    },
    {
        id: 2,
        title: "Exploring the Beauty of Nature",
        category: "Travel",
        excerpt: "Discover beautiful destinations and experience the magic of traveling.",
        date: "December 10, 2026",
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600"
    },
    {
        id: 3,
        title: "Build Better Daily Habits",
        category: "Lifestyle",
        excerpt: "Simple habits that can improve your productivity and everyday life.",
        date: "December 8, 2026",
        image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600"
    },
    {
        id: 4,
        title: "Why Learning Programming Matters",
        category: "Education",
        excerpt: "Learn how programming skills can open exciting career opportunities.",
        date: "December 6, 2026",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600"
    },
    {
        id: 5,
        title: "Artificial Intelligence Explained",
        category: "Technology",
        excerpt: "Understand how artificial intelligence is changing our world.",
        date: "December 4, 2026",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600"
    },
    {
        id: 6,
        title: "The Art of Creative Thinking",
        category: "Lifestyle",
        excerpt: "Discover ways to improve creativity and think differently.",
        date: "December 2, 2026",
        image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600"
    }
];

const blogGrid = document.getElementById("blogGrid");
const loadMoreBtn = document.getElementById("loadMore");
const categoryButtons = document.querySelectorAll(".category-list button");

let visibleCount = 3;
let selectedCategory = "All";

function displayBlogs() {
    blogGrid.innerHTML = "";

    const filteredBlogs = blogs.filter(blog =>
        selectedCategory === "All" ||
        blog.category === selectedCategory
    );

    const visibleBlogs = filteredBlogs.slice(0, visibleCount);

    visibleBlogs.forEach(blog => {
        const card = document.createElement("article");
        card.className = "blog-card";

        card.innerHTML = `
            <img src="${blog.image}" alt="${blog.title}">

            <div class="blog-card-content">
                <span class="category">${blog.category}</span>

                <h3>${blog.title}</h3>

                <p>${blog.excerpt}</p>

                <small>${blog.date}</small>

                <a href="blog.html?id=${blog.id}" class="read-more">
                    Read Article →
                </a>
            </div>
        `;

        blogGrid.appendChild(card);
    });

    loadMoreBtn.style.display =
        visibleBlogs.length < filteredBlogs.length
            ? "block"
            : "none";
}

// Category filtering
categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        selectedCategory = button.textContent.trim();
        visibleCount = 3;

        displayBlogs();

        categoryButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");
    });
});

// Load more
loadMoreBtn.addEventListener("click", () => {
    visibleCount += 3;
    displayBlogs();
});

// Initial display
displayBlogs();
