
import { getingData } from './api.js';

import {villesMaroc} from '../data/cities.js';


const VILLE_SELECT = document.querySelector('#ville');



// remplir les options avec les villes selectioner dapres table de ville
function ensembleVille (){
    villesMaroc.forEach((opt)=>{
        const optionsVille = document.createElement('option') ;
        optionsVille.textContent=opt.name;
        optionsVille.value=opt.id;
        optionsVille.dataset.latitude = opt.latitude;
        optionsVille.dataset.longitude = opt.longitude;
        VILLE_SELECT.append(optionsVille);
    })
}
ensembleVille()



// importer la ville selectionner
VILLE_SELECT.addEventListener('change' , async (e)=>{

    

const optionVille = Number(e.target.value);


if(optionVille != 0) {

 const selectedVille = villesMaroc.find((opt)=>{
    return optionVille === opt.id
})

// console.log(selectedVille)


const lat = selectedVille.latitude;
const long = selectedVille.longitude;

const data = await getingData(lat , long)
console.log(data.current);

console.log(data)




// afficher temperature
const temperatureApi = data.current.temperature_2m;
const temperature = document.querySelector('#temperature');
temperature.textContent = `${temperatureApi} °C`



// afficher vent 
const ventApi = data.current.wind_speed_10m;
const vent = document.querySelector('#vent');
vent.textContent = `${ventApi} km/h`

// precipitation
const precipitationsApi = data.current.precipitation;
const precipitations = document.querySelector('#precipitations');
precipitations.textContent = `${precipitationsApi} mm`;

// himidity
const humidityApi = data.current.relative_humidity_2m
const risquePluie = document.querySelector('#risquePluie');
risquePluie.textContent = `${humidityApi} %`



}


else{
temperature.textContent = `-- °C`
vent.textContent = `--  km/h`
precipitations.textContent = `--  mm`;
risquePluie.textContent = `--  %`

}


})

 


 

// function afficher 
function afficherDataMeteo() {

}