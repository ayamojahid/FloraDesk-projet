
// import { getData } from './api';

import {villesMaroc} from '../data/cities.js';



// async function afficher() {

//     try{
//       const data = await getData();
//     console.log(data)
//     }
//     catch(error){
//     console.log(error)
//     }

// }

const villeInput = document.querySelector('#ville');
console.log("rkjvbz")



villeInput.addEventListener('input' , (e)=>{
const villeInput =  e.currentTarget.value.trim().toLowerCase();

console.log(villeInput)



filterageElement(villeInput)
})

const cityname = document.querySelector('#cityname');

async function  filterageElement(ville) {


 cityname.innerHTML = '';

const filtrageCity =  villesMaroc.filter((opt)=>{
    return opt.name.toLowerCase().includes(ville)
})


filtrageCity.forEach((opt)=>{
cityname.innerHTML+=`
     <option value="${opt.name}"  data-latitude="${opt.latitude}"
            data-longitude="${opt.longitude}" data-id="${opt.id}"></option>`
})

console.log(filterageElement)

// try{
// const response = await getData(infoVille) ;

// }
// catch{

// }

console.log(filtrageCity)


}

 villeInput.addEventListener('change' , (e)=>{

       const valeur = e.currentTarget.value;

       console.log(valeur)
 } )



 

