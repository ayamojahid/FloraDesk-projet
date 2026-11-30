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
