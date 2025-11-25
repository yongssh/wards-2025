// create the map
var map = L.map('map').setView([41.88, -87.63], 11);

// ArcGIS Feature Layer URL
var wardsUrl = "https://maps.cityofevanston.org/arcgis/rest/services/OpenData/ArcGISOpenData2Administrative/MapServer/0/query?where=1=1&outFields=*&f=geojson";

// load the ward polygons
fetch(wardsUrl)
  .then(response => response.json())
  .then(data => {

      L.geoJSON(data, {

          style: {
              color: "#FF0000",  
              weight: 1,
              fillOpacity: 0
          },

          onEachFeature: function(feature, layer) {

              layer.bindPopup(
                  "<b>Ward " + feature.properties.WARD + "</b><br>" +
                  "Alderman: " + feature.properties.Alderman + "<br>" +
                  "Email: " + feature.properties.Email + "<br>" +
                  "Phone: " + feature.properties.Phone
              );

          }

      }).addTo(map);
  });
