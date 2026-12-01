import {afficherAllPlants , AjouterPlante} from './ui.js'

import { plants } from '../data/plants.js';


const divAffichage = document.querySelector('#divAffichage');

// affichages des plants
afficherAllPlants(plants);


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
    if (indexASupprimer !== -1) {
            plants.splice(indexASupprimer, 1);
            console.log(plants);
            afficherAllPlants(plants);
        }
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



formModalAjout.addEventListener('submit' , (e)=>{
e.preventDefault();
if(AjouterPlante(plants)) {
afficherAllPlants(plants)
modal.close();
Swal.fire({
  title: "Plante creer avec success!",
  text: "You clicked the button!",
  icon: "success"
});

}


})


// Modifier 