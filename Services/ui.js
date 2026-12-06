const divAffichage = document.querySelector('#divAffichage');


// fonction Affichage
export function afficherAllPlants(table) {
divAffichage.innerHTML = '';


    table.forEach(element => {


        const divElementPlants = document.createElement('div');
        divElementPlants.classList = 'w-75 ml-4 rounded-xl bg-white border border-gray-200 shadow-sm p-2';

        const image = document.createElement('img');
        image.classList = 'w-full h-48 object-cover rounded-lg mb-3';
        image.src = element.image;

        const name = document.createElement('h4');
        name.classList = 'text-xl font-bold text-gray-800';
        name.textContent = element.name;

        const scientificName = document.createElement('small');
        scientificName.classList = 'block text-sm italic text-gray-500 mb-2';
        scientificName.textContent = element.scientificName;

        const category = document.createElement('span');
        category.classList = 'text-sm bg-green-100 text-green-700 px-2 py-1 rounded-full';
        category.textContent = element.category;

        const prix = document.createElement('strong');
        prix.classList = 'block text-lg text-green-700 mt-3';
        prix.textContent = `${element.price} DH`;

        const quantity = document.createElement('p');
        quantity.classList = 'text-sm mt-2 text-gray-600';
        quantity.textContent = `Stock : ${element.quantity}`;

        divElementPlants.append(image, name, scientificName, category, prix);

        if (element.quantity <= 5) {
            const critique = document.createElement('span');
            critique.classList = 'block text-sm text-red-600 font-semibold mt-2';
            critique.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Stock critique';
            divElementPlants.append(critique, quantity);
        }
         else {
            divElementPlants.append(quantity);
        }

        // creation des boutons modifier et supprimer 

        const divBtn = document.createElement('div');
        divBtn.className='flex justify-between'


        const  btnModifier = document.createElement('button');
        btnModifier.innerHTML = '<i class="fa-solid fa-pen-to-square"></i> Modifier';
        btnModifier.className = "btnModifier  bg-slate-600 text-white px-3 py-1 rounded-lg mt-4 cursor-pointer";
        btnModifier.dataset.id=element.id;
        

        const  btnSupprimer = document.createElement('button');
        btnSupprimer.innerHTML = '<i class="fa-solid fa-trash-can"></i>Supprimer';
        btnSupprimer.className = "btnSupprimer  bg-red-700 text-white px-3 py-1 rounded-lg mt-4 cursor-pointer"
        btnSupprimer.dataset.id=element.id;
        
        divBtn.append(btnModifier , btnSupprimer);
        divElementPlants.appendChild(divBtn)
        divAffichage.append(divElementPlants);

        

    });
}

const nomInput = document.querySelector('[name="nom"]');
const categoryInput = document.querySelector('[name="category"]');
const expositionInput = document.querySelector('[name="exposition"]');
const quantityInput = document.querySelector('[name="quantity"]');
const priceInput = document.querySelector('[name="price"]');
const imageInput = document.querySelector('[name="image"]');


// regex des inputs
export function regexModal() {

    const RejexText = /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/;
    const RejexNumber = /^\d+$/;
    const RejexPrice = /^\d+(\.\d{1,2})?$/;
    const RejexImage = /^https?:\/\/.+/;

    const ValidNom = RejexText.test(nomInput.value.trim());
    const ValidCategory = categoryInput.value !=="";
    const ValidExposition = RejexText.test(expositionInput.value.trim());
    const ValidQuantity = RejexNumber.test(quantityInput.value.trim());
    const ValidPrice = RejexPrice.test(priceInput.value.trim());
    const ValidImage = RejexImage.test(imageInput.value.trim());

    
    if(ValidNom) {
          nomInput.style.borderColor='green';}
    else{ nomInput.style.borderColor='red'  }

   categoryInput.style.borderColor= ValidCategory ? 'green' : 'red';

   expositionInput.style.borderColor = ValidExposition ? 'green' : 'red';

   quantityInput.style.borderColor = ValidQuantity ? 'green' : 'red';

   priceInput.style.borderColor = ValidPrice ? 'green' : 'red';
   imageInput.style.borderColor = ValidImage ? 'green' : 'red';

//    console.log({ ValidNom, ValidCategory,  ValidExposition,    ValidQuantity,  ValidPrice, ValidImage });

    return ValidNom && ValidCategory && ValidExposition && ValidQuantity && ValidPrice && ValidImage ;
}


// fonction Ajouter modal
export function AjouterPlante(table) {
console.log(table)

if(!regexModal()) {
    return false 
}

else {
     
const newPlantes = {
     "id" : String(Date.now()),
    "name" : nomInput.value,
    "category" : categoryInput.value,
    "exposition" : expositionInput.value,
     'quantity' : quantityInput.value,
     'price' : priceInput.value,
    "image" : imageInput.value,
}



table.push(newPlantes);

// console.log(newPlantes);
// console.log(table)

return true 
    } }





// affichage des element de tableaux de bord
export function AffichageBordTable(table) {

const reference = document.querySelector('#reference');
const quantiteGloble = document.querySelector('#quantiteGlobale');
const Prixtotal = document.querySelector('#Prixtotal');

reference.textContent="";
quantiteGloble.textContent="";
Prixtotal.textContent="";


let totalElement = 0 ;
let QU = 0
let calculePrix = 0;

// const element = table.forEach((element)=>{
//     if(element.quantity > 0 ) {
//         totalElement++
//     }
// })




table.forEach((element)=>{

if(element.quantity > 0)  totalElement++;

QU += element.quantity;

calculePrix = element.quantity * element.price + calculePrix;



// console.log(calculePrix)
//  console.log(QU)
// console.log(typeof(element.quantity))
})
 quantiteGloble.textContent =QU;
 Prixtotal.textContent = `${calculePrix} DH` ;
reference.textContent =  totalElement;
}




// Fonction rechercher par input 
const recherchePlanteInput  = document.querySelector("#recherchePlante");

export function RecherchePlante(table){

const element = recherchePlanteInput.value.trim().toLowerCase();

const NewRecherche = table.filter((opt)=>{
    return opt.name.trim().toLowerCase().includes(element)
})



console.log(NewRecherche);

console.log(element);
return NewRecherche
}


// filter les elements avec categoris

const category = document.querySelector('#categoris');

export function filtrerElementAvecCategories(table) {
    
const categoryValue = category.value;

    if(categoryValue!="all") {
      const filterCategorie =  table.filter((opt)=>{
         return opt.category === categoryValue
        })
     
        
        console.log(filterCategorie)

         return filterCategorie
    }
    else{
        return table
        
    }
    
   
}

 const PLANTS_SORT_OPTIONS= {
        NameCroissant : 'name-croisant',
        NameDecroissant : 'name-decroisant',
        PriceCroissant : 'prix-croisant' , 
        PriceDecroissant : 'prix-decroisant' , 
        quantiteCroissant : 'quantite-croisant' , 
        quantiteDecroissant : 'quantite-decroisant' , 
    }

    const SORT_LABELS = {
    NameCroissant: 'Nom (A-Z)',
    NameDecroissant: 'Nom (Z-A)',
    PriceCroissant: 'Prix (croissant)',
    PriceDecroissant: 'Prix (décroissant)',
    quantiteCroissant: 'Quantité (croissante)',
    quantiteDecroissant: 'Quantité (décroissante)',
};


// remplir les element de select opntions de tri
export function AfficheSelectTriOptions(){
    const sortLabel = document.querySelector('#sortLabel')
    const triSelect = document.querySelector('#triSelect')

   for (let key in PLANTS_SORT_OPTIONS) {
    const option = document.createElement('option')
     option.value = PLANTS_SORT_OPTIONS[key];
     option.textContent= SORT_LABELS[key];

     triSelect.append(option)

     
   }

//    sortLabel.innerHTML= `
//      <select id="triSelect" class="border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-green-600">
//                     <option value="all">Trier par</option>
//                     <option value="${PLANTS_SORT_OPTIONS.NameCroissant}">Nom (A-Z)</option>
//                     <option value="${PLANTS_SORT_OPTIONS.NameDecroissant}">Nom (Z-A)</option>
//                     <option value="${PLANTS_SORT_OPTIONS.PriceCroissant}">Prix (croissant)</option>
//                     <option value="${PLANTS_SORT_OPTIONS.PriceDecroissant}">Prix (décroissant)</option>
//                     <option value="${PLANTS_SORT_OPTIONS.quantiteCroissant}">Quantité (croissante)</option>
//                     <option value="${PLANTS_SORT_OPTIONS.quantiteDecroissant}">Quantité (décroissante)</option>
//             </select>
//    ` 
}








    // fonction de filrage
export  function filterAvecTri(plants){

const triSelect = document.querySelector("#triSelect")

    const valueOption = triSelect.value;
    console.log(valueOption)

// console.log(valueOption)

switch (valueOption) {
    
    case PLANTS_SORT_OPTIONS.NameCroissant:
        plants.sort((a , b)=>   a.name.localeCompare(b.name))

        
        break;

        case PLANTS_SORT_OPTIONS.NameDecroissant:
        plants.sort((a , b)=>   b.name.localeCompare(a.name));
        
        
        break;
        case PLANTS_SORT_OPTIONS.PriceCroissant:
        plants.sort((a , b)=>  a.price - b.price)
        
        
        
        break;
        case PLANTS_SORT_OPTIONS.PriceDecroissant:
        plants.sort((a , b)=>  b.price - a.price)
      
         
        break;
        case PLANTS_SORT_OPTIONS.quantiteCroissant:
        plants.sort((a , b)=>  a.quantity - b.quantity)
       
        
        break;
        case PLANTS_SORT_OPTIONS.quantiteDecroissant:
        plants.sort((a , b)=>  b.quantity - a.quantity)
        
        
        break;

    default: 
    console.log("notn")
        break;


}
return plants;
}


const messageError = document.querySelector('#messageError');

export function appliquerFilterSurTout(plants) {

    messageError.hidden = true;
    
    let planteFitre = [...plants];

    console.log("avant recherche :", planteFitre);

    planteFitre = RecherchePlante(planteFitre);

    console.log("apres recherche :", planteFitre);

    planteFitre = filtrerElementAvecCategories(planteFitre);

    console.log("apres catégorie :", planteFitre);

    planteFitre = filterAvecTri(planteFitre);

    console.log("apres tri :", planteFitre);

    afficherAllPlants(planteFitre);
    AffichageBordTable(planteFitre);

        if (planteFitre.length === 0) {
        messageError.hidden = false;
    } 
}
  
