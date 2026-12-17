
const blogs = [
  // TECHNOLOGY (5)
  {
    image: "image1.jpg",
    category: "Technology",
    title: "The Future of Artificial Intelligence",
    description: "Discover how artificial intelligence is changing the way we work, communicate, and solve everyday problems."
  },
  {
    image: "image2.jpg",
    category: "Technology",
    title: "Essential Gadgets for Everyday Life",
    description: "Explore useful modern gadgets that make daily activities easier, faster, and more convenient."
  },
  {
    image: "image3.jpg",
    category: "Technology",
    title: "The World of Web Development",
    description: "Learn how websites are created using HTML, CSS, JavaScript, and other modern web technologies."
  },
  {
    image: "image4.jpg",
    category: "Technology",
    title: "How Technology Connects People",
    description: "Technology has made communication easier by connecting people across different countries and cultures."
  },
  {
    image: "image5.jpg",
    category: "Technology",
    title: "Understanding Cybersecurity",
    description: "Learn about online security, protecting personal information, and staying safe while browsing the internet."
  },

  // HOBBY (5)
  {
    image: "image6.jpg",
    category: "Hobby",
    title: "The Art of Photography",
    description: "Discover how photography helps capture beautiful moments, express creativity, and tell meaningful stories."
  },
  {
    image: "image7.jpg",
    category: "Hobby",
    title: "Creative Painting Ideas",
    description: "Explore different painting techniques and find inspiration to create your own beautiful artwork."
  },
  {
    image: "image8.jpg",
    category: "Hobby",
    title: "Gardening for Beginners",
    description: "Learn simple gardening techniques and discover how to grow healthy plants in your own space."
  },
  {
    image: "image9.jpg",
    category: "Hobby",
    title: "The Joy of Reading Books",
    description: "Discover how reading improves knowledge, imagination, vocabulary, and personal development."
  },
  {
    image: "image10.jpg",
    category: "Hobby",
    title: "Learning to Play Music",
    description: "Explore the world of music and discover how learning an instrument can develop creativity and patience."
  },

  // FOOD (5)
  {
    image: "image11.jpg",
    category: "Food",
    title: "Delicious Homemade Pasta",
    description: "Discover how to prepare delicious homemade pasta using fresh ingredients and simple cooking techniques."
  },
  {
    image: "image12.jpg",
    category: "Food",
    title: "Healthy Eating Habits",
    description: "Learn about balanced meals, fresh ingredients, and simple habits that support a healthy lifestyle."
  },
  {
    image: "image13.jpg",
    category: "Food",
    title: "Exploring Traditional Ethiopian Food",
    description: "Discover the rich flavors of Ethiopian cuisine, from traditional injera to delicious cultural dishes."
  },
  {
    image: "image14.jpg",
    category: "Food",
    title: "Easy Breakfast Ideas",
    description: "Start your morning with tasty and simple breakfast ideas that are easy to prepare at home."
  },
  {
    image: "image15.jpg",
    category: "Food",
    title: "The Secret of Perfect Desserts",
    description: "Explore delicious desserts and learn how ingredients, creativity, and preparation create amazing treats."
  },

  // TRAVEL (5)
  {
    image: "image16.jpg",
    category: "Travel",
    title: "Discover the Beauty of Nature",
    description: "Explore breathtaking landscapes, peaceful forests, and beautiful natural destinations around the world."
  },
  {
    image: "image17.jpg",
    category: "Travel",
    title: "Exploring the Streets of Paris",
    description: "Experience the charm of Paris through its beautiful architecture, famous landmarks, and vibrant streets."
  },
  {
    image: "image18.jpg",
    category: "Travel",
    title: "Adventure in the Mountains",
    description: "Discover the excitement of mountain adventures, hiking trails, and unforgettable outdoor experiences."
  },
  {
    image: "image19.jpg",
    category: "Travel",
    title: "A Journey Through Ethiopia",
    description: "Explore Ethiopia's incredible history, cultural heritage, natural beauty, and fascinating destinations."
  },
  {
    image: "image20.jpg",
    category: "Travel",
    title: "Planning Your Next Vacation",
    description: "Learn useful travel planning tips to organize your accommodation, transportation, budget, and activities."
  }
];


let posts=document.createElement("article");
posts.classList.add("post-container");
let currentPage=1;
const postPerPage= 3;
let filteredBlogs=blogs;
posts.innerHTML="";
function displayBolgs(){
  const start= (currentPage-1)*postPerPage;
  const end=start + postPerPage;
  const paginatedBlogs= filteredBlogs.slice(start, end);
  paginatedBlogs.forEach((blog)=>{
  const post = `<article class="post-card">
          <figure>
            <img src="images/${blog.image}" alt="Description of the blog post image">
            <figcaption>${blog.category}</figcaption>
          </figure>

          <div class="post-content">
            <h3>
              <a href="#">${blog.title}</a>
            </h3>

            <p>
              ${blog.description}
            </p>

            <footer class="post-meta">
              <time datetime="${blog.date}">${blog.date}</time>
              <span class="category">Category: ${blog.category}</span>
            </footer>`;
            posts.innerHTML +=post;
         
});

updatePagination();

}
function updatePagination(){
  const totalPages= Math.ceil(filteredBlogs.length/postPerPage);
  previousPage.disabled= currentPage===1;
  nextPage.disabled= currentPage=== totalPages||totalPages===0;
}
const previousPage= document.querySelector(".previous");
const nextPage= document.querySelector(".next");
nextPage.addEventListener("click", ()=>{
const totalPages=Math.ceil(filteredBlogs.length/postPerPage);
if(currentPage < totalPages){
  currentPage++;
  posts.innerHTML="";
displayBolgs();
}
});
previousPage.addEventListener("click",()=>{
  if(currentPage>1){
    currentPage--;
    posts.innerHTML="";
    displayBolgs();
  }
})

const options= document.getElementById("category-filter");
options.addEventListener('input',(e)=>{
const  category= e.target.value;

 if(category==="all"){
  filteredBlogs=blogs;
   }
else if(category==="tech"){
 filteredBlogs= blogs.filter(blog=>blog.category==="Technology");
}
else if(category==="travel"){
  
 filteredBlogs= blogs.filter(blog=>blog.category==="Travel");

}
else if(category==="food"){
   
 filteredBlogs= blogs.filter(blog=>blog.category==="Food");
}
else if(category==="hobby"){
 filteredBlogs= blogs.filter(blog=>blog.category==="Hobby");
}
currentPage= 1;
posts.innerHTML="";
displayBolgs();
} );
const article= document.querySelector(".poster-container");
article.append(posts);

displayBolgs();