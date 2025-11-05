console.log("Sameul Hasan back on midele of the exam ");

const manageLoader = (status) => {
  if (status == true) {
    document.getElementById("loader").classList.remove("hidden");
    document.getElementById("tree-cards").classList.add("hidden");
  } else {
    document.getElementById("tree-cards").classList.remove("hidden");
    document.getElementById("loader").classList.add("hidden");
  }
};

const loadCatagories = () => {
  fetch("https://openapi.programming-hero.com/api/categories")
    .then((res) => res.json())
    .then((data) => displayCategories(data.categories));
};

const loadAllTrees = () => {
    manageLoader(true);
    document.querySelectorAll(".c").forEach((e) => {
        e.classList.remove("menu-active", "bg-[#15803D]");
    });
    document.getElementById("c-0").classList.add("menu-active", "bg-[#15803D]");
  fetch("https://openapi.programming-hero.com/api/plants")
    .then((res) => res.json())
    .then((data) => displayAllTrees(data.plants));
};

const loadTreesByCategory = (id) => {
    manageLoader(true);
    document.querySelectorAll(".c").forEach((e) => {
        e.classList.remove("menu-active", "bg-[#15803D]");
    });
    document.getElementById(`c-${id}`).classList.add("menu-active", "bg-[#15803D]");
    
    fetch(`https://openapi.programming-hero.com/api/category/${id}`)
    .then((res) => res.json())
    .then((data) => displayAllTrees(data.plants));
};

const displayCategories = (categories) => {
  const categoryList = document.getElementById("category-list");
  categories.forEach((category) => {
    const li = document.createElement("li");
    li.innerHTML = `<a id="c-${category.id}" onclick="loadTreesByCategory('${category.id}')" class = "c">${category.category_name}</a>`;
    categoryList.appendChild(li);
  });
};

const displayAllTrees = (trees) => {
  const treeContainer = document.getElementById("tree-cards");
  treeContainer.innerHTML = "";
  trees.forEach((tree) => {
    const card = document.createElement("div");
    card.innerHTML = `
      <div class="card-body bg-white rounded-lg shadow-md max-h-[480px]">
          <img class="sm:max-w-[310px] max-h-[185px] rounded-xl" src="${tree.image}" alt="">
          <div>
            <h3 class="card-title text-xl font-semibold">${tree.name}</h3>
            <p class="text-gray-700">${tree.description}</p>
          </div>
          <div class="flex justify-between items-center mb-4 px-1">
            <span class=" rounded-xl font-medium bg-[#DCFCE7] text-[#15803D] px-2 py-1">${tree.category}</span>
            <h1>৳ <span class="text-sm font-bold">${tree.price}</span></h1>
          </div>
          <button class="btn btn-c bg-[#15803D] text-white rounded-3xl w-full">Add to Cart</button>
        </div>
    `;

    treeContainer.appendChild(card);
  });
  manageLoader(false);
};

// Add to cart functionality
const cartItems = document.getElementById("cart-items");
const addtoCart = (treeName, treePrice) => {
        document.getElementById("empty-cart").innerHTML = "";
        const newCart = document.createElement("div");
         newCart.innerHTML = `<div class="tp flex justify-between items-center bg-[#F0FDF4] p-4 rounded-lg">
            <div>
                <h2 class="text-2xl font-bold pb-2">${treeName}</h2>
                <h2>
                  <span class="Qt text-xl text-gray-500">${treePrice} </span>  X  
                  <span class="text-xl text-gray-500"> 1</span>
                </h2>
            </div>
            <div><i class="fa-solid fa-xmark text-gray-500"></i></div>
          </div>`

       cartItems.appendChild(newCart);
}
// Remove item from cart
cartItems.addEventListener("click", function(e){
    if(e.target.classList.contains("fa-xmark")){
            e.target.parentNode.parentNode.remove();
            totalPrice();
    }
});

// Event delegation for Add to Cart buttons
const carts = document.getElementById("tree-cards");
carts.addEventListener("click", function(e){
    if(e.target.classList.contains("btn-c")){
        const treeName = e.target.parentNode.children[1].children[0].innerText;
        const treePrice = e.target.parentNode.children[2].children[1].children[0].innerText;
        addtoCart(treeName, treePrice);
        // Update total price
        totalPrice(); 
    }

});

// Total price 
const totalPrice = () => {
    document.getElementById("total-price").innerText = "";
    let total = 0;
    cartItems.querySelectorAll(".tp").forEach(item => {
        const price = item.querySelector(".Qt").innerText;
        total += Number(price);
    });
    document.getElementById("total-price").innerText = `৳ ${total}`;
};

loadCatagories();