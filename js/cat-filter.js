// Cat Filtering and Search Functionality

// Sample cat data (in a real app, this would come from an API)
const catsData = [
    {
        id: 1,
        name: "Whiskers",
        age: 2,
        breed: "Tabby",
        gender: "Male",
        image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        traits: ["Playful", "Curious", "Friendly"],
        category: ["adult", "playful"],
        description: "Whiskers is a playful and curious cat who loves chasing toys and getting chin scratches."
    },
    {
        id: 2,
        name: "Luna",
        age: 3,
        breed: "Black Domestic Shorthair",
        gender: "Female",
        image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        traits: ["Calm", "Gentle", "Affectionate"],
        category: ["adult", "calm"],
        description: "Luna is a calm and gentle soul who enjoys napping in sunny spots and quiet cuddles."
    },
    {
        id: 3,
        name: "Ginger",
        age: 1,
        breed: "Orange Tabby",
        gender: "Male",
        image: "https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        traits: ["Energetic", "Playful", "Adventurous"],
        category: ["kitten", "playful"],
        description: "Ginger is full of energy and loves playing with feather wands and climbing cat trees."
    },
    {
        id: 4,
        name: "Mittens",
        age: 4,
        breed: "Tuxedo",
        gender: "Female",
        image: "https://images.unsplash.com/photo-1543852786-1cf6624b9987?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        traits: ["Sophisticated", "Observant", "Independent"],
        category: ["adult", "calm"],
        description: "Mittens is a sophisticated cat who enjoys watching birds from the window and gentle petting."
    },
    {
        id: 5,
        name: "Simba",
        age: 8,
        breed: "Maine Coon Mix",
        gender: "Male",
        image: "https://images.unsplash.com/photo-1574145112594-8b51d8c6c341?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        traits: ["Majestic", "Calm", "Loyal"],
        category: ["senior", "calm"],
        description: "Simba is a majestic senior cat who enjoys quiet companionship and gentle brushing."
    },
    {
        id: 6,
        name: "Bella",
        age: 1,
        breed: "Siamese Mix",
        gender: "Female",
        image: "https://images.unsplash.com/photo-1557246565-8a3d3ab5d7f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        traits: ["Vocal", "Playful", "Intelligent"],
        category: ["kitten", "playful"],
        description: "Bella is a talkative and intelligent kitten who loves interactive toys and learning tricks."
    }
];

let currentFilter = 'all';
let currentSearch = '';
let displayedCats = 6; // Start with 6 cats

// Initialize cat filtering
document.addEventListener('DOMContentLoaded', function() {
    const catsContainer = document.getElementById('cats-container');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('cat-search');
    const loadMoreBtn = document.getElementById('load-more-btn');
    
    if (!catsContainer) return;
    
    // Render initial cats
    renderCats();
    
    // Filter button event listeners
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Update filter and reset displayed count
            currentFilter = this.getAttribute('data-filter');
            displayedCats = 6;
            
            // Re-render cats
            renderCats();
            
            // Show/hide load more button
            const filteredCats = getFilteredCats();
            if (loadMoreBtn) {
                loadMoreBtn.style.display = filteredCats.length > displayedCats ? 'block' : 'none';
            }
        });
    });
    
    // Search input event listener
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            currentSearch = this.value.toLowerCase();
            displayedCats = 6;
            renderCats();
            
            // Show/hide load more button
            const filteredCats = getFilteredCats();
            if (loadMoreBtn) {
                loadMoreBtn.style.display = filteredCats.length > displayedCats ? 'block' : 'none';
            }
        });
    }
    
    // Load more button event listener
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            displayedCats += 3;
            renderCats();
            
            // Hide button if all cats are displayed
            const filteredCats = getFilteredCats();
            if (displayedCats >= filteredCats.length) {
                this.style.display = 'none';
            }
        });
    }
    
    // Function to get filtered cats based on current filter and search
    function getFilteredCats() {
        return catsData.filter(cat => {
            const matchesFilter = currentFilter === 'all' || cat.category.includes(currentFilter);
            const matchesSearch = currentSearch === '' || 
                cat.name.toLowerCase().includes(currentSearch) ||
                cat.breed.toLowerCase().includes(currentSearch) ||
                cat.traits.some(trait => trait.toLowerCase().includes(currentSearch));
            
            return matchesFilter && matchesSearch;
        });
    }
    
    // Function to render cats
    function renderCats() {
        const filteredCats = getFilteredCats();
        const catsToShow = filteredCats.slice(0, displayedCats);
        
        if (catsToShow.length === 0) {
            catsContainer.innerHTML = `
                <div class="no-results" style="grid-column: 1 / -1; text-align: center; padding: 40px;">
                    <h3>No cats found</h3>
                    <p>Try adjusting your filters or search terms.</p>
                </div>
            `;
            return;
        }
        
        catsContainer.innerHTML = catsToShow.map(cat => `
            <div class="cat-card" data-cat-id="${cat.id}">
                <div class="cat-image">
                    <img src="${cat.image}" alt="${cat.name}">
                </div>
                <div class="cat-info">
                    <h3>${cat.name}</h3>
                    <span class="cat-breed">${cat.breed}</span>
                    <p>${cat.age} ${cat.age === 1 ? 'year' : 'years'} old • ${cat.gender}</p>
                    <div class="cat-traits">
                        ${cat.traits.map(trait => `<span class="cat-trait">${trait}</span>`).join('')}
                    </div>
                    <p>${cat.description}</p>
                </div>
            </div>
        `).join('');
        
        // Update load more button visibility
        if (loadMoreBtn) {
            loadMoreBtn.style.display = filteredCats.length > displayedCats ? 'block' : 'none';
        }
    }
});