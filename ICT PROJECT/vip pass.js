document.getElementById('btn').addEventListener('click',function(e){
    let name1 = document.getElementById("name").value.trim();
    let password = document.getElementById("password").value;

    let message = "";

    if(name1 === ""){
        message = "enter name" ;
    }
    else if(password === ""){
        message = "enter password";
    }
    else if(password.length != 8){
        message = "password should be 8 characters";
    }
    else if (!(/[a-zA-Z]/.test(password) && /[0-9]/.test(password))) {
       message = "password must contain at least 1 letter and 1 number" ;
    }
    if(message !== ""){
        alert(message);
    }
    else{
     alert("form submitted successfully");
    }
})