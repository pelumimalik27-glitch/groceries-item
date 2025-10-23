
const groceriesItems =  [
    {name:"apple", price:500,},
    {name: "potatoes",price: 2500,},
    {name: "yogurt",price: 2000,},
    {name: "milk",price: 1000,},
    {name: "chicken",price: 3000,},

]
let selected = [];

let searchInput = document.getElementById("items");
let searchNumbers = document.getElementById("price");
let resultList   = document.getElementById("resultList");
let  selectedItem = document.getElementById("selectedItem");
let addbtn  = document.getElementById("addbtn");
let  totalbtn = document.getElementById("totalbtn");


function  renderList(){
    resultList.innerHTML = "";
    groceriesItems.forEach((item, index) =>{
        const li = document.createElement("li");
        li.textContent = `${item.name} -- N${item.price} `;
        li.className = "listItem";
        let delbtn = document.createElement("button")
        delbtn.textContent = "Delete";
        delbtn.className =  "item-removal"
        delbtn.addEventListener("click", ()=>{
            groceriesItems.splice(index, 1);
            renderList();
        });
         li.appendChild(delbtn);
        resultList.appendChild(li);
    } 
);

  addbtn.onclick = ()=>{
   const item = searchInput.value;
   const price = searchNumbers.value;
   if (item && price){
    groceriesItems.push({name:item, price:Number(price)})
   }
    renderList();
    searchInput.value = "";
    searchNumbers.value = "";
  };
  totalbtn.onclick = ()=>{
   const groceriesPrice = groceriesItems.reduce((sum, currentValue )=> sum + currentValue.price , 0);
   selectedItem.textContent = `Total price of the purchase items : N${groceriesPrice}`;    
  }
  
};
  renderList();




