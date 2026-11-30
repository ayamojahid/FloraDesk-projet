
import { plants } from '../data/plants.js';

const tablePlants = [...plants];
console.log(tablePlants)


const sectionAffichage = document.querySelector('#sectionAffichage');

export function afficherAllPlants() {

tablePlants.forEach(element=>{
const divElementPlants = document.createElement('div');


const image = document.createElement('img');

image.src=element.image;

const name = document.createElement('h4');
name.textContent=element.name;

const scientificName = document.createElement('small');
scientificName.textContent= element.scientificName;

const category = document.createElement("span");
category.textContent= element.category;

const prix = document.createElement('strong');
prix.textContent = `${element.price} DH`


if(element.quantity<=5) {
const critique = document.createElement('span');
critique.textContent = ('Stock critique')

const quantitySmall = document.createElement('p');
quantitySmall.textContent = `Stock : ${element.quantity}`;

divElementPlants.append(critique , quantitySmall)
}
else{
const quantityBig = document.createElement('p');
quantityBig.textContent = `Stock : ${element.quantity}` ;  
divElementPlants.append(quantityBig)

}
divElementPlants.prepend(image ,name ,scientificName , category, prix);
divElementPlants.append( category )
sectionAffichage.append(divElementPlants)

})


    
}

afficherAllPlants()