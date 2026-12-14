const products = [
    { name: "Orange Floral Sundress", offer: "Rs. 1,199 · 20% OFF", image: "https://cdn.shopify.com/s/files/1/0646/0211/2255/files/f26afab2-6270-46da-9ce7-8db4d2b0a7a8.jpg?v=1749119135" },
    { name: "Rainbow Daisy Dress", offer: "Rs. 999 · 25% OFF", image: "https://www.bambini.nz/user/images/63295.jpg?t=2409181953" },
    { name: "Pastel Summer Dress Set", offer: "Rs. 1,499 · 30% OFF", image: "https://img.ltwebstatic.com/v4/j/pi/2026/02/09/f3/177061521558388cc0914da2e86fd06d258366936e_thumbnail_405x552.jpg" },
    { name: "Pink Bow Tulle Dress", offer: "Rs. 1,799 · 20% OFF", image: "https://www.mumzworld.com/media/catalog/product/cache/8bf0fdee44d330ce9e3c910273b66bb2/d/d/ddfz-pfg10662-ddaniela-toddler-girls-bow-front-mesh-dress-light-pink-1-2y-1672653941.jpg" },
    { name: "Floral Jersey Dress Duo", offer: "Rs. 1,299 · 35% OFF", image: "https://ml.thcdn.com/images/v2/productimg/original/15002880-1885145232529526.jpg?height=1294&width=924" },
    { name: "Color-Block Play Dress", offer: "Rs. 899 · 15% OFF", image: "https://rosaazul.cdn.magazord.com.br/img/2026/01/produto/65851/breno-shein.png?ims=fit-in%2F600x900%2Ffilters%3Afill%28white%29" },
    { name: "Yellow Floral Tiered Dress", offer: "Rs. 1,099 · 25% OFF", image: "https://www.peacocks.co.uk/dw/image/v2/BKQD_PRD/on/demandware.static/-/Sites-pck-uk-master-catalog/default/dw30d0a6a4/Assets/gallery/4804026_O01_base_05/480acd86098638a7a66b630ef3d72c3a26f99abf_4804026_O01_base_05.jpg" },
    { name: "Stripe & Bloom Dress", offer: "Rs. 1,399 · 30% OFF", image: "https://aljamee3.com/cdn/shop/files/forGirls-2025-01-15T112011.609_1024x1024%402x.webp?v=1744303623" },
    { name: "Sisters' Floral Cotton Dress", offer: "Rs. 1,599 · 20% OFF", image: "https://flolla.com/cdn/shop/products/Isabelle-Dress-Floral-Magic-scaled-1_1200x1200.jpg?v=1613447046" },
    { name: "Pink Eyelet Flutter Dress", offer: "Rs. 1,299 · 25% OFF", image: "https://www.miabellebaby.com/cdn/shop/files/44c76543cf0163ece10ab8b20cdcbc72.png?v=1765851120&width=1000" },
    { name: "Sunny Floral Dress Set", offer: "Rs. 1,199 · 20% OFF", image: "https://s.alicdn.com/@sc04/kf/Hc9bdc11423a84beaadc6cfb748c49438y/High-Quality-Cheap-Price-Kids-and-Girls-Short-Dress-Baby-Girl-s-A-Line-Flowers-Print-Sleeveless-Cotton-Leisure-Cute-Dresses.png" },
    { name: "Three-Piece Summer Dress Set", offer: "Rs. 1,499 · 30% OFF", image: "https://img.kwcdn.com/thumbnail/s/b387ff7fbf72ed506cc41b28fad95b07_49f6c4a0b8f3.jpg" },
    { name: "Blue Garden Party Dress", offer: "Rs. 1,899 · 20% OFF", image: "https://img.elo7.com.br/product/zoom/573F285/vestido-infantil-jardim-encantado.jpg" },
    { name: "Rose Print Party Frock", offer: "Rs. 1,799 · 25% OFF", image: "https://images.tcdn.com.br/img/img_prod/1384214/vestido_de_festa_infantil_azul_e_rosa_petit_cherie_floral_e_golinha_2383_1_2480dee8a74cc7470f3d4c1311b1fcc8.jpg" },
    { name: "Butterfly Garden Dress", offer: "Rs. 1,499 · 30% OFF", image: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m8gr1foncnapa0" },
    { name: "Blue Blossom Tulle Dress", offer: "Rs. 2,099 · 20% OFF", image: "https://down-th.img.susercontent.com/file/sg-11134201-7rdwe-mc1v89nbunl8c4" },
    { name: "Rosebud Ruffle Dress", offer: "Rs. 1,399 · 25% OFF", image: "https://millieloveslily.com/cdn/shop/files/20240425171918_8R1A1482-01_1080x.jpg?v=1714675176" },
    { name: "Enchanted Garden Dress", offer: "Rs. 1,999 · 20% OFF", image: "https://images.tcdn.com.br/img/img_prod/1291001/vestido_de_festa_infantil_princesa_1_20260305164853_1f4c7dd48ce7.jpg" },
    { name: "Peach Butterfly Party Frock", offer: "Rs. 1,699 · 25% OFF", image: "https://ministitch.in/cdn/shop/files/FRRN766_PEACH_1200x1200.jpg?v=1757183565" },
    { name: "Blue Rose Celebration Dress", offer: "Rs. 1,899 · 20% OFF", image: "https://http2.mlstatic.com/D_NQ_NP_711682-MLB111303772388_052026-O-vestido-infantil-floral-delicadocasamento-igrejaformatura.webp" }
];

const container = document.querySelector(".secondbox");

for (const product of products) {
    container.innerHTML += `
        <div class="itemsbox">
            <div class="photo" style="background-image: url('${product.image}')"></div>
            <div class="name">${product.name}</div>
            <div class="offer">${product.offer}</div>
            <div class="btn">Shop Now</div>
        </div>
    `;
}
