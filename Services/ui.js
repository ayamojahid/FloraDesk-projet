
import { plants } from '../data/plants.js';

const tablePlants = plants;
// console.log(tablePlants)


const sectionAffichage = document.querySelector('#sectionAffichage');

export function afficherAllPlants() {

    tablePlants.forEach(element => {

        const divElementPlants = document.createElement('div');
        divElementPlants.classList = 'rounded-xl bg-white border border-gray-200 shadow-sm p-2';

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

        
        sectionAffichage.append(divElementPlants);
    });
}
