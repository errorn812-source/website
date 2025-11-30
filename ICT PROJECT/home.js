function openModal(type) {
    document.getElementById("overlay").style.display = "flex";

    if (type === "login") {
        document.getElementById("formTitle").innerText = "Login";
        document.getElementById("extraSignup").style.display = "none";
        document.getElementById("submitBtn").setAttribute("onclick", "goToLogin()");
    } else {
        document.getElementById("formTitle").innerText = "Sign Up";
        document.getElementById("extraSignup").style.display = "block";
        document.getElementById("submitBtn").setAttribute("onclick", "goToSignup()");
    }
}

function closeModal() {
    document.getElementById("overlay").style.display = "none";
}

function goToLogin() {
    window.location.href = "home.html";
}

function goToSignup() {
    window.location.href = "home.html";
}


const menu = document.getElementById('menu1');
const nav = document.getElementsByClassName('nav');

menu.addEventListener('click',function(e){
    if(window.getComputedStyle(nav).display === 'flex'){
        nav.style.display = 'none';
    }
    else{
        nav.style.display = 'flex';
    }
})
