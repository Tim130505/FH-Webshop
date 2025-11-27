"use strict";

function product_wrapper(element) {
    element.innerHTML += `
    <div class="product_wrapper">
    </div>
    `;
}

/*Definitionen der HTML Elemente für die Produkte*/

function muetze(element) {
    element.innerHTML += `
    <a href="produkt.html#muetze" class="product_container_link">
        <figure class="product-container">
            <p class="favoriten-markieren">&hearts;</p>
            <img alt="Hochschul Mütze" src="bilder/Mütze_Groß_Hochschule_Logo.png">
            <figcaption>
                <h2 class="markenname">Hochschule Trier</h2>
                <h2 class="produktbeschreibung">Norm Beanie Unisex-Mütze-Black</h2>
                <p class="normaler-preis">14,99€</p>
                <p class="empty_field">Platzhalter</p>
            </figcaption>
        </figure>
    </a>
    `;
};

function cap(element) {
    element.innerHTML += `
    <a href="produkt.html#kappe" class="product_container_link">
    <figure class="product-container">
        <p class="favoriten-markieren">&hearts;</p>
        <img alt="Hochschul Mütze" src="bilder/Cap_Hochschul_Logo_Neu.png">
        <figcaption>
            <h2 class="markenname">Hochschule Trier</h2>
            <h2 class="produktbeschreibung">Kappe mit Hochschullogo</h2>
            <p class="reduzierter-preis">9,99€</p>
            <p class="ursprungs-preis">ursprünglich: <s>14,99€</s><span class="rabatt-prozent"> -33%</span></p>
        </figcaption>
        </figure>
    </a>    
    `;
};

function hoodie(element) {
    element.innerHTML += `
    <a href="produkt.html#hoodie" class="product_container_link">
        <figure class="product-container">
            <p class="favoriten-markieren">&hearts;</p>
            <img alt="Hochschul Hoodie" src="bilder/Hoodie_Hochschul_Logo_Neu.png">
            <figcaption>
                <h2 class="markenname">Hochschule Trier</h2>
                <h2 class="produktbeschreibung">Hochschul Hoodie Herren</h2>
                <p class="normaler-preis">29,99€</p>
                <p class="empty_field">Platzhalter</p>
            </figcaption>
        </figure>
    </a>
    `;
};

function hoodieFrau(element) {
    element.innerHTML += `
    <a href="produkt.html#hoodieFrau" class="product_container_link">
        <figure class="product-container">
            <p class="favoriten-markieren">&hearts;</p>
            <img alt="Hochschul Hoodie Black" src="bilder/Hoodie_Frauen_Hochschule_Logo.png">
            <figcaption>
                <h2 class="markenname">Hochschule Trier</h2>
                <h2 class="produktbeschreibung">Hochschul Hoodie Damen</h2>
                <p class="normaler-preis">29,99€</p>
                <p class="empty_field">Platzhalter</p>
            </figcaption>
        </figure>
    </a>
    `;

};

function flasche(element) {
    element.innerHTML += `
    <a href="produkt.html#flasche" class="product_container_link">
        <figure class="product-container">
            <p class="favoriten-markieren">&hearts;</p>
            <img alt="Hochschul Flasche" src="bilder/Flasche_Hochschul_Logo_Neu.png">
            <figcaption>
                <h2 class="markenname">Hochschule Trier</h2>
                <h2 class="produktbeschreibung">Flasche mit Hochschullogo</h2>
                <p class="reduzierter-preis">24,85€</p>
                <p class="ursprungs-preis">ursprünglich: <s>29,95€</s><span class="rabatt-prozent"> -17%</span></p>
            </figcaption>
        </figure>
    </a>
    `;
};

function tshirt(element) {
    element.innerHTML += `
    <a href="produkt.html#tshirt" class="product_container_link">
        <figure class="product-container">
            <p class="favoriten-markieren">&hearts;</p>
            <img alt="Hochschul Tshirt" src="bilder/T-Shirt_Hochschul_Logo_Neu.png">
            <figcaption>
                <h2 class="markenname">Hochschule Trier</h2>
                <h2 class="produktbeschreibung">Hochschul T-Shirt</h2>
                <p class="normaler-preis">14,99€</p>
                <p class="empty_field">Platzhalter</p>
            </figcaption>
        </figure>
    </a>
    `;
};

function hoodieKinder(element) {
    element.innerHTML += `
    <a href="produkt.html#hoodieKind" class="product_container_link">
        <figure class="product-container">
            <p class="favoriten-markieren">&hearts;</p>
            <img alt="Hochschul Hoodie" src="bilder/Hoodie_Kinder_Hochschule_Logo.png">
            <figcaption>
                <h2 class="markenname">Hochschule Trier</h2>
                <h2 class="produktbeschreibung">Hochschul Hoodie Kinder</h2>
                <p class="normaler-preis">19,99€</p>
                <p class="empty_field">Platzhalter</p>
            </figcaption>
        </figure>
    </a>
    `;
};

    

function loadAll() {
    const ps = document.getElementById('product_space');

    ps.innerHTML = "";

    product_wrapper(ps);
    product_wrapper(ps);
    product_wrapper(ps);

    const pw = document.getElementsByClassName('product_wrapper');


    muetze(pw[0]);
    cap(pw[0]);
    hoodie(pw[0]);
    hoodieFrau(pw[1]);
    hoodieKinder(pw[1])
    flasche(pw[1]);
    tshirt(pw[2]);


    variableSize();


}

function loadMuetzen() {
    const ps = document.getElementById('product_space');

    ps.innerHTML = "";

    product_wrapper(ps);

    const pw = document.getElementsByClassName('product_wrapper');

    muetze(pw[0]);
    cap(pw[0]);
}

function loadTshirts() {
    const ps = document.getElementById('product_space');

    ps.innerHTML = "";
    
    product_wrapper(ps);

    const pw = document.getElementsByClassName('product_wrapper');

    tshirt(pw[0]);
}

function loadFlaschen() {
    const ps = document.getElementById('product_space');

    ps.innerHTML = "";

    product_wrapper(ps);

    const pw = document.getElementsByClassName('product_wrapper');

    flasche(pw[0]);
}

function loadHoodies() {
    const ps = document.getElementById('product_space');

    ps.innerHTML = "";

    product_wrapper(ps);

    const pw = document.getElementsByClassName('product_wrapper');

    hoodie(pw[0]);
    hoodieFrau(pw[0]);
    hoodieKinder(pw[0]);
}

function neuUndHighlights() {
    const ps = document.getElementById('product_space');

    ps.innerHTML = "";

    product_wrapper(ps);

    const pw = document.getElementsByClassName('product_wrapper');

    flasche(pw[0]);
    hoodieKinder(pw[0]);
}

function loadSaledItems() {
    const ps = document.getElementById('product_space');

    ps.innerHTML = "";

    product_wrapper(ps);

    const pw = document.getElementsByClassName('product_wrapper');

    flasche(pw[0]);
    cap(pw[0]);
}

function loadKinder() {
    const ps = document.getElementById('product_space');

    ps.innerHTML = "";

    product_wrapper(ps);

    const pw = document.getElementsByClassName('product_wrapper');

    hoodieKinder(pw[0]);
}

function loadHerren() {
    const ps = document.getElementById('product_space');

    ps.innerHTML = "";

    product_wrapper(ps);

    const pw = document.getElementsByClassName('product_wrapper');

    hoodie(pw[0]);
    cap(pw[0]);
}

function loadDamen() {
    const ps = document.getElementById('product_space');

    ps.innerHTML = "";

    product_wrapper(ps);

    const pw = document.getElementsByClassName('product_wrapper');

    hoodieFrau(pw[0]);
}

function openMenu() {
    if(document.getElementsByClassName('dropdown-menu')[0].style.display == 'block') {
        document.getElementsByClassName('dropdown-menu')[0].style.display = 'none';
        document.getElementsByClassName('dropdown-menu')[0].style.opacity = '0';
        document.getElementsByClassName('dropdown-menu')[0].style.visibility = 'hidden';
    }else {
        document.getElementsByClassName('dropdown-menu')[0].style.display = 'block';
        document.getElementsByClassName('dropdown-menu')[0].style.opacity = '1';
        document.getElementsByClassName('dropdown-menu')[0].style.visibility = 'visible';
    }
}

function applyHashChange() {
    if(window.location.hash == "") {
        window.location.hash = "#alles";
        loadAll();
    }else if(window.location.hash == "#alles") {
        loadAll();
    }else if(window.location.hash == "#huete") {
        loadMuetzen();
    }else if(window.location.hash == "#tshirts") {
        loadTshirts();
    }else if(window.location.hash == "#flaschen") {
        loadFlaschen();
    }else if(window.location.hash == "#hoodies") {
        loadHoodies();
    }else if(window.location.hash == "#new") {
        neuUndHighlights();
    }else if(window.location.hash == "#sale") {
        loadSaledItems();
    }else if(window.location.hash == "#kinder") {
        loadKinder();
    }else if(window.location.hash == "#herren") {
        loadHerren();
    }else if(window.location.hash == "#damen") {
        loadDamen();
    }
}
window.onhashchange = function() {
    applyHashChange();
}

onclick = function() {
    if(this.event.target !== this.document.getElementById('dropdown') && this.document.getElementsByClassName('dropdown-menu')[0].style.display == 'block') {
        openMenu();
    }else if(this.event.target === this.document.getElementById('user_profile_button')) {
        openMenu();
    }
}
window.onload = function() {
    applyHashChange();
    loadAll();
    window.addEventListener('resize', function() {
        variableSize();
    });
    onloading();

    document.getElementById('user_profile_button').addEventListener('keydown', function() {
        if(event.key == 'Enter') {
            openMenu();
        };
    });


};

