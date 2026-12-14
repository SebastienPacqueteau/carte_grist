var wms_layers = [];

var format_fond_mondial_paysPays_0 = new ol.format.GeoJSON();
var features_fond_mondial_paysPays_0 = format_fond_mondial_paysPays_0.readFeatures(json_fond_mondial_paysPays_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_fond_mondial_paysPays_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_fond_mondial_paysPays_0.addFeatures(features_fond_mondial_paysPays_0);
var lyr_fond_mondial_paysPays_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_fond_mondial_paysPays_0, 
                style: style_fond_mondial_paysPays_0,
                popuplayertitle: 'fond_mondial_pays — Pays',
                interactive: true,
                title: '<img src="styles/legend/fond_mondial_paysPays_0.png" /> fond_mondial_pays — Pays'
            });

lyr_fond_mondial_paysPays_0.setVisible(true);
var layersList = [lyr_fond_mondial_paysPays_0];
lyr_fond_mondial_paysPays_0.set('fieldAliases', {'fid': 'fid', 'ADMIN': 'ADMIN', 'NAME_FR': 'NAME_FR', 'ADM0_A3': 'ADM0_A3', });
lyr_fond_mondial_paysPays_0.set('fieldImages', {'fid': '', 'ADMIN': '', 'NAME_FR': '', 'ADM0_A3': '', });
lyr_fond_mondial_paysPays_0.set('fieldLabels', {'fid': 'no label', 'ADMIN': 'no label', 'NAME_FR': 'no label', 'ADM0_A3': 'no label', });
lyr_fond_mondial_paysPays_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
