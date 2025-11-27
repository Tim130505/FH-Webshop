"use strict";
const heightOutput = document.querySelector('#height');
const widthOutput = document.querySelector('#width');
let istCollapsedMenuOpen = false;

function collapsed_summary() {

}

function variableSize() {
    if (window.innerWidth < 800) {

        for(let i = 0; i < document.getElementsByClassName('product_wrapper').length; i++) {
            document.getElementsByClassName('product_wrapper')[i].style.flexDirection = 'column';
        };
        document.getElementById('search').style.display = 'none';
        document.getElementsByTagName('header')[0].style.justifyContent = 'center';
        document.getElementsByTagName('header')[0].style.display = 'none';
        document.getElementById('collapsedMainLogo').style.display = 'flex';
        document.getElementById('collapsedMainLogoImage').style.display = 'initial';
        document.getElementById('collapsedMenu').style.width = '100%';
        document.getElementById('collapsedCloseButton').style.right = '15px';
        document.getElementById('collapsedCloseButton').style.left = 'initial';
        document.getElementById('hamburgerButton').style.display = 'flex';
        document.getElementById('hamburgerButton').style.justifySelf = 'flex-end';

        if(document.getElementById('main_nav_sort') != null) {
            document.getElementById('main_nav_sort').style.display = 'none';
        }
 
        if(document.getElementById('summary') != null) {
            document.getElementById('summary').style.display = 'none';
            document.getElementById('cart').parentElement.style.width = '100%';
            document.getElementById('cart').style.justifySelf = 'center';
            document.getElementById('cart').style.width = '95%';
            document.getElementsByClassName('cart-table')[0].style.width = '100%';
            document.getElementById('summary_collapsed').style.display = 'block';
            
        }

    }else if (window.innerWidth < 1300) {

        for(let i = 0; i < document.getElementsByClassName('product_wrapper').length; i++) {
            document.getElementsByClassName('product_wrapper')[i].style.flexDirection = 'row';
        };
        document.getElementById('mainLogo').style.display = 'none';
        document.getElementById('search').style.display = 'none';
        document.getElementsByTagName('header')[0].style.justifyContent = 'center';
        document.getElementsByTagName('header')[0].style.display = 'initial'
        document.getElementsByTagName('header')[0].style.display = 'flex'
        document.getElementById('collapsedMainLogo').style.display = 'none';
        document.getElementById('centralLogo').style.display = 'initial';
        document.getElementById('centralLogo').style.display = 'flex';
        document.getElementById('hamburgerButton').style.display = 'initial';
        document.getElementById('hamburgerButton').style.display = 'flex';
        document.getElementById('hamburgerButton').style.justifySelf = 'flex-start';
        document.getElementById('collapsedMenu').style.width = '50%';
        document.getElementById('collapsedCloseButton').style.right = 'none';
        document.getElementById('collapsedCloseButton').style.left = '15px';
        if(document.getElementById('main_nav_sort') != null) {
            document.getElementById('main_nav_sort').style.display = 'block';
            document.getElementById('main_nav_sort').style.display = 'none';
        }

        if(document.getElementById('summary') != null) {
            document.getElementById('summary').style.display = 'initial';
            document.getElementsByClassName('cart-table')[0].style.width = '70%';
            document.getElementById('summary_collapsed').style.display = 'none';

        }

    }else if (window.innerWidth > 1300) {
        document.getElementsByTagName('header')[0].style.display = 'flex'
        document.getElementById('search').style.display = 'initial';
        document.getElementById('search').style.display = 'flex';
        document.getElementById('centralLogo').style.display = 'initial';
        document.getElementById('centralLogo').style.display = 'flex';
        document.getElementsByTagName('header')[0].style.justifyContent = 'space-between';
        document.getElementById('collapsedMainLogo').style.display = 'none';
        document.getElementById('collapsedMainLogoImage').style.display = 'none';
        document.getElementById('mainLogo').style.display = 'initial';
        document.getElementById('mainLogo').style.display = 'flex';
        document.getElementById('hamburgerButton').style.display = 'none';
        document.getElementById('collapsedMenu').style.display = 'none';

        if(document.getElementById('main_nav_sort') != null) {
            document.getElementById('main_nav_sort').style.display = 'flex';
        }
        istCollapsedMenuOpen = false;

        if(document.getElementById('summary') != null) {
            document.getElementById('summary').style.display = 'initial';
            document.getElementsByClassName('cart-table')[0].style.width = '70%';
            document.getElementById('summary_collapsed').style.display = 'none';

        }


    };
}

function collapsedMenu() {
    if (istCollapsedMenuOpen == true) {
        document.getElementById('collapsedMenu').style.display = 'none';
        istCollapsedMenuOpen = false;
    }else if (istCollapsedMenuOpen == false) {
        document.getElementById('collapsedMenu').style.display = 'flex';
        istCollapsedMenuOpen = true;
    };
};
function onloading(){
    document.getElementById('hamburgerButton').addEventListener('click', function() {
        collapsedMenu();
    });

    document.getElementById('collapsedCloseButton').addEventListener('click', function() {
        collapsedMenu();
    });

    document.getElementById('collapsedMenuListUl').addEventListener('click', function() {
        collapsedMenu();
    });

    document.getElementById('hamburgerButton').addEventListener('keydown', function(event) {
        if(event.key === 'Enter') {
            collapsedMenu();
        };
    
    });
}       