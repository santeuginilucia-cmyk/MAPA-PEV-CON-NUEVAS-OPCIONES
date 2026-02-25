var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_1 = new ol.format.GeoJSON();
var features_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_1 = format_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_1.readFeatures(json_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_1.addFeatures(features_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_1);
var lyr_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_1, 
                style: style_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_1,
                popuplayertitle: 'Puntos para depositar materiales reciclables ♻️ — Envases de plástico, vidrio y latas',
                interactive: true,
                title: '<img src="styles/legend/PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_1.png" /> Puntos para depositar materiales reciclables ♻️ — Envases de plástico, vidrio y latas'
            });
var format_PuntosparadepositarmaterialesreciclablesIslasdereciclables_2 = new ol.format.GeoJSON();
var features_PuntosparadepositarmaterialesreciclablesIslasdereciclables_2 = format_PuntosparadepositarmaterialesreciclablesIslasdereciclables_2.readFeatures(json_PuntosparadepositarmaterialesreciclablesIslasdereciclables_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PuntosparadepositarmaterialesreciclablesIslasdereciclables_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PuntosparadepositarmaterialesreciclablesIslasdereciclables_2.addFeatures(features_PuntosparadepositarmaterialesreciclablesIslasdereciclables_2);
var lyr_PuntosparadepositarmaterialesreciclablesIslasdereciclables_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PuntosparadepositarmaterialesreciclablesIslasdereciclables_2, 
                style: style_PuntosparadepositarmaterialesreciclablesIslasdereciclables_2,
                popuplayertitle: 'Puntos para depositar materiales reciclables ♻️ — Islas de reciclables',
                interactive: true,
                title: '<img src="styles/legend/PuntosparadepositarmaterialesreciclablesIslasdereciclables_2.png" /> Puntos para depositar materiales reciclables ♻️ — Islas de reciclables'
            });
var format_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables_3 = new ol.format.GeoJSON();
var features_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables_3 = format_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables_3.readFeatures(json_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables_3.addFeatures(features_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables_3);
var lyr_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables_3, 
                style: style_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables_3,
                popuplayertitle: 'Puntos para depositar materiales reciclables ♻️ — Puntos de entrega voluntaria de reciclables',
                interactive: true,
                title: '<img src="styles/legend/PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables_3.png" /> Puntos para depositar materiales reciclables ♻️ — Puntos de entrega voluntaria de reciclables'
            });
var format_puntoslineadebase_4 = new ol.format.GeoJSON();
var features_puntoslineadebase_4 = format_puntoslineadebase_4.readFeatures(json_puntoslineadebase_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_puntoslineadebase_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_puntoslineadebase_4.addFeatures(features_puntoslineadebase_4);
var lyr_puntoslineadebase_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_puntoslineadebase_4, 
                style: style_puntoslineadebase_4,
                popuplayertitle: 'puntos linea de base',
                interactive: true,
                title: '<img src="styles/legend/puntoslineadebase_4.png" /> puntos linea de base'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_1.setVisible(true);lyr_PuntosparadepositarmaterialesreciclablesIslasdereciclables_2.setVisible(true);lyr_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables_3.setVisible(true);lyr_puntoslineadebase_4.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_1,lyr_PuntosparadepositarmaterialesreciclablesIslasdereciclables_2,lyr_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables_3,lyr_puntoslineadebase_4];
lyr_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_1.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_PuntosparadepositarmaterialesreciclablesIslasdereciclables_2.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'nombre': 'nombre', 'descripci__n': 'descripci__n', });
lyr_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables_3.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_puntoslineadebase_4.set('fieldAliases', {'id': 'id', 'NOMBRE': 'NOMBRE', });
lyr_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_1.set('fieldImages', {'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_PuntosparadepositarmaterialesreciclablesIslasdereciclables_2.set('fieldImages', {'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'nombre': 'TextEdit', 'descripci__n': 'TextEdit', });
lyr_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables_3.set('fieldImages', {'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_puntoslineadebase_4.set('fieldImages', {'id': '', 'NOMBRE': '', });
lyr_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_1.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_PuntosparadepositarmaterialesreciclablesIslasdereciclables_2.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'nombre': 'no label', 'descripci__n': 'no label', });
lyr_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables_3.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_puntoslineadebase_4.set('fieldLabels', {'id': 'no label', 'NOMBRE': 'no label', });
lyr_puntoslineadebase_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});