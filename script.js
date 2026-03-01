// --- LOGIQUE MODE SOMBRE ---
const htmlEl = document.documentElement;
const themeBtn = document.getElementById('theme-toggle');
const themeIcon = themeBtn ? themeBtn.querySelector('i') : null;

if (htmlEl && themeBtn && themeIcon) {
    // Charger la préférence utilisateur
    const savedTheme = localStorage.getItem('theme') || 'light';
    htmlEl.setAttribute('data-theme', savedTheme);
    updateIcon(savedTheme);

    // Écouteur d'événement sur le bouton
    themeBtn.addEventListener('click', () => {
        const currentTheme = htmlEl.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        htmlEl.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateIcon(newTheme);
    });
}

// Mettre à jour l'icône (Soleil/Lune)
function updateIcon(theme) {
    if (!themeIcon) return;

    if (theme === 'dark') {
        themeIcon.classList.replace('ph-moon', 'ph-sun');
    } else {
        themeIcon.classList.replace('ph-sun', 'ph-moon');
    }
}

// --- BASE DE DONNÉES PRODUITS ---
const baseDeDonnees = [
    // --- WAX & BAZIN (Les classiques) ---
    { 
        id: 1, 
        nom: "Super-Wax Vlisco", 
        cat: "wax", 
        prix: "105.00€", 
        // Image : Tissus colorés (Eva Blue - Unsplash)
        img: "pix.jfif", 
        tag: "Best-Seller" 
    },
    { 
        id: 2, 
        nom: "Bazin Riche", 
        cat: "bazin", 
        prix: "15.00€ le mètre", 
        // Image : Textiles bleus, jaunes et rouges (Prince Abid - Unsplash)
        img: "Pix6.webp", 
        tag: null 
    },
    
    // --- JULIUS ---
    { 
        id: 3, 
        nom: "Julius Hollandais", 
        cat: "julius", 
        prix: "32.00€", 
        // Image : Femme en tenue traditionnelle (Stephen Tettey Atsu - Unsplash)
        img: "Pix4.webp", 
        tag: "Tendance" 
    },
    { 
        id: 4, 
        nom: "Julius Prestige Or", 
        cat: "julius", 
        prix: "75.00€", 
        // Image : Détail tissu doré/luxe (Kateryna Hliznitsova - Unsplash)
        img: "Pix5.webp", 
        tag: null 
    },

    // --- GRAND SUPER WAX (GSW) ---
    { 
        id: 5, 
        nom: "Grand Super Wax", 
        cat: "gsw", 
        prix: "210.00€", 
        // Image : Texture tissu bleu/noir (Igor Omilaev - Unsplash)
        img: "Pix2.webp", 
        tag: "Luxe" 
    },
    { 
        id: 6, 
        nom: "Getzner", 
        cat: "gsw", 
        prix: "15.00€", 
        // Image : Marché de tissus (Unsplash)
        img: "Pix3.JFIF", 
        tag: "Exclusif" 
    },
];

// --- LOGIQUE D'AFFICHAGE ---
const grille = document.getElementById('grid-produits');

const afficherProduits = (filtre = 'all') => {
    grille.innerHTML = '';
    
    const produitsFiltres = filtre === 'all' 
        ? baseDeDonnees 
        : baseDeDonnees.filter(p => p.cat === filtre);

    produitsFiltres.forEach(p => {
        const carte = document.createElement('div');
        carte.className = 'product-card';
        carte.innerHTML = `
            <div class="card-image">
                <img src="${p.img}" alt="${p.nom}">
                ${p.tag ? `<span class="tag">${p.tag}</span>` : ''}
            </div>
            <div class="card-details">
                <div class="card-cat">${formatCategorie(p.cat)}</div>
                <h3 class="card-title">${p.nom}</h3>
                <div style="font-weight: 700; color: var(--color-red);">${p.prix}</div>
            </div>
        `;
        grille.appendChild(carte);
    });
};

// Formater le nom de la catégorie pour l'affichage
const formatCategorie = (cat) => {
    if (cat === 'gsw') return 'Grand Super Wax';
    if (cat === 'julius') return 'Julius';
    return cat; // Renvoie 'wax' ou 'bazin' tel quel
}

// Fonction de filtrage et gestion des boutons actifs
const filtrerProduits = (categorie) => {
    afficherProduits(categorie);
    
    document.querySelectorAll('.filter-btn').forEach(btn => {
        const estActif = btn.innerText.toLowerCase() === categorie 
            || (categorie === 'all' && btn.innerText === 'Tout')
            || (categorie === 'gsw' && btn.innerText === 'Grand Super Wax');
        btn.classList.toggle('active', estActif);
    });
};

// --- MENU MOBILE ---
const mobileMenuBtn = document.getElementById('mobile-menu-btn');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        const isOpen = document.body.classList.toggle('nav-open');
        mobileMenuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
}

// Lancement au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
    afficherProduits('all');
});