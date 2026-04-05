function getRandomInRange(from, to, fixed) {
    return (Math.random() * (to - from) + from).toFixed(fixed) * 1;
  }
  
var lat1 = getRandomInRange(30, 35, 3);
var lon1 = getRandomInRange(-90, -100, 3);
  
var lat2 = getRandomInRange(30, 35, 3);
var lon2 = getRandomInRange(-90, -100, 3);
  
var lat3 = getRandomInRange(30, 35, 3);
var lon3 = getRandomInRange(-90, -100, 3);





//center US  
var map = L.map('map').setView([37.0902, -95.7129], 4);
// graphics  
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);



// add markers to POIs
var marker1 = L.marker([lat1, lon1]).addTo(map);
var marker2 = L.marker([lat2, lon2]).addTo(map);
var marker3 = L.marker([lat3, lon3]).addTo(map);


//display lat lon to user 
document.getElementById("marker1").innerHTML = "Marker 1: Latitude: " + lat1 + ", Longitude: " + lon1;
document.getElementById("marker2").innerHTML = "Marker 2: Latitude: " + lat2 + ", Longitude: " + lon2;
document.getElementById("marker3").innerHTML = "Marker 3: Latitude: " + lat3 + ", Longitude: " + lon3;
  











fetch("https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=" + lat1 + "&longitude=" + lon1 + "&localityLanguage=en")
    .then(function(response) {
      return response.json();
      //convert json 
    })
    .then(function(data) {
        //display locality to user and bind popup functionality 
      document.getElementById("locality1").innerHTML = "Locality: " + data.locality;
      marker1.bindPopup("Locality: " + data.locality);
    });
  
fetch("https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=" + lat2 + "&longitude=" + lon2 + "&localityLanguage=en")
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      document.getElementById("locality2").innerHTML = "Locality: " + data.locality;
      marker2.bindPopup("Locality: " + data.locality);
    });
  
fetch("https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=" + lat3 + "&longitude=" + lon3 + "&localityLanguage=en")
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      document.getElementById("locality3").innerHTML = "Locality: " + data.locality;
      marker3.bindPopup("Locality: " + data.locality);
    });