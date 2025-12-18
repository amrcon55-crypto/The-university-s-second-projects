 const products = [
            {
                id: 1,
                name: "طقم حلل جرانيت كوري",
                price: 3400,
                img: "https://images.unsplash.com/photo-1584990344619-39110725227c?w=500"
            },
            {
                id: 2,
                name: "خلاط كهربائي سلفر كريست",
                price: 1150,
                img: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=500"
            },
            {
                id: 3,
                name: "ماكينة قهوة تورنيدو",
                price: 2800,
                img: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500"
            },
            {
                id: 4,
                name: "طقم سكاكين ليزر 6 قطع",
                price: 750,
                img: "https://images.unsplash.com/photo-1593618998160-e34014e67546?w=500"
            },
            {
                id: 5,
                name: "قلاية هوائية (Air Fryer)",
                price: 4200,
                img: "https://images.unsplash.com/photo-1626071491511-37dc0e81792e?w=500"
            },
            {
                id: 6,
                name: "طقم مائدة (أركوبال)",
                price: 1900,
                img: "https://images.unsplash.com/photo-1603199506016-19a5d045743b?w=500"
            }
        ];

        const productsList = document.getElementById('products-list');
        const cartCountText = document.getElementById('cart-count');
        let cartItems = 0;

        // وظيفة بناء المنتجات في الصفحة
        function displayProducts() {
            products.forEach(item => {
                const card = `
                    <div class="product-card">
                        <img src="${item.img}" alt="${item.name}">
                        <h3>${item.name}</h3>
                        <span class="price">${item.price} ج.م</span>
                        <button class="add-to-cart" onclick="addToCart()">إضافة للسلة</button>
                    </div>
                `;
                productsList.innerHTML += card;
            });
        }

        // وظيفة إضافة للسلة
        function addToCart() {
            cartItems++;
            cartCountText.innerText = cartItems;
            alert("تمت الإضافة بنجاح!");
        }

        // تشغيل العرض عند تحميل الصفحة
        window.onload = displayProducts;