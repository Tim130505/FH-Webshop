"use-strict";


/*Anpassen des Buy Containers auf der Produktseite*/
function changeProductBuyContainer(preis, ursprungspreis, productName) {

    const rabatt = Math.round((1 - (preis / ursprungspreis)) * 100);
    const rabatt_absolute = ursprungspreis - preis;

    if(productName === 'Flasche') {
        document.getElementById('size').style.display = 'none';
        document.getElementById('size_label').style.display = 'none';
    }

    document.getElementById('product_buy_container').firstChild.nextSibling.nextSibling.nextSibling.innerHTML = preis+'€';
    if (rabatt_absolute === 0) {
        document.getElementById('product_buy_container').firstChild.nextSibling.nextSibling.nextSibling.nextSibling.nextSibling.style.display = 'none';
        document.getElementById('product_buy_container').firstChild.nextSibling.nextSibling.nextSibling.style.marginBottom = '3vh';
    }else {
        document.getElementById('product_buy_container').firstChild.nextSibling.nextSibling.nextSibling.nextSibling.nextSibling.innerHTML = 'Ursprünglich: <s>'+ursprungspreis+'€</s><span class="rabatt-prozent"> -'+rabatt+'%</span>';

    };

    document.getElementById('addToCartForm').addEventListener('submit', function(event){
        event.preventDefault();

        event.getItem = function() {
            console.log(event.getItem);
        }

        let size = document.getElementById('size').value;

        if(document.getElementById('size').style.display === 'none') {
            size = '1l'
        }

        let color = document.getElementById('color').value;
        addToCart(size, color, productName, preis, rabatt_absolute);
        let cart = JSON.parse(localStorage.getItem('cart'));
    });

}

/*Anpassen des Inhaltes der Produktseite*/
function loadCap(){

    document.getElementById('product_page_container').innerHTML = '';
    document.getElementById('product_page_container').innerHTML = `
    <figure class="product-page-image">
        <img src="bilder/Cap_Hochschul_Logo_Neu.png" alt="Produktbild der Kappe">
        <figcaption>
            <h2>Hochschule Trier Kappe</h2>
            <p>Kurze Beschreibung des Produkts. Material: 100% Polyester. Pflegehinweise: Handwäsche empfohlen.</p>
        </figcaption>
    </figure>
    <div class="brand-info">
        <img src="bilder/hochschule_logo.png" alt="hochschule-trier">
        <h3>Über die Kappe</h3>
        <p>Leichte, atmungsaktive Materialien bieten hohen Tragekomfort auch an warmen Tagen.</p>
        <p>Wasserdichte Technologie schützt vor Regen und hält Sie trocken.</p>
        <p>Verstellbarer Verschluss sorgt für eine perfekte Passform für jede Kopfgröße.</p>
        <p>Schweißabsorbierendes Innenband leitet Feuchtigkeit ab, um Ihre Haut trocken und komfortabel zu halten.</p>
        <p>Robustes Design und UV-Schutz schützen Sie vor Sonne und anderen Witterungseinflüssen.</p>
        <div class="neverstop">
            <img src="bilder/neverstop.png" alt="Never stop exploring">
        </div>                
    </div> 
    `;

    changeProductBuyContainer(9.99, 14.99, 'Kappe');
}


function loadMuetze(){
    document.getElementById('product_page_container').innerHTML = '';
    document.getElementById('product_page_container').innerHTML = `
    <figure class="product-page-image">
        <img src="bilder/Mütze_Groß_Hochschule_Logo.png" alt="Produktbild der Mütze">
        <figcaption>
            <h2>Hochschule Trier Mütze</h2>
            <p>Kurze Beschreibung des Produkts. Material: 95% Polyester, 4% sonstige Fasern, 1% Elasthan. Pflegehinweise: Handwäsche.</p>
        </figcaption>
    </figure>
    <div class="brand-info">
        <img src="bilder/hochschule_logo.png" alt="hochschule-trier">
        <h3>Über die Mütze</h3>
        <p>Atmungsaktive, wasserdichte und winddichte Stofftechnologien schützen Sie vor Regen, Wind und Schnee.</p>
        <p>Thermische Technologien, entworfen, um Wärme und Atmungsaktivität in Umgebungen mit milden oder sehr kalten Temperaturen zu bieten.</p>
        <p>Schweißabsorbierende Technologie leitet Feuchtigkeit ab, um Ihre Haut jederzeit trocken und komfortabel zu halten.</p>
        <p>Leistungsstarke Technologien, die Ihnen helfen, sich nicht zu bewegen.</p>
        <div class="neverstop">
            <img src="bilder/neverstop.png" alt="Never stop exploring">
        </div>                
    </div> 
    `;

    changeProductBuyContainer(14.99, 14.99, 'Mütze');
}

function loadHoodie(){
    document.getElementById('product_page_container').innerHTML = '';
    document.getElementById('product_page_container').innerHTML = `
    <figure class="product-page-image">
        <img src="bilder/Hoodie_Hochschul_Logo_Neu.png" alt="Produktbild des Hoodies">
        <figcaption>
            <h2>Hochschule Trier Hoodie Herren</h2>
            <p>Kurze Beschreibung. Material: 80% Baumwolle, 20% Polyester. Pflegehinweise: Maschinenwäsche bei 30°C, nicht trocknergeeignet.</p>
        </figcaption>
    </figure>
    <div class="brand-info">
        <img src="bilder/hochschule_logo.png" alt="hochschule-trier">
        <h3>Über den Hoodie</h3>
        <p>Atmungsaktive und winddichte Stofftechnologien schützen Sie vor der Kälte des Winters.</p>
        <p>Thermische Technologien, entworfen, um Wärme und Atmungsaktivität in Umgebungen mit milden oder sehr kalten Temperaturen zu bieten.</p>
        <p>Schweißabsorbierende Technologie leitet Feuchtigkeit ab, um Ihre Haut jederzeit trocken und komfortabel zu halten.</p>
        <p>Leistungsstarke Technologien sorgen für maximalen Komfort und Bewegungsfreiheit.</p>
        <div class="neverstop">
            <img src="bilder/neverstop.png" alt="Never stop exploring">
        </div>                
    </div> 
    `;

    changeProductBuyContainer(29.99, 29.99, 'Hoodie');
}

function loadHoodieFrau() {
    document.getElementById('product_page_container').innerHTML = '';
    document.getElementById('product_page_container').innerHTML = `
    <figure class="product-page-image">
        <img src="bilder/Hoodie_Frauen_Hochschule_Logo.png" alt="Produktbild des Hoodies">
        <figcaption>
            <h2>Hochschule Trier Hoodie Damen</h2>
            <p>Kurze Beschreibung: Material. 80% Baumwolle, 20% Polyester. Pflegehinweise: Maschinenwäsche bei 30°C, nicht trocknergeeignet.</p>
        </figcaption>
    </figure>
    <div class="brand-info">
        <img src="bilder/hochschule_logo.png" alt="hochschule-trier">
        <h3>Über den Hoodie</h3>
        <p>Atmungsaktiveund winddichte Stofftechnologien schützen Sie vor eisiger Kälte im Winter.</p>
        <p>Thermische Technologien, entworfen, um Wärme und Atmungsaktivität in Umgebungen mit milden oder sehr kalten Temperaturen zu bieten.</p>
        <p>Schweißabsorbierende Technologie leitet Feuchtigkeit ab, um Ihre Haut jederzeit trocken und komfortabel zu halten.</p>
        <p>Leistungsstarke Technologien sorgen für maximalen Komfort und Bewegungsfreiheit.</p>
        <div class="neverstop">
            <img src="bilder/neverstop.png" alt="Never stop exploring">
        </div>                
    </div> 
    `

    changeProductBuyContainer(29.99, 29.99, 'Frauenhoodie');
}

function loadFlasche() {
    document.getElementById('product_page_container').innerHTML = '';
    document.getElementById('product_page_container').innerHTML = `
        <figure class="product-page-image">
            <img src="bilder/Flasche_Hochschul_Logo_Neu.png" alt="Produktbild der Flasche">
            <figcaption>
                <h2>Hochschule Trier Flasche</h2>
                <p>Kurze Beschreibung des Produkts: Material: 100% Edelstahl, BPA-frei. Volumen: 600 ml. Pflegehinweise: Handwäsche empfohlen.</p>
            </figcaption>
        </figure>
        <div class="brand-info">
            <img src="bilder/hochschule_logo.png" alt="hochschule-trier">
            <h3>Über die Flasche</h3>
            <p>Doppelwandige Isolierungstechnologie hält Getränke bis zu 12 Stunden heiß oder 24 Stunden kalt.</p>
            <p>Hochwertige, BPA-freie Materialien garantieren Geschmacksneutralität und Langlebigkeit.</p>
            <p>Auslaufsicheres Design und robuste Konstruktion für den akiven Alltag oder Outdoor-Abenteuer.</p>
            <p>Einfache Reinigung und ergonomisches Design sorgen für maximalen Komfort und Benutzerfreundlichkeit.</p>
            <div class="neverstop">
                <img src="bilder/neverstop.png" alt="Never stop exploring">
            </div>                
        </div> 
    `;

    changeProductBuyContainer(24.99, 29.95, 'Flasche');
}

function hoodieKinder() {
    document.getElementById('product_page_container').innerHTML = '';
    document.getElementById('product_page_container').innerHTML = `
    <figure class="product-page-image">
        <img src="bilder/Hoodie_Kinder_Hochschule_Logo.png" alt="Produktbild des Hoodies">
        <figcaption>
            <h2>Hochschule Trier Hoodie Kinder</h2>
            <p>Kurze Beschreibung: Material. 80% Baumwolle, 20% Polyester. Pflegehinweise: Maschinenwäsche bei 30°C, nicht trocknergeeignet.</p>
        </figcaption>
    </figure>
    <div class="brand-info">
        <img src="bilder/hochschule_logo.png" alt="hochschule-trier">
        <h3>Über den Hoodie</h3>
        <p>Atmungsaktive und winddichte Stofftechnologien schützen Sie vor winterlicher Kälte.</p>
        <p>Thermische Technologien, entworfen, um Wärme und Atmungsaktivität in Umgebungen mit milden oder sehr kalten Temperaturen zu bieten.</p>
        <p>Schweißabsorbierende Technologie leitet Feuchtigkeit ab, um Ihre Haut jederzeit trocken und komfortabel zu halten.</p>
        <p>Leistungsstarke Technologien sorgen für maximalen Komfort und Bewegungsfreiheit.</p>
        <div class="neverstop">
            <img src="bilder/neverstop.png" alt="Never stop exploring">
        </div>                
    </div> 
    `;

    changeProductBuyContainer(19.99, 19.99, 'Kinderhoodie');
}

function loadTshirt() {
    document.getElementById('product_page_container').innerHTML = '';
    document.getElementById('product_page_container').innerHTML = `
    <figure class="product-page-image">
        <img src="bilder/T-Shirt_Hochschul_Logo_Neu.png" alt="Produktbild des T-Shirts">
        <figcaption>
            <h2>Hochschule Trier T-Shirt</h2>
            <p>Kurze Beschreibung des Produkts. Material: 95% Polyester, 4% sonstige Fasern, 1% Elasthan. Pflegehinweise: Handwäsche.</p>
        </figcaption>
    </figure>
    <div class="brand-info">
        <img src="bilder/hochschule_logo.png" alt="hochschule-trier">
        <h3>Über das T-Shirt</h3>
        <p>Hochwertige Baumwollmischung für angenehmen Tragekomfort und Atmungsaktivität.</p>
        <p>Feuchtigkeitsableitende Technologie hält Sie auch an warmen Tagen trocken und frisch.</p>
        <p>Langlebiger Stoff mit formstabilem Schnitt – ideal für Alltag und Freizeit.</p>
        <p>Pflegeleicht und maschinenwaschbar für unkomplizierte Nutzung.</p>
        <div class="neverstop">
            <img src="bilder/neverstop.png" alt="Never stop exploring">
        </div>
    </div> 
    `;

    changeProductBuyContainer(14.99, 14.99, 'Tshirt');
}

function decideHash() {
    if (window.location.hash === '#kappe') {
        loadCap();
    }else if (window.location.hash === '#muetze') {
        loadMuetze();
    }else if (window.location.hash === '#hoodie') {
        loadHoodie();
    }else if (window.location.hash === '#hoodieFrau') {
        loadHoodieFrau();
    }else if (window.location.hash === '#flasche') {
        loadFlasche();
    }else if (window.location.hash === '#hoodieKind') {
        hoodieKinder();
    }else if (window.location.hash === '#tshirt') {
        loadTshirt();
    }
}

/*Zum Einkaufswagen hinzufügen und direkt kaufen*/

function addToCart(size, color, productName, price, rabatt) {
    let new_cart_item = [];
    new_cart_item.push(productName, price, size, color, rabatt);

    document.getElementById('addToCart').style.backgroundColor = 'rgb(8, 126, 0)';
    setTimeout(function() {
        document.getElementById('addToCart').style.backgroundColor = 'rgb(0, 97, 15)';
    }, 150);

    let cart = JSON.parse(localStorage.getItem('cart'));
    cart.push(new_cart_item);
    localStorage.setItem('cart', JSON.stringify(cart));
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

onclick = function() {
    if(this.event.target !== this.document.getElementById('dropdown') && this.document.getElementsByClassName('dropdown-menu')[0].style.display == 'block') {
        openMenu();
    }else if(this.event.target === this.document.getElementById('user_profile_button')) {
        openMenu();
    }
}

onload = function() {
    let cart = [];
    try {
        if (localStorage.getItem('cart').length === 0) {
            localStorage.setItem('cart', JSON.stringify(cart));
        }else {
            cart = JSON.parse(localStorage.getItem('cart'));
        }
    }catch {
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    variableSize();
    decideHash();
    window.addEventListener('resize', variableSize);
    onloading();

    document.getElementById('user_profile_button').addEventListener('keydown', function() {
        if(event.key == 'Enter') {
            openMenu();
        };
    });

};

onhashchange = decideHash;