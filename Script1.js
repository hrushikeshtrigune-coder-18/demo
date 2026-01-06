
        let products = []; // Store fetched products
        let intervalId = null; // For auto-refresh interval

        async function fetchProducts() {
            const loader = document.getElementById('loader');
            const errorDiv = document.getElementById('error');
            loader.style.display = 'block'; 
            errorDiv.textContent = ''; 
            
            try {
                const response = await fetch('https://fakestoreapi.com/products');
                if (!response.ok) throw new Error('Failed to fetch products');
                products = await response.json(); // Update products array
                renderProducts(products); // Render the products
            } catch (error) {
                errorDiv.textContent = 'Error: ' + error.message; // Display error
            } finally {
                loader.style.display = 'none'; // Hide loader
            }
        }

        function renderProducts(prods) {
            const container = document.getElementById('products-container');
            container.innerHTML = ''; // Clear existing content
            
            prods.forEach(product => {
                const article = document.createElement('article');
                article.className = 'product-card';
                article.innerHTML = `
                    <img src="${product.image}" alt="${product.title}">
                    <h2>${product.title}</h2>
                    <p class="category">Category: ${product.category}</p>
                    <p class="price">Price: $${product.price}</p>
                    <p class="rating">Rating: ${'★'.repeat(Math.round(product.rating.rate))}/5</p>
                `;
                container.appendChild(article);
            });
        }

        // Search Functionality
        document.getElementById('search').addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const filteredProducts = products.filter(product =>
                product.title.toLowerCase().includes(searchTerm) ||
                product.category.toLowerCase().includes(searchTerm)
            );
            renderProducts(filteredProducts); // Re-render with filtered list
        });

        // Sorting Functionality
        document.getElementById('sort').addEventListener('change', (e) => {
            let sortedProducts = [...products]; // Work on a copy of the original array
            
            if (e.target.value === 'low-to-high') {
                sortedProducts.sort((a, b) => a.price - b.price); // Sort low to high
            } else if (e.target.value === 'high-to-low') {
                sortedProducts.sort((a, b) => b.price - a.price); // Sort high to low
            }
            
            renderProducts(sortedProducts); // Re-render with sorted list
        });

        // Auto-Refresh Functionality
        document.getElementById('auto-refresh').addEventListener('click', () => {
            if (intervalId) {
                clearInterval(intervalId); // Stop auto-refresh
                intervalId = null;
                document.getElementById('auto-refresh').textContent = 'Start Auto-Refresh'; // Update button text
            } else {
                fetchProducts(); // Initial fetch
                intervalId = setInterval(fetchProducts, 3000); // Refresh every 30 seconds
                document.getElementById('auto-refresh').textContent = 'Stop Auto-Refresh'; // Update button text
            }
        });

        // Initial Fetch
        fetchProducts();
    
        