import axios from "axios";


export async function getData(infoVille) {
const response = await axios.get('https://api.open-meteo.com/v1/forecast/' , infoVille )
return response.data
}
