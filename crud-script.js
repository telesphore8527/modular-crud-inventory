const initialCategories = [
    {id: 1, name: "Électronique"},
    {id: 2, name: "Vêtements"},
    {id: 3, name: "Alimentation"},
    {id: 4, name: "Meubles"}
];


const initialProducts = [
    {id: 1, name: "Ordinateur portable", price: 899.99, categoryId: 1},
    {id: 2, name: "T-shirt", price: 19.99, categoryId: 2},
    {id: 3, name: "Pommes", price: 2.49, categoryId: 3},
    {id: 4, name: "Chaise", price: 49.99, categoryId: 4},
    {id: 5, name: "Smartphone", price: 599.99, categoryId: 1}
];
const CATEGORIES_KEY = 'categories';
const PRODUCTS_KEY = 'products';
function loadData(key, initialData) {
    const savedData = localStorage.getItem(key);
    if (savedData) {
        return JSON.parse(savedData);//transforme une chaine de caractere en objet js
    } else {
        // Si aucune donnée dans le localStorage, on utilise les données initiales
        localStorage.setItem(key, JSON.stringify(initialData));//transforme un objet js en chaine de texte json
        return initialData;
    }
}
function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
    console.log(`Données sauvegardées (${key})`);
}
let categories = [];
let editingCategoryId = null;
function loadAndDisplayCategories() {
    categories = loadData(CATEGORIES_KEY, initialCategories);
    displayCategories();
}
function displayCategories() {
    const categoryList = document.getElementById('categoryList');
    categoryList.innerHTML = '';
    
    categories.forEach(category => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${category.name}</span>
            <div>
                <button class="edit-btn" onclick="editCategory(${category.id})">Modifier</button>
                <button class="delete-btn" onclick="deleteCategory(${category.id})">Supprimer</button>
            </div>
        `;
        categoryList.appendChild(li);
    });
    
    // Mettre à jour la liste des catégories dans le formulaire produit
    updateCategoryDropdown();
}
function saveCategory() {
    const nameInput = document.getElementById('categoryName');
    const name = nameInput.value.trim();
    
    if (!name) return;
    
    if (editingCategoryId !== null) {
        // Modification
        const index = categories.findIndex(c => c.id === editingCategoryId);
        if (index >= 0) {
            categories[index].name = name;
        }
        editingCategoryId = null;
    } else {
        // Ajout
        const newId = categories.length > 0 ? Math.max(...categories.map(c => c.id)) + 1 : 1;
        categories.push({
            id: newId,
            name: name
        });
    }
    
    // Sauvegarder et réafficher
    saveData(CATEGORIES_KEY, categories);
    displayCategories();
    resetCategoryForm();
}
function editCategory(id) {
    const category = categories.find(c => c.id === id);
    if (category) {
        document.getElementById('categoryId').value = id;
        document.getElementById('categoryName').value = category.name;
        editingCategoryId = id;
        document.getElementById('categoryName').focus();
    }
}
function deleteCategory(id) {
    if (confirm('Supprimer cette categorie supprimera tous les produits asscocies voulez vous continuer?')) {
        // Vérifier si la catégorie est utilisée par des produits
        products=products.filter(p=>p.categoryId !== id);
        saveData(PRODUCTS_KEY,products);  
        categories = categories.filter(c => c.id !== id);
        saveData(CATEGORIES_KEY, categories);
        displayProducts();
        displayCategories();
    }
}
function resetCategoryForm() {
    document.getElementById('categoryForm').reset();
    document.getElementById('categoryId').value = '';
    editingCategoryId = null;
}
let products = [];
let editingProductId = null;
function loadAndDisplayProducts() {
    products = loadData(PRODUCTS_KEY, initialProducts);
    displayProducts();
}
function displayProducts() {
    const productList = document.getElementById('productList');
    productList.innerHTML = '';
    
    products.forEach(product => {
        const category = categories.find(c => c.id === product.categoryId);
        const categoryName = category ? category.name : 'Inconnue';
        
        const li = document.createElement('li');
        li.innerHTML = `
            <div>
                <strong>${product.name}</strong><br>
                <small>${product.price} € - ${categoryName}</small>
            </div>
            <div>
                <button class="edit-btn" onclick="editProduct(${product.id})">Modifier</button>
                <button class="delete-btn" onclick="deleteProduct(${product.id})">Supprimer</button>
            </div>
        `;
        productList.appendChild(li);
    });
}
function updateCategoryDropdown() {
    const dropdown = document.getElementById('productCategory');
    dropdown.innerHTML = '';
    
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category.id;
        option.textContent = category.name;
        dropdown.appendChild(option);
    });
}
function saveProduct() {
    const nameInput = document.getElementById('productName');
    const priceInput = document.getElementById('productPrice');
    const categorySelect = document.getElementById('productCategory');
    
    const name = nameInput.value.trim();
    const price = parseFloat(priceInput.value);
    const categoryId = parseInt(categorySelect.value);
    
    if (!name || isNaN(price) || !categoryId) return;
    
    if (editingProductId !== null) {
        // Modification
        const index = products.findIndex(p => p.id === editingProductId);
        if (index >= 0) {
            products[index] = {
                id: editingProductId,
                name,
                price,
                categoryId
            };
        }
        editingProductId = null;
    } else {
        // Ajout
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
        products.push({
            id: newId,
            name,
            price,
            categoryId
        });
    }
    
    // Sauvegarder et réafficher
    saveData(PRODUCTS_KEY, products);
    displayProducts();
    resetProductForm();
}
function editProduct(id) {
    const product = products.find(p => p.id === id);
    if (product) {
        document.getElementById('productId').value = id;
        document.getElementById('productName').value = product.name;
        document.getElementById('productPrice').value = product.price;
        document.getElementById('productCategory').value = product.categoryId;
        editingProductId = id;
        document.getElementById('productName').focus();
    }
}
function deleteProduct(id) {
    if (confirm('Voulez-vous vraiment supprimer ce produit ?')) {
        products = products.filter(p => p.id !== id);
        saveData(PRODUCTS_KEY, products);
        displayProducts();
    }
}
function resetProductForm() {
    document.getElementById('productForm').reset();
    document.getElementById('productId').value = '';
    editingProductId = null;
}
function initializeApp() {
    loadAndDisplayCategories();
    loadAndDisplayProducts();
    
    // Événements pour les catégories
    document.getElementById('categoryForm').addEventListener('submit', function(e) {
        e.preventDefault();
        saveCategory();
    });
    
    document.getElementById('cancelCategoryBtn').addEventListener('click', resetCategoryForm);
    
    // Événements pour les produits
    document.getElementById('productForm').addEventListener('submit', function(e) {
        e.preventDefault();
        saveProduct();
    });
    
    document.getElementById('cancelProductBtn').addEventListener('click', resetProductForm);
}
document.addEventListener('DOMContentLoaded', initializeApp);
