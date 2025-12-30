const welcomeMessage=document.getElementById("welcome_message");
const balance=document.getElementById("balance");
const Transactions=document.getElementById("transactions");
const typeTrans=document.getElementById("typeTrans");

const currentUser=JSON.parse(sessionStorage.getItem("currentUser"));

welcomeMessage.textContent="Bienvenue "+currentUser.name;
balance.textContent=currentUser.balance+" MAD";


typeTrans.addEventListener("change", hadlechange);

function affichertransactions(t){
t.forEach(item => {
    const tr = document.createElement("tr");
       tr.innerHTML =
           `
                     <td >${item.date}</td>
                     <td >${item.description}</td>
                     <td >${item.type}</td>
                     <td >${item.montant}</td>
           `
        Transactions.appendChild(tr);
  });      
}
function hadlechange(){
    Transactions.innerText = "";
    if(typeTrans.value==="Sortie"){
        let listetransactions=currentUser.transactions.filter(u=>u.type==="-");
         affichertransactions(listetransactions);
         return ;
    }

     Transactions.innerText = "";
    if(typeTrans.value==="Entrer"){
         let listetransactions=currentUser.transactions.filter(u=>u.type==="+");
         affichertransactions(listetransactions);
         return ;
    }

     Transactions.innerText = "";
    if(typeTrans.value==="Tous"){
         affichertransactions(currentUser.transactions);
         return ;
    }
}




const btntransferer=document.getElementById("transferer");
const btnpayer=document.getElementById("payer");
const btnrecharger=document.getElementById("recharger");

btntransferer.addEventListener("click",Transferer);
btnrecharger.addEventListener("click",Recharger);
btnpayer.addEventListener("click",Payer);

function Transferer(){

}

function Recharger(){
   
}

function Payer(){
    window.location.href="/src/View/payer.html";
}












// const tous=document.getElementById("tous");
// tous.addEventListener("click",tousTransaction);

// const entrer=document.getElementById("entrer");
// entrer.addEventListener("click",entrerTransaction);

// const Sortie=document.getElementById("Sortie");
// Sortie.addEventListener("click",sorterTransaction);


// function tousTransaction(){
//     Transactions.innerText="";
//     for(let item of currentUser.transactions){
//     const tr=document.createElement("tr");
//     const td1=document.createElement("td");
//     const td2=document.createElement("td");
//     const td3=document.createElement("td");
//     const td4=document.createElement("td");
//     td1.innerText=item.date;
//     tr.appendChild(td1);

//     td2.innerText=item.description;
//     tr.appendChild(td2);

//     td3.innerText=item.type;
//     tr.appendChild(td3);

//     td4.innerText=item.montant;
//     tr.appendChild(td4);

//     Transactions.appendChild(tr); 
//     }
  

// }

// function entrerTransaction(){
//     Transactions.innerText="";
//     for(let item of currentUser.transactions){
//         if(item.type==="+"){
//             const tr=document.createElement("tr");
//     const td1=document.createElement("td");
//     const td2=document.createElement("td");
//     const td3=document.createElement("td");
//     const td4=document.createElement("td");
//     td1.innerText=item.date;
//     tr.appendChild(td1);

//     td2.innerText=item.description;
//     tr.appendChild(td2);

//     td3.innerText=item.type;
//     tr.appendChild(td3);

//     td4.innerText=item.montant;
//     tr.appendChild(td4);

//     Transactions.appendChild(tr); 
           
//         }
//     }
// }

// function sorterTransaction(){
//     Transactions.innerText="";
//     for(let item of currentUser.transactions){
//         if(item.type==="-"){
//             const tr=document.createElement("tr");
//     const td1=document.createElement("td");
//     const td2=document.createElement("td");
//     const td3=document.createElement("td");
//     const td4=document.createElement("td");
//     td1.innerText=item.date;
//     tr.appendChild(td1);

//     td2.innerText=item.description;
//     tr.appendChild(td2);

//     td3.innerText=item.type;
//     tr.appendChild(td3);

//     td4.innerText=item.montant;
//     tr.appendChild(td4);

//     Transactions.appendChild(tr); 
           
//         }
//     }
// }

