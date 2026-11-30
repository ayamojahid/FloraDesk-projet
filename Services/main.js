import {afficherAllPlants} from './ui.js'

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
  const idAsupprimer =  plants.findIndex((opt)=>{
        return  idBtnSupprimer === opt.id;
    })
    plants.splice(idAsupprimer , 1);
    console.log(plants)
    afficherAllPlants(plants);
    console.log(idAsupprimer)
}
})
