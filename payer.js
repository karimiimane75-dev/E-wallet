
const Description=document.getElementById("Description");
const inputmontant=document.getElementById("montant");
const btnTpayer=document.getElementById("btn");
const message=document.getElementById("message");
const welcome=document.getElementById("welcome_message");
const balance=document.getElementById("balance");


btnTpayer.addEventListener("click",handlpayer);
const currentUser=JSON.parse(sessionStorage.getItem("currentUser"));
welcome.textContent="Bienvenue "+currentUser.name;
balance.textContent=currentUser.balance+"MAD";

function checkUser(){
    return new Promise((resolve,reject)=>{
        if(currentUser){
            resolve(currentUser)
        }
        else{
            reject("utilisateur non trouvable");
        }
    })
}

function checkSolde(user,montant){
     return new Promise((resolve,reject)=>{
        if(montant>0 && montant<=user.balance){
            resolve(user);
        }
        else{
            reject("Montant invalide ou solde insuffisant");
        }
    })
}

function addTransaction(user,montant,description){
    return new Promise((resolve) => {
        user.transactions.push({
            type: "-",
            montant: montant,
            date: new Date().toLocaleDateString(),
            description: description
        });
        resolve(user);
    });
}

function updateSolde(user,montant){
    return new Promise((resolve)=>{
        user.balance-=montant;
        resolve("Paiement effectué avec succes");
    })
}

function showMessage(text) {
    message.textContent = text;
}


function handlpayer(){

    let montant = parseFloat(inputmontant.value);
    let description = Description.value;

    checkUser()
        .then(user => checkSolde(user, montant))
        .then(user => addTransaction(user, montant, description))
        .then(user => updateSolde(user, montant))
        .then(message => {
            showMessage(message);
            sessionStorage.setItem("currentUser", JSON.stringify(currentUser));
            balance.textContent = currentUser.balance + " MAD";
            inputmontant.value = "";
            Description.value = "";
        })
        .catch(error => showMessage(error));
}











