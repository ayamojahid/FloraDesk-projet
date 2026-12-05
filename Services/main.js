import {afficherAllPlants , AjouterPlante ,AffichageBordTable   ,selectTriOptions , appliquerFilterSurTout
} from './ui.js'

import { plants } from '../data/plants.js';

selectTriOptions()
const divAffichage = document.querySelector('#divAffichage');

// affichages des plants
afficherAllPlants(plants);
AffichageBordTable(plants)



// supprimer un element
divAffichage.addEventListener('click' , (e)=>{
const btnSupprimer = e.target.closest('.btnSupprimer');
if(btnSupprimer) {
    // console.log(btnSupprimer.dataset.id)
    const idBtnSupprimer = btnSupprimer.dataset.id;
    console.log(idBtnSupprimer)
  const indexASupprimer =  plants.findIndex((opt)=>{
        return  idBtnSupprimer === opt.id;
    })
    Swal.fire({
    title: "Vous êtes sûr ?",
    text: "Voulez-vous supprimer cette tâche ?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Oui, supprimer"
}).then((result)=>{
     if (result.isConfirmed) {
         if (indexASupprimer !== -1) {
            plants.splice(indexASupprimer, 1);
            console.log(plants);
            afficherAllPlants(plants);
            AffichageBordTable(plants)
            
              Swal.fire({
                        title: "Supprimée !",
                        text: "Votre plante a été supprimée.",
                        icon: "success"
                    });
        }
     }

})
   
}
})

// Ouvrir et close modal 
const modal = document.querySelector('#dialogAjout');

const btnAjoutModal = document.querySelector('#btnAjout');

btnAjoutModal.addEventListener('click' ,()=> modal.showModal());

const btncloseModal = document.querySelector('#btn-closeModal')

btncloseModal.addEventListener('click' , ()=> modal.close())



// Ajouter
const formModalAjout = document.querySelector("#formModalAjoute");


// Ajouter
formModalAjout.addEventListener('submit' , (e)=>{
e.preventDefault();
if(AjouterPlante(plants)) {
afficherAllPlants(plants)
AffichageBordTable(plants)
modal.close();
Swal.fire({
  title: "Plante creer avec success!",
  text: "You clicked the button!",
  icon: "success"
});
}
})


// Modifier 
divAffichage.addEventListener('click' , (e)=>{
const btnModifier = e.target.closest(".btnModifier");

if(btnModifier) {
    console.log(btnModifier.dataset.id);
    const idModifier = btnModifier.dataset.id;
    modal.showModal();
    document.querySelector('#btnAjoutPlante').hidden = true;
    document.querySelector('#btn-modifierInModal').hidden = false;
    
    const indexModifier = plants.findIndex((opt)=>{
        return idModifier === opt.id
    })

    console.log(plants[indexModifier]);

     document.querySelector('[name="nom"]').value = plants[indexModifier].name;
     document.querySelector('[name="category"]').value = plants[indexModifier].category
     document.querySelector('[name="exposition"]').value = plants[indexModifier].exposition
     document.querySelector('[name="quantity"]').value = plants[indexModifier].quantity
     document.querySelector('[name="price"]').value = plants[indexModifier].price
     document.querySelector('[name="image"]').value = plants[indexModifier].image

     document.querySelector('[name="nom"]').disabled=true
     document.querySelector('[name="image"]').disabled=true
     document.querySelector('[name="exposition"]').disabled=true
     


const modifierPlantsBtn = document.querySelector('#btn-modifierInModal');
console.log(modifierPlantsBtn)
modifierPlantsBtn.addEventListener('click', ()=>{

// plants[indexModifier].name = document.querySelector('[name="nom"]').value ;

document.querySelector('[name="nom"]').readOnly = true;
plants[indexModifier].category = document.querySelector('[name="category"]').value;
plants[indexModifier].quantity =Number(document.querySelector('[name="quantity"]').value)
plants[indexModifier].price = Number(document.querySelector('[name="price"]').value)

// console.log(typeof(document.querySelector('[name="price"]').value))
// console.log(typeof(Number(document.querySelector('[name="quantity"]').value)))

plants[indexModifier].exposition =  document.querySelector('[name="exposition"]').value;

plants[indexModifier].image = document.querySelector('[name="image"]').value

// console.log("ana plants new" , plants)
AffichageBordTable(plants);
afficherAllPlants(plants);

modal.close();
Swal.fire({
  title: "Votre modification est bien fait !",
  text: "You clicked the button!",
  icon: "success"
});
console.log(plants);
})
} })






// btn reset
const btnReset = document.querySelector('#btn-reset');
const recherchePlante = document.querySelector("#recherchePlante");
const categoris = document.querySelector('#categoris');
const triSelect = document.querySelector('#tri');

btnReset.addEventListener('click' , ()=>{
    afficherAllPlants(plants);
    AffichageBordTable(plants)
    recherchePlante.value="";
    categoris.value='all';
    triSelect.value='all';
})


// rechercher
recherchePlante.addEventListener('input' , ()=>{

appliquerFilterSurTout(plants)
 
})



// filter avec option categories
categoris.addEventListener('change' , ()=>{
    // filterElementAvecCategories(plants);
appliquerFilterSurTout(plants)

})


const triOptions = document.querySelector('#tri');

triOptions.addEventListener('change' , ()=>{
    
//  const triValue = e.currentTarget.value

appliquerFilterSurTout(plants)
// filterAvecTri(plants ,triValue);

// afficherAllPlants(plants)
})

