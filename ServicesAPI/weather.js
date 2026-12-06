
import { getingData } from './api.js';
import { villesMaroc } from '../data/cities.js';



// selectionner les elements html

const VILLE_SELECT = document.querySelector('#ville');

const btnMeteo = document.querySelector('#btnMeteo');
const retry = document.querySelector('#retry');

const errordiv = document.querySelector('#errorDiv');
const loadingDiv = document.querySelector('#loadingDiv');
const conseilMeteo = document.querySelector('#conseilMeteo');

const temperature = document.querySelector('#temperature');
const vent = document.querySelector('#vent');
const precipitations = document.querySelector('#precipitations');
const risquePluie = document.querySelector('#risquePluie');

const nomVille = document.querySelector('#nomVille');



// remplir  select avec ville
function ensembleVille() {

    villesMaroc.forEach((opt) => {

        const optionsVille = document.createElement('option');

        optionsVille.textContent = opt.name;
        optionsVille.value = opt.id;

        optionsVille.dataset.latitude = opt.latitude;
        optionsVille.dataset.longitude = opt.longitude;

        VILLE_SELECT.append(optionsVille);

    });

}

ensembleVille();

VILLE_SELECT.addEventListener('change' , (e)=>{
   const selectedValue = e.currentTarget.value
   console.log(selectedValue)
   
    if(selectedValue == 0) {
   return nomVille.textContent = ` Oriental, Maroc`
   }


   const nomDeVille = villesMaroc.find((ville)=>{
    return selectedValue == ville.id
   })
  
   nomVille.textContent = `${nomDeVille.name} Oriental, Maroc`

  
})


// afficher meteo


async function afficherDataMeteo() {

    conseilMeteo.textContent = '';

    const optionVille = Number(VILLE_SELECT.value);

    console.log(optionVille);

    // verifier la ville select

    if (optionVille !== 0) {

        const selectedVille = villesMaroc.find((opt) => {
            return optionVille === opt.id;
        });

        const lat = selectedVille.latitude;
        const long = selectedVille.longitude;

        try {

            // afficher chargement et hide le erreur

            loadingDiv.hidden = false;
            errordiv.hidden = true;

            // data de api

            const data = await getingData(lat, long);

          
            //  temperature
         

            const temperatureApi = data.current.temperature_2m;

            temperature.textContent = `${temperatureApi} °C`;


          
            // vent
        

            const ventApi = data.current.wind_speed_10m;

            vent.textContent = `${ventApi} km/h`;


        //  precipitation

            const precipitationsApi = data.current.precipitation;

            precipitations.textContent = `${precipitationsApi} mm`;


            // humidite

            const humidityApi = data.current.relative_humidity_2m;

            risquePluie.textContent = `${humidityApi} %`;


        //    conseil

            const messageWeather = afficheMessageWeather(
                temperatureApi,
                precipitationsApi,
                ventApi
            );

            conseilMeteo.textContent = messageWeather;

        } catch {


            errordiv.hidden = false;

        } finally {

            

            loadingDiv.hidden = true;

        }

    } else {

    //    si aucun ville select

        console.log('vjh');

        temperature.textContent = '-- °C';
        vent.textContent = '-- km/h';
        precipitations.textContent = '-- mm';
        risquePluie.textContent = '-- %';

    }

}


// messege de meteo

function afficheMessageWeather(temperature, precipitation, vent) {

    if (temperature >= 35) {
        return "Forte chaleur : surveiller l'hydratation des plantes.";
    }

    if (temperature <= 5) {
        return "Froid : protéger les plantes sensibles.";
    }

    if (precipitation > 0) {
        return "Pluie détectée : vérifier l'humidité du sol avant d'arroser.";
    }

    if (vent >= 30) {
        return "Vent fort : protéger les plantes fragiles.";
    }

    return "Conditions normales : maintenir l'entretien habituel.";

}


// les events

btnMeteo.addEventListener('click', afficherDataMeteo);

retry.addEventListener('click', afficherDataMeteo);
