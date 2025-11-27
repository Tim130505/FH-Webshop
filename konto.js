"use strict";
function footerRelocate() {
    document.getElementsByTagName('footer')[0].style.position = 'absolute';
    document.getElementsByTagName('footer')[0].style.bottom = '0';
    document.getElementsByTagName('footer')[0].style.width = '100%';
    document.getElementsByTagName('footer')[0].style.display = 'flex';
    document.getElementsByTagName('footer')[0].style.height = 'fit-content';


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
    footerRelocate();
    variableSize();

    this.window.addEventListener('resize', function() {
        variableSize();
    });

    document.getElementById('hamburgerButton').addEventListener('click', function() {
        collapsedMenu();
    });

    document.getElementById('collapsedCloseButton').addEventListener('click', function() {
        collapsedMenu();
    });

    document.getElementById('collapsedMenuListUl').addEventListener('click', function() {
        collapsedMenu();
    });

    document.getElementById('user_profile_button').addEventListener('keydown', function() {
        if(event.key == 'Enter') {
            openMenu();
        };
    });
}