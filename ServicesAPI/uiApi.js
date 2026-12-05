
import { getingData } from './api.js';

import { villesMaroc } from '../data/cities.js';


const VILLE_SELECT = document.querySelector('#ville');

// 

// remplir les options avec les villes selectioner dapres table de ville
function ensembleVille() {
    villesMaroc.forEach((opt) => {
        const optionsVille = document.createElement('option');
        optionsVille.textContent = opt.name;
        optionsVille.value = opt.id;
        optionsVille.dataset.latitude = opt.latitude;
        optionsVille.dataset.longitude = opt.longitude;
        VILLE_SELECT.append(optionsVille);
        
    })
}
ensembleVille()

// VILLE_SELECT.value  =   localStorage.getItem('villeSelectionner') ;



// console.log(typeof(VILLE_SELECT.value));


// importer la ville selectionner
const btnMeteo = document.querySelector('#btnMeteo');


btnMeteo.addEventListener('click', () => {


afficherDataMeteo()

} )



const retry = document.getElementById("retry");
const errordiv = document.getElementById("errorDiv");
const loadingDiv = document.querySelector('#loadingDiv');


async function afficherDataMeteo() {
const VILLE_SELECT = document.querySelector('#ville');
let optionVille = Number(VILLE_SELECT.value);
console.log(optionVille);
 

    if (optionVille != 0) {

        const selectedVille = villesMaroc.find((opt) => {
            return optionVille === opt.id
        })

        // console.log(selectedVille)


        const lat = selectedVille.latitude;
        const long = selectedVille.longitude;

        
// localStorage.setItem('villeSelectionner' , selectedVille.id);
// console.log("ana local" ,  typeof(selectedVille.id));


        try {

            loadingDiv.hidden = false;
            errordiv.hidden = true
            const data = await getingData(lat, long);

            //   console.log(data.current);
            // console.log(data)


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
        } catch {
            // console.log("error de " , error.message)

            errordiv.hidden = false

        }
        finally{
            loadingDiv.hidden = true;
            

        }




    }else {
        console.log('vjh')
        // localStorage.removeItem('villeSelectionner')
        temperature.textContent = "-- °C"
        vent.textContent = `--  km/h`
        precipitations.textContent = `--  mm`;
        risquePluie.textContent = `--  %`

    }

}



retry.addEventListener('click', afficherDataMeteo)
