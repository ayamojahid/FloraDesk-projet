import {afficherAllPlants , AjouterPlante ,AffichageBordTable   ,AfficheSelectTriOptions , appliquerFilterSurTout
} from './ui.js'

import { plants } from '../data/plants.js';

AfficheSelectTriOptions()
const divAffichage = document.querySelector('#divAffichage');

// affichages des plants
afficherAllPlants(plants);
AffichageBordTable(plants)



// supprimer un element
divAffichage.addEventListener('click' , async (e)=>{
const btnSupprimer = e.target.closest('.btnSupprimer');
if(btnSupprimer) {
    // console.log(btnSupprimer.dataset.id)
    const idBtnSupprimer = btnSupprimer.dataset.id;
    console.log(idBtnSupprimer)
  const indexASupprimer =  plants.findIndex((opt)=>{
        return  idBtnSupprimer === opt.id;
    })
  

const result = await Swal.fire({
    title: "Vous êtes sûr ?",
    text: "Voulez-vous supprimer cette tâche ?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Oui, supprimer"
})



console.log(result)
if(result.isConfirmed) {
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



   
}
})

// Ouvrir et close modal 
const modal = document.querySelector('#dialogAjout');

const btnAjoutModal = document.querySelector('#btnAjout');



const btncloseModal = document.querySelector('#btn-closeModal')

btncloseModal.addEventListener('click' , ()=> modal.close())



// Ajouter
const formModalAjout = document.querySelector("#formModalAjoute");
btnAjoutModal.addEventListener('click', () => {

    formModalAjout.reset();

    nomInput.readOnly = false;
    expositionInput.readOnly = false;
    imageInput.readOnly = false;

    btnAjoutPlante.hidden = false;
    modifierPlantsBtn.hidden = true;

    modal.showModal();

});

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

const nomInput = document.querySelector('[name="nom"]');
const categoryInput = document.querySelector('[name="category"]');
const expositionInput = document.querySelector('[name="exposition"]');
const quantityInput = document.querySelector('[name="quantity"]');
const priceInput = document.querySelector('[name="price"]');
const imageInput = document.querySelector('[name="image"]');

const btnAjoutPlante = document.querySelector('#btnAjoutPlante');
const modifierPlantsBtn = document.querySelector('#btn-modifierInModal');

divAffichage.addEventListener('click', (e) => {
    const btnModifier = e.target.closest(".btnModifier");

    if (btnModifier) {
        console.log(btnModifier.dataset.id);

        const idModifier = btnModifier.dataset.id;

        modal.showModal();

        btnAjoutPlante.hidden = true;
        modifierPlantsBtn.hidden = false;

        const indexModifier = plants.findIndex((opt) => {
            return idModifier === opt.id;
        });

        console.log(plants[indexModifier]);

        nomInput.value = plants[indexModifier].name;
        categoryInput.value = plants[indexModifier].category;
        expositionInput.value = plants[indexModifier].exposition;
        quantityInput.value = plants[indexModifier].quantity;
        priceInput.value = plants[indexModifier].price;
        imageInput.value = plants[indexModifier].image;

        // document.querySelector('[name="nom"]').disabled = true;
        // document.querySelector('[name="image"]').disabled = true;
        // document.querySelector('[name="exposition"]').disabled = true;

        nomInput.readOnly = true;
        expositionInput.readOnly = true;
        imageInput.readOnly = true;

        console.log(modifierPlantsBtn);

        modifierPlantsBtn.addEventListener('click', () => {

            // plants[indexModifier].name = nomInput.value;

            plants[indexModifier].category = categoryInput.value;
            plants[indexModifier].quantity = Number(quantityInput.value);
            plants[indexModifier].price = Number(priceInput.value);

            // console.log(typeof(priceInput.value))
            // console.log(typeof(Number(quantityInput.value)))

            plants[indexModifier].exposition = expositionInput.value;

            plants[indexModifier].image = imageInput.value;

            // console.log("ana plants new", plants)

            AffichageBordTable(plants);
            afficherAllPlants(plants);

            modal.close();

            Swal.fire({
                title: "Votre modification est bien fait !",
                text: "You clicked the button!",
                icon: "success"
            });

            console.log(plants);
        });
    }
});






// btn reset
const btnReset = document.querySelector('#btn-reset');
const recherchePlante = document.querySelector("#recherchePlante");
const categoris = document.querySelector('#categoris');
const triSelect = document.querySelector('#triSelect');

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




triSelect.addEventListener('change' , ()=>{
    
//  const triValue = e.currentTarget.value

appliquerFilterSurTout(plants)
// filterAvecTri(plants ,triValue);

// afficherAllPlants(plants)
})

