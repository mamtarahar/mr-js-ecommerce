let products = [
    {
        name: "Saree",
        offer: "Rs. 865 (75% OFF)",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEhH1OGV7r72SsKbIbPlXb43RbrnRYoq7q1z7-KV0gTA&s=10",

    },
       {
        name: "Casual Wear",
        offer: "Rs. 1200 (75% OFF)",

        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYOGnwklffLvx9i9BqZ8ri-0wMA16wFulQfyBU2_GRYA&s=10",

    },
       {
        name: "Men's Activewear",
        offer: "Rs. 1365 (75% OFF)",
        image: "https://athleia.in/cdn/shop/collections/Screenshot2025-01-23at11.43.30AM.png?v=1781342326&width=750",

    },
      {
        name: "Women's Activewear",
        offer: "Rs. 665 (75% OFF)",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKZ5OSYE3TU2SK5yDBAr27D5mC0owrqh8MIXje35ftlg&s=10",

    },
       {
        name: "Sports Wear",
        offer: "Rs. 965 (75% OFF)",
        image: "https://styledmood.com/wp-content/uploads/2026/05/4-21-1024x537.webp",

    },
       {
        name: "Western Wear",
        offer: "Rs. 2465 (75% OFF)",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIG7RwNZs3j_ihgqiTjL58NkR74qC682nRC9LNqgSs0A&s=10",

    },
       {
        name: "Loungewear",
        offer: "Rs. 245 (75% OFF)",
        
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlbcjGC_KtOtxNX-6evga_3tB2gU90PCiir8jIRiAEkQ&s=10",

    },
       {
        name: "Watches",
        offer: "Rs. 865 (75% OFF)",

        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRQR-jL53MZCOIJS7shiuKawxWoqGGBZ3tYYCO7W8imQ&s=10",

    },
       {
        name: "Grooming",
        offer: "Rs. 565 (75% OFF)",

        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdVKFg44XJhPn5PHMdPQabr9D0gcv0uAqNvgnQhWzYhDuMnriBeO3kS6c&s=10",

    },
       {
        name: "Beauty & Makeup",
        offer: "Rs. 685 (75% OFF)",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBuVagvptPIwQWyEeughpvWZhLqQqk5fFRX3MODUqCHQ&s=10",

    }
]

let container = document.querySelector(".secondbox");
for(let i = 0; i < products.length; i++){
    // console.log(products[i].name);

    container.innerHTML += `
        <div class="itemsbox">
             <div class="photo" style="background-image: url('${products[i].image}')">
                    
             </div>
             <div class="name">${products[i].name}</div>
             <div class="offer">${products[i].offer}</div>
             <div class="btn">
                 Shop Now
             </div>
     </div>

    `;
}
