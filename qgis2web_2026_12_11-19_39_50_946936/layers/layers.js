var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_DesaLosariKEL_DESA_PL_1 = new ol.format.GeoJSON();
var features_DesaLosariKEL_DESA_PL_1 = format_DesaLosariKEL_DESA_PL_1.readFeatures(json_DesaLosariKEL_DESA_PL_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaLosariKEL_DESA_PL_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaLosariKEL_DESA_PL_1.addFeatures(features_DesaLosariKEL_DESA_PL_1);
var lyr_DesaLosariKEL_DESA_PL_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaLosariKEL_DESA_PL_1, 
                style: style_DesaLosariKEL_DESA_PL_1,
                popuplayertitle: 'Desa Losari-KEL_DESA_PL',
                interactive: true,
                title: '<img src="styles/legend/DesaLosariKEL_DESA_PL_1.png" /> Desa Losari-KEL_DESA_PL'
            });
var format_BuildingMenganti2_2 = new ol.format.GeoJSON();
var features_BuildingMenganti2_2 = format_BuildingMenganti2_2.readFeatures(json_BuildingMenganti2_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BuildingMenganti2_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BuildingMenganti2_2.addFeatures(features_BuildingMenganti2_2);
var lyr_BuildingMenganti2_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BuildingMenganti2_2,
maxResolution:14.00223307613098,
 minResolution:0.7001116538065492,

                style: style_BuildingMenganti2_2,
                popuplayertitle: 'Building Menganti 2',
                interactive: true,
                title: '<img src="styles/legend/BuildingMenganti2_2.png" /> Building Menganti 2'
            });
var format_PointMenganti2_3 = new ol.format.GeoJSON();
var features_PointMenganti2_3 = format_PointMenganti2_3.readFeatures(json_PointMenganti2_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointMenganti2_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointMenganti2_3.addFeatures(features_PointMenganti2_3);
var lyr_PointMenganti2_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointMenganti2_3, 
                style: style_PointMenganti2_3,
                popuplayertitle: 'Point Menganti 2',
                interactive: true,
                title: '<img src="styles/legend/PointMenganti2_3.png" /> Point Menganti 2'
            });
var format_DesaMengantiKEL_DESA_PL_4 = new ol.format.GeoJSON();
var features_DesaMengantiKEL_DESA_PL_4 = format_DesaMengantiKEL_DESA_PL_4.readFeatures(json_DesaMengantiKEL_DESA_PL_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaMengantiKEL_DESA_PL_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaMengantiKEL_DESA_PL_4.addFeatures(features_DesaMengantiKEL_DESA_PL_4);
var lyr_DesaMengantiKEL_DESA_PL_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaMengantiKEL_DESA_PL_4, 
                style: style_DesaMengantiKEL_DESA_PL_4,
                popuplayertitle: 'Desa Menganti-KEL_DESA_PL',
                interactive: true,
                title: '<img src="styles/legend/DesaMengantiKEL_DESA_PL_4.png" /> Desa Menganti-KEL_DESA_PL'
            });
var format_LineMenganti2_5 = new ol.format.GeoJSON();
var features_LineMenganti2_5 = format_LineMenganti2_5.readFeatures(json_LineMenganti2_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LineMenganti2_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LineMenganti2_5.addFeatures(features_LineMenganti2_5);
var lyr_LineMenganti2_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LineMenganti2_5,
maxResolution:2.8004466152261966,
 minResolution:0.28004466152261964,

                style: style_LineMenganti2_5,
                popuplayertitle: 'Line Menganti 2',
                interactive: true,
                title: '<img src="styles/legend/LineMenganti2_5.png" /> Line Menganti 2'
            });
var format_BuildingPesawahan_6 = new ol.format.GeoJSON();
var features_BuildingPesawahan_6 = format_BuildingPesawahan_6.readFeatures(json_BuildingPesawahan_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BuildingPesawahan_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BuildingPesawahan_6.addFeatures(features_BuildingPesawahan_6);
var lyr_BuildingPesawahan_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BuildingPesawahan_6,
maxResolution:14.00223307613098,
 minResolution:0.28004466152261964,

                style: style_BuildingPesawahan_6,
                popuplayertitle: 'Building Pesawahan',
                interactive: true,
                title: '<img src="styles/legend/BuildingPesawahan_6.png" /> Building Pesawahan'
            });
var format_PointPesawahan_7 = new ol.format.GeoJSON();
var features_PointPesawahan_7 = format_PointPesawahan_7.readFeatures(json_PointPesawahan_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointPesawahan_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointPesawahan_7.addFeatures(features_PointPesawahan_7);
var lyr_PointPesawahan_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointPesawahan_7, 
                style: style_PointPesawahan_7,
                popuplayertitle: 'Point Pesawahan',
                interactive: true,
                title: '<img src="styles/legend/PointPesawahan_7.png" /> Point Pesawahan'
            });
var format_DesaPesawahanKEL_DESA_PL_8 = new ol.format.GeoJSON();
var features_DesaPesawahanKEL_DESA_PL_8 = format_DesaPesawahanKEL_DESA_PL_8.readFeatures(json_DesaPesawahanKEL_DESA_PL_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaPesawahanKEL_DESA_PL_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaPesawahanKEL_DESA_PL_8.addFeatures(features_DesaPesawahanKEL_DESA_PL_8);
var lyr_DesaPesawahanKEL_DESA_PL_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaPesawahanKEL_DESA_PL_8, 
                style: style_DesaPesawahanKEL_DESA_PL_8,
                popuplayertitle: 'Desa Pesawahan-KEL_DESA_PL',
                interactive: true,
                title: '<img src="styles/legend/DesaPesawahanKEL_DESA_PL_8.png" /> Desa Pesawahan-KEL_DESA_PL'
            });
var format_LinePesawahan_9 = new ol.format.GeoJSON();
var features_LinePesawahan_9 = format_LinePesawahan_9.readFeatures(json_LinePesawahan_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LinePesawahan_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LinePesawahan_9.addFeatures(features_LinePesawahan_9);
var lyr_LinePesawahan_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LinePesawahan_9,
maxResolution:2.8004466152261966,
 minResolution:0.28004466152261964,

                style: style_LinePesawahan_9,
                popuplayertitle: 'Line Pesawahan',
                interactive: true,
                title: '<img src="styles/legend/LinePesawahan_9.png" /> Line Pesawahan'
            });
var format_Building_10 = new ol.format.GeoJSON();
var features_Building_10 = format_Building_10.readFeatures(json_Building_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Building_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Building_10.addFeatures(features_Building_10);
var lyr_Building_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Building_10,
maxResolution:14.00223307613098,
 minResolution:0.28004466152261964,

                style: style_Building_10,
                popuplayertitle: 'Building',
                interactive: true,
                title: '<img src="styles/legend/Building_10.png" /> Building'
            });
var format_Point_11 = new ol.format.GeoJSON();
var features_Point_11 = format_Point_11.readFeatures(json_Point_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Point_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Point_11.addFeatures(features_Point_11);
var lyr_Point_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Point_11, 
                style: style_Point_11,
                popuplayertitle: 'Point',
                interactive: true,
                title: '<img src="styles/legend/Point_11.png" /> Point'
            });
var format_DesaRawaloKEL_DESA_PL_12 = new ol.format.GeoJSON();
var features_DesaRawaloKEL_DESA_PL_12 = format_DesaRawaloKEL_DESA_PL_12.readFeatures(json_DesaRawaloKEL_DESA_PL_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaRawaloKEL_DESA_PL_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaRawaloKEL_DESA_PL_12.addFeatures(features_DesaRawaloKEL_DESA_PL_12);
var lyr_DesaRawaloKEL_DESA_PL_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaRawaloKEL_DESA_PL_12, 
                style: style_DesaRawaloKEL_DESA_PL_12,
                popuplayertitle: 'Desa Rawalo-KEL_DESA_PL',
                interactive: true,
                title: '<img src="styles/legend/DesaRawaloKEL_DESA_PL_12.png" /> Desa Rawalo-KEL_DESA_PL'
            });
var format_Line_13 = new ol.format.GeoJSON();
var features_Line_13 = format_Line_13.readFeatures(json_Line_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Line_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Line_13.addFeatures(features_Line_13);
var lyr_Line_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Line_13,
maxResolution:2.8004466152261966,
 minResolution:0.28004466152261964,

                style: style_Line_13,
                popuplayertitle: 'Line',
                interactive: true,
                title: '<img src="styles/legend/Line_13.png" /> Line'
            });
var format_DesaSidamulihKEL_DESA_PL_14 = new ol.format.GeoJSON();
var features_DesaSidamulihKEL_DESA_PL_14 = format_DesaSidamulihKEL_DESA_PL_14.readFeatures(json_DesaSidamulihKEL_DESA_PL_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaSidamulihKEL_DESA_PL_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaSidamulihKEL_DESA_PL_14.addFeatures(features_DesaSidamulihKEL_DESA_PL_14);
var lyr_DesaSidamulihKEL_DESA_PL_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaSidamulihKEL_DESA_PL_14, 
                style: style_DesaSidamulihKEL_DESA_PL_14,
                popuplayertitle: 'Desa Sidamulih-KEL_DESA_PL',
                interactive: true,
                title: '<img src="styles/legend/DesaSidamulihKEL_DESA_PL_14.png" /> Desa Sidamulih-KEL_DESA_PL'
            });
var format_DesaTambaknegaraKEL_DESA_PL_15 = new ol.format.GeoJSON();
var features_DesaTambaknegaraKEL_DESA_PL_15 = format_DesaTambaknegaraKEL_DESA_PL_15.readFeatures(json_DesaTambaknegaraKEL_DESA_PL_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaTambaknegaraKEL_DESA_PL_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaTambaknegaraKEL_DESA_PL_15.addFeatures(features_DesaTambaknegaraKEL_DESA_PL_15);
var lyr_DesaTambaknegaraKEL_DESA_PL_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaTambaknegaraKEL_DESA_PL_15, 
                style: style_DesaTambaknegaraKEL_DESA_PL_15,
                popuplayertitle: 'Desa Tambaknegara-KEL_DESA_PL',
                interactive: true,
                title: '<img src="styles/legend/DesaTambaknegaraKEL_DESA_PL_15.png" /> Desa Tambaknegara-KEL_DESA_PL'
            });
var format_BangunanBanjarparakan2026_16 = new ol.format.GeoJSON();
var features_BangunanBanjarparakan2026_16 = format_BangunanBanjarparakan2026_16.readFeatures(json_BangunanBanjarparakan2026_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BangunanBanjarparakan2026_16 = new ol.source.Vector({
    attributions: '<a href="">© Overture Maps Foundation, © OpenStreetMap contributors, Microsoft, Google, Esri; modified by TerraLab</a>',
});
jsonSource_BangunanBanjarparakan2026_16.addFeatures(features_BangunanBanjarparakan2026_16);
var lyr_BangunanBanjarparakan2026_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BangunanBanjarparakan2026_16,
maxResolution:14.00223307613098,
 minResolution:0.28004466152261964,

                style: style_BangunanBanjarparakan2026_16,
                popuplayertitle: 'Bangunan Banjarparakan (2026)',
                interactive: true,
                title: '<img src="styles/legend/BangunanBanjarparakan2026_16.png" /> Bangunan Banjarparakan (2026)'
            });
var format_DesaSanggremanKEL_DESA_PL_17 = new ol.format.GeoJSON();
var features_DesaSanggremanKEL_DESA_PL_17 = format_DesaSanggremanKEL_DESA_PL_17.readFeatures(json_DesaSanggremanKEL_DESA_PL_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaSanggremanKEL_DESA_PL_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaSanggremanKEL_DESA_PL_17.addFeatures(features_DesaSanggremanKEL_DESA_PL_17);
var lyr_DesaSanggremanKEL_DESA_PL_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaSanggremanKEL_DESA_PL_17, 
                style: style_DesaSanggremanKEL_DESA_PL_17,
                popuplayertitle: 'Desa Sanggreman-KEL_DESA_PL',
                interactive: true,
                title: '<img src="styles/legend/DesaSanggremanKEL_DESA_PL_17.png" /> Desa Sanggreman-KEL_DESA_PL'
            });
var format_DesaTiparKEL_DESA_PL_18 = new ol.format.GeoJSON();
var features_DesaTiparKEL_DESA_PL_18 = format_DesaTiparKEL_DESA_PL_18.readFeatures(json_DesaTiparKEL_DESA_PL_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaTiparKEL_DESA_PL_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaTiparKEL_DESA_PL_18.addFeatures(features_DesaTiparKEL_DESA_PL_18);
var lyr_DesaTiparKEL_DESA_PL_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaTiparKEL_DESA_PL_18, 
                style: style_DesaTiparKEL_DESA_PL_18,
                popuplayertitle: 'Desa Tipar-KEL_DESA_PL',
                interactive: true,
                title: '<img src="styles/legend/DesaTiparKEL_DESA_PL_18.png" /> Desa Tipar-KEL_DESA_PL'
            });
var format_PolygonBangunan_19 = new ol.format.GeoJSON();
var features_PolygonBangunan_19 = format_PolygonBangunan_19.readFeatures(json_PolygonBangunan_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PolygonBangunan_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PolygonBangunan_19.addFeatures(features_PolygonBangunan_19);
var lyr_PolygonBangunan_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PolygonBangunan_19,
maxResolution:0.8401339845678589,
 minResolution:0.28004466152261964,

                style: style_PolygonBangunan_19,
                popuplayertitle: 'PolygonBangunan',
                interactive: true,
    title: 'PolygonBangunan<br />\
    <img src="styles/legend/PolygonBangunan_19_0.png" /> Lapangan<br />\
    <img src="styles/legend/PolygonBangunan_19_1.png" /> Makam<br />\
    <img src="styles/legend/PolygonBangunan_19_2.png" /> Rumah Isa<br />\
    <img src="styles/legend/PolygonBangunan_19_3.png" /> Rumah Pak RT<br />\
    <img src="styles/legend/PolygonBangunan_19_4.png" /> Rumah RW<br />' });
var format_Sawah_20 = new ol.format.GeoJSON();
var features_Sawah_20 = format_Sawah_20.readFeatures(json_Sawah_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sawah_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sawah_20.addFeatures(features_Sawah_20);
var lyr_Sawah_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sawah_20,
maxResolution:0.9801563153291686,
 minResolution:0.28004466152261964,

                style: style_Sawah_20,
                popuplayertitle: 'Sawah',
                interactive: true,
    title: 'Sawah<br />\
    <img src="styles/legend/Sawah_20_0.png" /> Sawah<br />\
    <img src="styles/legend/Sawah_20_1.png" /> Sawah Banjarwaru<br />\
    <img src="styles/legend/Sawah_20_2.png" /> Sawah Banjarwaru 2<br />\
    <img src="styles/legend/Sawah_20_3.png" /> Sawah Bayeman<br />\
    <img src="styles/legend/Sawah_20_4.png" /> Sawah Jongkeng 1<br />\
    <img src="styles/legend/Sawah_20_5.png" /> Sawah Jongkeng 2<br />\
    <img src="styles/legend/Sawah_20_6.png" /> Sawah Bayeman 2<br />' });
var format_PolygonRT_21 = new ol.format.GeoJSON();
var features_PolygonRT_21 = format_PolygonRT_21.readFeatures(json_PolygonRT_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PolygonRT_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PolygonRT_21.addFeatures(features_PolygonRT_21);
var lyr_PolygonRT_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PolygonRT_21, 
                style: style_PolygonRT_21,
                popuplayertitle: 'PolygonRT',
                interactive: true,
    title: 'PolygonRT<br />\
    <img src="styles/legend/PolygonRT_21_0.png" /> RT 1 RW 8<br />\
    <img src="styles/legend/PolygonRT_21_1.png" /> RT 2 RW 8<br />\
    <img src="styles/legend/PolygonRT_21_2.png" /> RT 3 RW 9<br />\
    <img src="styles/legend/PolygonRT_21_3.png" /> RT 2 RW 9<br />\
    <img src="styles/legend/PolygonRT_21_4.png" /> RT 1 RW 6<br />\
    <img src="styles/legend/PolygonRT_21_5.png" /> RT 2 RW 6<br />\
    <img src="styles/legend/PolygonRT_21_6.png" /> RT 3 RW 6<br />\
    <img src="styles/legend/PolygonRT_21_7.png" /> RT 1 RW 4<br />\
    <img src="styles/legend/PolygonRT_21_8.png" /> RT 2 RW 4<br />\
    <img src="styles/legend/PolygonRT_21_9.png" /> RT 1 RW 7<br />\
    <img src="styles/legend/PolygonRT_21_10.png" /> RT 2 RW 7<br />\
    <img src="styles/legend/PolygonRT_21_11.png" /> RT 1 RW 2<br />\
    <img src="styles/legend/PolygonRT_21_12.png" /> RT 2 RW 2<br />\
    <img src="styles/legend/PolygonRT_21_13.png" /> RT 3 RW 2<br />\
    <img src="styles/legend/PolygonRT_21_14.png" /> RT 2 RW 3<br />\
    <img src="styles/legend/PolygonRT_21_15.png" /> RT 1 RW 3<br />\
    <img src="styles/legend/PolygonRT_21_16.png" /> RT 4 RW 2<br />\
    <img src="styles/legend/PolygonRT_21_17.png" /> RT 1 RW 5<br />\
    <img src="styles/legend/PolygonRT_21_18.png" /> RT 2 RW 5<br />\
    <img src="styles/legend/PolygonRT_21_19.png" /> RT 3 RW 10<br />\
    <img src="styles/legend/PolygonRT_21_20.png" /> RT 1 RW 10<br />\
    <img src="styles/legend/PolygonRT_21_21.png" /> RT 2 RW 10<br />\
    <img src="styles/legend/PolygonRT_21_22.png" /> RT 2 RW 1<br />\
    <img src="styles/legend/PolygonRT_21_23.png" /> RT 1 RW 1<br />\
    <img src="styles/legend/PolygonRT_21_24.png" /> RT 1 RW 11<br />\
    <img src="styles/legend/PolygonRT_21_25.png" /> RT 2 RW 11<br />\
    <img src="styles/legend/PolygonRT_21_26.png" /> RT 1 RW 9<br />' });
var format_PolygonRW_22 = new ol.format.GeoJSON();
var features_PolygonRW_22 = format_PolygonRW_22.readFeatures(json_PolygonRW_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PolygonRW_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PolygonRW_22.addFeatures(features_PolygonRW_22);
var lyr_PolygonRW_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PolygonRW_22, 
                style: style_PolygonRW_22,
                popuplayertitle: 'PolygonRW',
                interactive: true,
    title: 'PolygonRW<br />\
    <img src="styles/legend/PolygonRW_22_0.png" /> RW 2<br />\
    <img src="styles/legend/PolygonRW_22_1.png" /> RW 5<br />\
    <img src="styles/legend/PolygonRW_22_2.png" /> RW 1<br />\
    <img src="styles/legend/PolygonRW_22_3.png" /> RW 4<br />\
    <img src="styles/legend/PolygonRW_22_4.png" /> RW 6<br />\
    <img src="styles/legend/PolygonRW_22_5.png" /> RW 8<br />\
    <img src="styles/legend/PolygonRW_22_6.png" /> RW 9<br />\
    <img src="styles/legend/PolygonRW_22_7.png" /> RW 3<br />\
    <img src="styles/legend/PolygonRW_22_8.png" /> RW 7<br />\
    <img src="styles/legend/PolygonRW_22_9.png" /> RW 10<br />\
    <img src="styles/legend/PolygonRW_22_10.png" /> RW 11<br />' });
var format_JlnMekarsari_23 = new ol.format.GeoJSON();
var features_JlnMekarsari_23 = format_JlnMekarsari_23.readFeatures(json_JlnMekarsari_23, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnMekarsari_23 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnMekarsari_23.addFeatures(features_JlnMekarsari_23);
var lyr_JlnMekarsari_23 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnMekarsari_23,
maxResolution:2.8004466152261966,
 
                style: style_JlnMekarsari_23,
                popuplayertitle: 'Jln Mekarsari',
                interactive: true,
                title: '<img src="styles/legend/JlnMekarsari_23.png" /> Jln Mekarsari'
            });
var format_JlnBesawi_24 = new ol.format.GeoJSON();
var features_JlnBesawi_24 = format_JlnBesawi_24.readFeatures(json_JlnBesawi_24, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnBesawi_24 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnBesawi_24.addFeatures(features_JlnBesawi_24);
var lyr_JlnBesawi_24 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnBesawi_24,
maxResolution:2.8004466152261966,
 
                style: style_JlnBesawi_24,
                popuplayertitle: 'Jln Besawi',
                interactive: true,
                title: '<img src="styles/legend/JlnBesawi_24.png" /> Jln Besawi'
            });
var format_JlnTak_25 = new ol.format.GeoJSON();
var features_JlnTak_25 = format_JlnTak_25.readFeatures(json_JlnTak_25, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnTak_25 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnTak_25.addFeatures(features_JlnTak_25);
var lyr_JlnTak_25 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnTak_25,
maxResolution:2.8004466152261966,
 
                style: style_JlnTak_25,
                popuplayertitle: 'Jln Tak',
                interactive: true,
                title: '<img src="styles/legend/JlnTak_25.png" /> Jln Tak'
            });
var format_JlnWindu_26 = new ol.format.GeoJSON();
var features_JlnWindu_26 = format_JlnWindu_26.readFeatures(json_JlnWindu_26, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnWindu_26 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnWindu_26.addFeatures(features_JlnWindu_26);
var lyr_JlnWindu_26 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnWindu_26,
maxResolution:2.8004466152261966,
 
                style: style_JlnWindu_26,
                popuplayertitle: 'Jln Windu',
                interactive: true,
                title: '<img src="styles/legend/JlnWindu_26.png" /> Jln Windu'
            });
var format_JlnGardu_27 = new ol.format.GeoJSON();
var features_JlnGardu_27 = format_JlnGardu_27.readFeatures(json_JlnGardu_27, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnGardu_27 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnGardu_27.addFeatures(features_JlnGardu_27);
var lyr_JlnGardu_27 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnGardu_27,
maxResolution:2.8004466152261966,
 
                style: style_JlnGardu_27,
                popuplayertitle: 'Jln Gardu',
                interactive: true,
                title: '<img src="styles/legend/JlnGardu_27.png" /> Jln Gardu'
            });
var format_JlnYouHome_28 = new ol.format.GeoJSON();
var features_JlnYouHome_28 = format_JlnYouHome_28.readFeatures(json_JlnYouHome_28, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnYouHome_28 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnYouHome_28.addFeatures(features_JlnYouHome_28);
var lyr_JlnYouHome_28 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnYouHome_28,
maxResolution:2.8004466152261966,
 
                style: style_JlnYouHome_28,
                popuplayertitle: 'Jln You Home',
                interactive: true,
                title: '<img src="styles/legend/JlnYouHome_28.png" /> Jln You Home'
            });
var format_JlnMi_29 = new ol.format.GeoJSON();
var features_JlnMi_29 = format_JlnMi_29.readFeatures(json_JlnMi_29, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnMi_29 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnMi_29.addFeatures(features_JlnMi_29);
var lyr_JlnMi_29 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnMi_29,
maxResolution:2.8004466152261966,
 
                style: style_JlnMi_29,
                popuplayertitle: 'Jln Mi',
                interactive: true,
                title: '<img src="styles/legend/JlnMi_29.png" /> Jln Mi'
            });
var format_KaliTajum_30 = new ol.format.GeoJSON();
var features_KaliTajum_30 = format_KaliTajum_30.readFeatures(json_KaliTajum_30, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KaliTajum_30 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KaliTajum_30.addFeatures(features_KaliTajum_30);
var lyr_KaliTajum_30 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KaliTajum_30,
maxResolution:2.8004466152261966,
 
                style: style_KaliTajum_30,
                popuplayertitle: 'Kali Tajum',
                interactive: true,
                title: '<img src="styles/legend/KaliTajum_30.png" /> Kali Tajum'
            });
var format_KaliSungkalan_31 = new ol.format.GeoJSON();
var features_KaliSungkalan_31 = format_KaliSungkalan_31.readFeatures(json_KaliSungkalan_31, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KaliSungkalan_31 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KaliSungkalan_31.addFeatures(features_KaliSungkalan_31);
var lyr_KaliSungkalan_31 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KaliSungkalan_31,
maxResolution:2.8004466152261966,
 
                style: style_KaliSungkalan_31,
                popuplayertitle: 'Kali Sungkalan',
                interactive: true,
                title: '<img src="styles/legend/KaliSungkalan_31.png" /> Kali Sungkalan'
            });
var format_SungaiUngaran_32 = new ol.format.GeoJSON();
var features_SungaiUngaran_32 = format_SungaiUngaran_32.readFeatures(json_SungaiUngaran_32, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SungaiUngaran_32 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SungaiUngaran_32.addFeatures(features_SungaiUngaran_32);
var lyr_SungaiUngaran_32 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SungaiUngaran_32,
maxResolution:2.8004466152261966,
 
                style: style_SungaiUngaran_32,
                popuplayertitle: 'Sungai Ungaran',
                interactive: true,
                title: '<img src="styles/legend/SungaiUngaran_32.png" /> Sungai Ungaran'
            });
var format_JlnDipoPasir2_33 = new ol.format.GeoJSON();
var features_JlnDipoPasir2_33 = format_JlnDipoPasir2_33.readFeatures(json_JlnDipoPasir2_33, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnDipoPasir2_33 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnDipoPasir2_33.addFeatures(features_JlnDipoPasir2_33);
var lyr_JlnDipoPasir2_33 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnDipoPasir2_33,
maxResolution:2.8004466152261966,
 
                style: style_JlnDipoPasir2_33,
                popuplayertitle: 'Jln Dipo Pasir 2',
                interactive: true,
                title: '<img src="styles/legend/JlnDipoPasir2_33.png" /> Jln Dipo Pasir 2'
            });
var format_JlnDipoPasir4_34 = new ol.format.GeoJSON();
var features_JlnDipoPasir4_34 = format_JlnDipoPasir4_34.readFeatures(json_JlnDipoPasir4_34, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnDipoPasir4_34 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnDipoPasir4_34.addFeatures(features_JlnDipoPasir4_34);
var lyr_JlnDipoPasir4_34 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnDipoPasir4_34,
maxResolution:2.8004466152261966,
 
                style: style_JlnDipoPasir4_34,
                popuplayertitle: 'Jln Dipo Pasir 4',
                interactive: true,
                title: '<img src="styles/legend/JlnDipoPasir4_34.png" /> Jln Dipo Pasir 4'
            });
var format_JlnGangDipo1_35 = new ol.format.GeoJSON();
var features_JlnGangDipo1_35 = format_JlnGangDipo1_35.readFeatures(json_JlnGangDipo1_35, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnGangDipo1_35 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnGangDipo1_35.addFeatures(features_JlnGangDipo1_35);
var lyr_JlnGangDipo1_35 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnGangDipo1_35,
maxResolution:2.8004466152261966,
 
                style: style_JlnGangDipo1_35,
                popuplayertitle: 'Jln Gang Dipo 1',
                interactive: true,
                title: '<img src="styles/legend/JlnGangDipo1_35.png" /> Jln Gang Dipo 1'
            });
var format_JlnDipoPasir3_36 = new ol.format.GeoJSON();
var features_JlnDipoPasir3_36 = format_JlnDipoPasir3_36.readFeatures(json_JlnDipoPasir3_36, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnDipoPasir3_36 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnDipoPasir3_36.addFeatures(features_JlnDipoPasir3_36);
var lyr_JlnDipoPasir3_36 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnDipoPasir3_36,
maxResolution:2.8004466152261966,
 
                style: style_JlnDipoPasir3_36,
                popuplayertitle: 'Jln Dipo Pasir 3',
                interactive: true,
                title: '<img src="styles/legend/JlnDipoPasir3_36.png" /> Jln Dipo Pasir 3'
            });
var format_JlnGangDipo2_37 = new ol.format.GeoJSON();
var features_JlnGangDipo2_37 = format_JlnGangDipo2_37.readFeatures(json_JlnGangDipo2_37, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnGangDipo2_37 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnGangDipo2_37.addFeatures(features_JlnGangDipo2_37);
var lyr_JlnGangDipo2_37 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnGangDipo2_37,
maxResolution:2.8004466152261966,
 
                style: style_JlnGangDipo2_37,
                popuplayertitle: 'Jln Gang Dipo 2',
                interactive: true,
                title: '<img src="styles/legend/JlnGangDipo2_37.png" /> Jln Gang Dipo 2'
            });
var format_JlnSawah_38 = new ol.format.GeoJSON();
var features_JlnSawah_38 = format_JlnSawah_38.readFeatures(json_JlnSawah_38, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnSawah_38 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnSawah_38.addFeatures(features_JlnSawah_38);
var lyr_JlnSawah_38 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnSawah_38,
maxResolution:2.8004466152261966,
 
                style: style_JlnSawah_38,
                popuplayertitle: 'Jln Sawah',
                interactive: true,
                title: '<img src="styles/legend/JlnSawah_38.png" /> Jln Sawah'
            });
var format_JlnSawah2_39 = new ol.format.GeoJSON();
var features_JlnSawah2_39 = format_JlnSawah2_39.readFeatures(json_JlnSawah2_39, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnSawah2_39 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnSawah2_39.addFeatures(features_JlnSawah2_39);
var lyr_JlnSawah2_39 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnSawah2_39,
maxResolution:2.8004466152261966,
 
                style: style_JlnSawah2_39,
                popuplayertitle: 'Jln Sawah 2',
                interactive: true,
                title: '<img src="styles/legend/JlnSawah2_39.png" /> Jln Sawah 2'
            });
var format_JlnGangGlinggang_40 = new ol.format.GeoJSON();
var features_JlnGangGlinggang_40 = format_JlnGangGlinggang_40.readFeatures(json_JlnGangGlinggang_40, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnGangGlinggang_40 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnGangGlinggang_40.addFeatures(features_JlnGangGlinggang_40);
var lyr_JlnGangGlinggang_40 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnGangGlinggang_40,
maxResolution:2.8004466152261966,
 
                style: style_JlnGangGlinggang_40,
                popuplayertitle: 'Jln Gang Glinggang ',
                interactive: true,
                title: '<img src="styles/legend/JlnGangGlinggang_40.png" /> Jln Gang Glinggang '
            });
var format_JlnGangCilik_41 = new ol.format.GeoJSON();
var features_JlnGangCilik_41 = format_JlnGangCilik_41.readFeatures(json_JlnGangCilik_41, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnGangCilik_41 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnGangCilik_41.addFeatures(features_JlnGangCilik_41);
var lyr_JlnGangCilik_41 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnGangCilik_41,
maxResolution:2.8004466152261966,
 
                style: style_JlnGangCilik_41,
                popuplayertitle: 'Jln Gang Cilik',
                interactive: true,
                title: '<img src="styles/legend/JlnGangCilik_41.png" /> Jln Gang Cilik'
            });
var format_JlnGangKotak_42 = new ol.format.GeoJSON();
var features_JlnGangKotak_42 = format_JlnGangKotak_42.readFeatures(json_JlnGangKotak_42, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnGangKotak_42 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnGangKotak_42.addFeatures(features_JlnGangKotak_42);
var lyr_JlnGangKotak_42 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnGangKotak_42,
maxResolution:2.8004466152261966,
 
                style: style_JlnGangKotak_42,
                popuplayertitle: 'Jln Gang Kotak',
                interactive: true,
                title: '<img src="styles/legend/JlnGangKotak_42.png" /> Jln Gang Kotak'
            });
var format_JlnGangGlinggang_43 = new ol.format.GeoJSON();
var features_JlnGangGlinggang_43 = format_JlnGangGlinggang_43.readFeatures(json_JlnGangGlinggang_43, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnGangGlinggang_43 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnGangGlinggang_43.addFeatures(features_JlnGangGlinggang_43);
var lyr_JlnGangGlinggang_43 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnGangGlinggang_43,
maxResolution:2.8004466152261966,
 
                style: style_JlnGangGlinggang_43,
                popuplayertitle: 'Jln Gang Glinggang',
                interactive: true,
                title: '<img src="styles/legend/JlnGangGlinggang_43.png" /> Jln Gang Glinggang'
            });
var format_JlnGangGlinggang3_44 = new ol.format.GeoJSON();
var features_JlnGangGlinggang3_44 = format_JlnGangGlinggang3_44.readFeatures(json_JlnGangGlinggang3_44, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnGangGlinggang3_44 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnGangGlinggang3_44.addFeatures(features_JlnGangGlinggang3_44);
var lyr_JlnGangGlinggang3_44 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnGangGlinggang3_44,
maxResolution:2.8004466152261966,
 
                style: style_JlnGangGlinggang3_44,
                popuplayertitle: 'Jln Gang Glinggang 3',
                interactive: true,
                title: '<img src="styles/legend/JlnGangGlinggang3_44.png" /> Jln Gang Glinggang 3'
            });
var format_JlnGangPondok_45 = new ol.format.GeoJSON();
var features_JlnGangPondok_45 = format_JlnGangPondok_45.readFeatures(json_JlnGangPondok_45, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnGangPondok_45 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnGangPondok_45.addFeatures(features_JlnGangPondok_45);
var lyr_JlnGangPondok_45 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnGangPondok_45,
maxResolution:2.8004466152261966,
 
                style: style_JlnGangPondok_45,
                popuplayertitle: 'Jln Gang Pondok',
                interactive: true,
                title: '<img src="styles/legend/JlnGangPondok_45.png" /> Jln Gang Pondok'
            });
var format_JlnGangAlfalah_46 = new ol.format.GeoJSON();
var features_JlnGangAlfalah_46 = format_JlnGangAlfalah_46.readFeatures(json_JlnGangAlfalah_46, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnGangAlfalah_46 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnGangAlfalah_46.addFeatures(features_JlnGangAlfalah_46);
var lyr_JlnGangAlfalah_46 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnGangAlfalah_46,
maxResolution:2.8004466152261966,
 
                style: style_JlnGangAlfalah_46,
                popuplayertitle: 'Jln Gang Alfalah',
                interactive: true,
                title: '<img src="styles/legend/JlnGangAlfalah_46.png" /> Jln Gang Alfalah'
            });
var format_JlnGangBuntu_47 = new ol.format.GeoJSON();
var features_JlnGangBuntu_47 = format_JlnGangBuntu_47.readFeatures(json_JlnGangBuntu_47, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnGangBuntu_47 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnGangBuntu_47.addFeatures(features_JlnGangBuntu_47);
var lyr_JlnGangBuntu_47 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnGangBuntu_47,
maxResolution:2.8004466152261966,
 
                style: style_JlnGangBuntu_47,
                popuplayertitle: 'Jln Gang Buntu',
                interactive: true,
                title: '<img src="styles/legend/JlnGangBuntu_47.png" /> Jln Gang Buntu'
            });
var format_JlnGangPT_48 = new ol.format.GeoJSON();
var features_JlnGangPT_48 = format_JlnGangPT_48.readFeatures(json_JlnGangPT_48, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnGangPT_48 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnGangPT_48.addFeatures(features_JlnGangPT_48);
var lyr_JlnGangPT_48 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnGangPT_48,
maxResolution:2.8004466152261966,
 
                style: style_JlnGangPT_48,
                popuplayertitle: 'Jln Gang PT',
                interactive: true,
                title: '<img src="styles/legend/JlnGangPT_48.png" /> Jln Gang PT'
            });
var format_JlnSungai_49 = new ol.format.GeoJSON();
var features_JlnSungai_49 = format_JlnSungai_49.readFeatures(json_JlnSungai_49, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnSungai_49 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnSungai_49.addFeatures(features_JlnSungai_49);
var lyr_JlnSungai_49 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnSungai_49,
maxResolution:2.8004466152261966,
 
                style: style_JlnSungai_49,
                popuplayertitle: 'Jln Sungai',
                interactive: true,
                title: '<img src="styles/legend/JlnSungai_49.png" /> Jln Sungai'
            });
var format_JlnPerumahan_50 = new ol.format.GeoJSON();
var features_JlnPerumahan_50 = format_JlnPerumahan_50.readFeatures(json_JlnPerumahan_50, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnPerumahan_50 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnPerumahan_50.addFeatures(features_JlnPerumahan_50);
var lyr_JlnPerumahan_50 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnPerumahan_50,
maxResolution:2.8004466152261966,
 
                style: style_JlnPerumahan_50,
                popuplayertitle: 'Jln Perumahan',
                interactive: true,
                title: '<img src="styles/legend/JlnPerumahan_50.png" /> Jln Perumahan'
            });
var format_JlnMTS_51 = new ol.format.GeoJSON();
var features_JlnMTS_51 = format_JlnMTS_51.readFeatures(json_JlnMTS_51, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnMTS_51 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnMTS_51.addFeatures(features_JlnMTS_51);
var lyr_JlnMTS_51 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnMTS_51,
maxResolution:2.8004466152261966,
 
                style: style_JlnMTS_51,
                popuplayertitle: 'Jln MTS',
                interactive: true,
                title: '<img src="styles/legend/JlnMTS_51.png" /> Jln MTS'
            });
var format_JlnDipoPasirGangBuntu_52 = new ol.format.GeoJSON();
var features_JlnDipoPasirGangBuntu_52 = format_JlnDipoPasirGangBuntu_52.readFeatures(json_JlnDipoPasirGangBuntu_52, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnDipoPasirGangBuntu_52 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnDipoPasirGangBuntu_52.addFeatures(features_JlnDipoPasirGangBuntu_52);
var lyr_JlnDipoPasirGangBuntu_52 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnDipoPasirGangBuntu_52,
maxResolution:2.8004466152261966,
 
                style: style_JlnDipoPasirGangBuntu_52,
                popuplayertitle: 'Jln Dipo Pasir Gang Buntu',
                interactive: true,
                title: '<img src="styles/legend/JlnDipoPasirGangBuntu_52.png" /> Jln Dipo Pasir Gang Buntu'
            });
var format_JlnGangDipo5_53 = new ol.format.GeoJSON();
var features_JlnGangDipo5_53 = format_JlnGangDipo5_53.readFeatures(json_JlnGangDipo5_53, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnGangDipo5_53 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnGangDipo5_53.addFeatures(features_JlnGangDipo5_53);
var lyr_JlnGangDipo5_53 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnGangDipo5_53,
maxResolution:2.8004466152261966,
 
                style: style_JlnGangDipo5_53,
                popuplayertitle: 'Jln Gang Dipo 5',
                interactive: true,
                title: '<img src="styles/legend/JlnGangDipo5_53.png" /> Jln Gang Dipo 5'
            });
var format_JlnDipoSungai_54 = new ol.format.GeoJSON();
var features_JlnDipoSungai_54 = format_JlnDipoSungai_54.readFeatures(json_JlnDipoSungai_54, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnDipoSungai_54 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnDipoSungai_54.addFeatures(features_JlnDipoSungai_54);
var lyr_JlnDipoSungai_54 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnDipoSungai_54,
maxResolution:2.8004466152261966,
 
                style: style_JlnDipoSungai_54,
                popuplayertitle: 'Jln Dipo Sungai',
                interactive: true,
                title: '<img src="styles/legend/JlnDipoSungai_54.png" /> Jln Dipo Sungai'
            });
var format_JlnDusun_55 = new ol.format.GeoJSON();
var features_JlnDusun_55 = format_JlnDusun_55.readFeatures(json_JlnDusun_55, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnDusun_55 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnDusun_55.addFeatures(features_JlnDusun_55);
var lyr_JlnDusun_55 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnDusun_55,
maxResolution:2.8004466152261966,
 
                style: style_JlnDusun_55,
                popuplayertitle: 'Jln Dusun',
                interactive: true,
                title: '<img src="styles/legend/JlnDusun_55.png" /> Jln Dusun'
            });
var format_JlnGrombol_56 = new ol.format.GeoJSON();
var features_JlnGrombol_56 = format_JlnGrombol_56.readFeatures(json_JlnGrombol_56, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnGrombol_56 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnGrombol_56.addFeatures(features_JlnGrombol_56);
var lyr_JlnGrombol_56 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnGrombol_56,
maxResolution:2.8004466152261966,
 
                style: style_JlnGrombol_56,
                popuplayertitle: 'Jln Grombol',
                interactive: true,
                title: '<img src="styles/legend/JlnGrombol_56.png" /> Jln Grombol'
            });
var format_JlnSari_57 = new ol.format.GeoJSON();
var features_JlnSari_57 = format_JlnSari_57.readFeatures(json_JlnSari_57, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnSari_57 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnSari_57.addFeatures(features_JlnSari_57);
var lyr_JlnSari_57 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnSari_57,
maxResolution:2.8004466152261966,
 
                style: style_JlnSari_57,
                popuplayertitle: 'Jln Sari',
                interactive: true,
                title: '<img src="styles/legend/JlnSari_57.png" /> Jln Sari'
            });
var format_JlnSerayu_58 = new ol.format.GeoJSON();
var features_JlnSerayu_58 = format_JlnSerayu_58.readFeatures(json_JlnSerayu_58, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnSerayu_58 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnSerayu_58.addFeatures(features_JlnSerayu_58);
var lyr_JlnSerayu_58 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnSerayu_58,
maxResolution:2.8004466152261966,
 
                style: style_JlnSerayu_58,
                popuplayertitle: 'Jln Serayu',
                interactive: true,
                title: '<img src="styles/legend/JlnSerayu_58.png" /> Jln Serayu'
            });
var format_JlnGangWangkal_59 = new ol.format.GeoJSON();
var features_JlnGangWangkal_59 = format_JlnGangWangkal_59.readFeatures(json_JlnGangWangkal_59, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnGangWangkal_59 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnGangWangkal_59.addFeatures(features_JlnGangWangkal_59);
var lyr_JlnGangWangkal_59 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnGangWangkal_59,
maxResolution:2.8004466152261966,
 
                style: style_JlnGangWangkal_59,
                popuplayertitle: 'Jln Gang Wangkal',
                interactive: true,
                title: '<img src="styles/legend/JlnGangWangkal_59.png" /> Jln Gang Wangkal'
            });
var format_JlnGangKedung_60 = new ol.format.GeoJSON();
var features_JlnGangKedung_60 = format_JlnGangKedung_60.readFeatures(json_JlnGangKedung_60, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnGangKedung_60 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnGangKedung_60.addFeatures(features_JlnGangKedung_60);
var lyr_JlnGangKedung_60 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnGangKedung_60,
maxResolution:2.8004466152261966,
 
                style: style_JlnGangKedung_60,
                popuplayertitle: 'Jln Gang Kedung',
                interactive: true,
                title: '<img src="styles/legend/JlnGangKedung_60.png" /> Jln Gang Kedung'
            });
var format_JlnDipoPasir1Lnjt_61 = new ol.format.GeoJSON();
var features_JlnDipoPasir1Lnjt_61 = format_JlnDipoPasir1Lnjt_61.readFeatures(json_JlnDipoPasir1Lnjt_61, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnDipoPasir1Lnjt_61 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnDipoPasir1Lnjt_61.addFeatures(features_JlnDipoPasir1Lnjt_61);
var lyr_JlnDipoPasir1Lnjt_61 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnDipoPasir1Lnjt_61,
maxResolution:2.8004466152261966,
 
                style: style_JlnDipoPasir1Lnjt_61,
                popuplayertitle: 'Jln Dipo Pasir 1 Lnjt',
                interactive: true,
                title: '<img src="styles/legend/JlnDipoPasir1Lnjt_61.png" /> Jln Dipo Pasir 1 Lnjt'
            });
var format_JlnDipoPasir1_62 = new ol.format.GeoJSON();
var features_JlnDipoPasir1_62 = format_JlnDipoPasir1_62.readFeatures(json_JlnDipoPasir1_62, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnDipoPasir1_62 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnDipoPasir1_62.addFeatures(features_JlnDipoPasir1_62);
var lyr_JlnDipoPasir1_62 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnDipoPasir1_62,
maxResolution:2.8004466152261966,
 
                style: style_JlnDipoPasir1_62,
                popuplayertitle: 'Jln Dipo Pasir 1',
                interactive: true,
                title: '<img src="styles/legend/JlnDipoPasir1_62.png" /> Jln Dipo Pasir 1'
            });
var format_JlnKedungwangkal2_63 = new ol.format.GeoJSON();
var features_JlnKedungwangkal2_63 = format_JlnKedungwangkal2_63.readFeatures(json_JlnKedungwangkal2_63, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnKedungwangkal2_63 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnKedungwangkal2_63.addFeatures(features_JlnKedungwangkal2_63);
var lyr_JlnKedungwangkal2_63 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnKedungwangkal2_63,
maxResolution:2.8004466152261966,
 
                style: style_JlnKedungwangkal2_63,
                popuplayertitle: 'Jln Kedungwangkal 2',
                interactive: true,
                title: '<img src="styles/legend/JlnKedungwangkal2_63.png" /> Jln Kedungwangkal 2'
            });
var format_JlnKedungwangkal_64 = new ol.format.GeoJSON();
var features_JlnKedungwangkal_64 = format_JlnKedungwangkal_64.readFeatures(json_JlnKedungwangkal_64, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnKedungwangkal_64 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnKedungwangkal_64.addFeatures(features_JlnKedungwangkal_64);
var lyr_JlnKedungwangkal_64 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnKedungwangkal_64,
maxResolution:2.8004466152261966,
 
                style: style_JlnKedungwangkal_64,
                popuplayertitle: 'Jln Kedungwangkal',
                interactive: true,
                title: '<img src="styles/legend/JlnKedungwangkal_64.png" /> Jln Kedungwangkal'
            });
var format_JlnNakula2_65 = new ol.format.GeoJSON();
var features_JlnNakula2_65 = format_JlnNakula2_65.readFeatures(json_JlnNakula2_65, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnNakula2_65 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnNakula2_65.addFeatures(features_JlnNakula2_65);
var lyr_JlnNakula2_65 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnNakula2_65,
maxResolution:2.8004466152261966,
 
                style: style_JlnNakula2_65,
                popuplayertitle: 'Jln Nakula 2',
                interactive: true,
                title: '<img src="styles/legend/JlnNakula2_65.png" /> Jln Nakula 2'
            });
var format_JlnNakuladnJlnKedungwangkal_66 = new ol.format.GeoJSON();
var features_JlnNakuladnJlnKedungwangkal_66 = format_JlnNakuladnJlnKedungwangkal_66.readFeatures(json_JlnNakuladnJlnKedungwangkal_66, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnNakuladnJlnKedungwangkal_66 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnNakuladnJlnKedungwangkal_66.addFeatures(features_JlnNakuladnJlnKedungwangkal_66);
var lyr_JlnNakuladnJlnKedungwangkal_66 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnNakuladnJlnKedungwangkal_66,
maxResolution:2.8004466152261966,
 
                style: style_JlnNakuladnJlnKedungwangkal_66,
                popuplayertitle: 'Jln Nakula dn Jln Kedungwangkal',
                interactive: true,
                title: '<img src="styles/legend/JlnNakuladnJlnKedungwangkal_66.png" /> Jln Nakula dn Jln Kedungwangkal'
            });
var format_JlnGang1_67 = new ol.format.GeoJSON();
var features_JlnGang1_67 = format_JlnGang1_67.readFeatures(json_JlnGang1_67, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnGang1_67 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnGang1_67.addFeatures(features_JlnGang1_67);
var lyr_JlnGang1_67 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnGang1_67,
maxResolution:2.8004466152261966,
 
                style: style_JlnGang1_67,
                popuplayertitle: 'Jln Gang 1',
                interactive: true,
                title: '<img src="styles/legend/JlnGang1_67.png" /> Jln Gang 1'
            });
var format_JlnGangBimba_68 = new ol.format.GeoJSON();
var features_JlnGangBimba_68 = format_JlnGangBimba_68.readFeatures(json_JlnGangBimba_68, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnGangBimba_68 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnGangBimba_68.addFeatures(features_JlnGangBimba_68);
var lyr_JlnGangBimba_68 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnGangBimba_68,
maxResolution:2.8004466152261966,
 
                style: style_JlnGangBimba_68,
                popuplayertitle: 'Jln Gang Bimba ',
                interactive: true,
                title: '<img src="styles/legend/JlnGangBimba_68.png" /> Jln Gang Bimba '
            });
var format_JlnGang2_69 = new ol.format.GeoJSON();
var features_JlnGang2_69 = format_JlnGang2_69.readFeatures(json_JlnGang2_69, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnGang2_69 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnGang2_69.addFeatures(features_JlnGang2_69);
var lyr_JlnGang2_69 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnGang2_69,
maxResolution:2.8004466152261966,
 
                style: style_JlnGang2_69,
                popuplayertitle: 'Jln Gang 2',
                interactive: true,
                title: '<img src="styles/legend/JlnGang2_69.png" /> Jln Gang 2'
            });
var format_JlnGang3_70 = new ol.format.GeoJSON();
var features_JlnGang3_70 = format_JlnGang3_70.readFeatures(json_JlnGang3_70, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnGang3_70 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnGang3_70.addFeatures(features_JlnGang3_70);
var lyr_JlnGang3_70 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnGang3_70,
maxResolution:2.8004466152261966,
 
                style: style_JlnGang3_70,
                popuplayertitle: 'Jln Gang 3',
                interactive: true,
                title: '<img src="styles/legend/JlnGang3_70.png" /> Jln Gang 3'
            });
var format_JlnGlinggang_71 = new ol.format.GeoJSON();
var features_JlnGlinggang_71 = format_JlnGlinggang_71.readFeatures(json_JlnGlinggang_71, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnGlinggang_71 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnGlinggang_71.addFeatures(features_JlnGlinggang_71);
var lyr_JlnGlinggang_71 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnGlinggang_71,
maxResolution:2.8004466152261966,
 
                style: style_JlnGlinggang_71,
                popuplayertitle: 'Jln Glinggang',
                interactive: true,
                title: '<img src="styles/legend/JlnGlinggang_71.png" /> Jln Glinggang'
            });
var format_JlnGangSunanPapaq_72 = new ol.format.GeoJSON();
var features_JlnGangSunanPapaq_72 = format_JlnGangSunanPapaq_72.readFeatures(json_JlnGangSunanPapaq_72, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnGangSunanPapaq_72 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnGangSunanPapaq_72.addFeatures(features_JlnGangSunanPapaq_72);
var lyr_JlnGangSunanPapaq_72 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnGangSunanPapaq_72,
maxResolution:2.8004466152261966,
 
                style: style_JlnGangSunanPapaq_72,
                popuplayertitle: 'Jln Gang Sunan Papaq',
                interactive: true,
                title: '<img src="styles/legend/JlnGangSunanPapaq_72.png" /> Jln Gang Sunan Papaq'
            });
var format_JlnSunanPapaq2_73 = new ol.format.GeoJSON();
var features_JlnSunanPapaq2_73 = format_JlnSunanPapaq2_73.readFeatures(json_JlnSunanPapaq2_73, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnSunanPapaq2_73 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnSunanPapaq2_73.addFeatures(features_JlnSunanPapaq2_73);
var lyr_JlnSunanPapaq2_73 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnSunanPapaq2_73,
maxResolution:2.8004466152261966,
 
                style: style_JlnSunanPapaq2_73,
                popuplayertitle: 'Jln Sunan Papaq 2',
                interactive: true,
                title: '<img src="styles/legend/JlnSunanPapaq2_73.png" /> Jln Sunan Papaq 2'
            });
var format_JlnSunanPapaq_74 = new ol.format.GeoJSON();
var features_JlnSunanPapaq_74 = format_JlnSunanPapaq_74.readFeatures(json_JlnSunanPapaq_74, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnSunanPapaq_74 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnSunanPapaq_74.addFeatures(features_JlnSunanPapaq_74);
var lyr_JlnSunanPapaq_74 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnSunanPapaq_74,
maxResolution:2.8004466152261966,
 
                style: style_JlnSunanPapaq_74,
                popuplayertitle: 'Jln Sunan Papaq',
                interactive: true,
                title: '<img src="styles/legend/JlnSunanPapaq_74.png" /> Jln Sunan Papaq'
            });
var format_JlnGang_75 = new ol.format.GeoJSON();
var features_JlnGang_75 = format_JlnGang_75.readFeatures(json_JlnGang_75, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnGang_75 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnGang_75.addFeatures(features_JlnGang_75);
var lyr_JlnGang_75 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnGang_75,
maxResolution:2.8004466152261966,
 
                style: style_JlnGang_75,
                popuplayertitle: 'Jln Gang ',
                interactive: true,
                title: '<img src="styles/legend/JlnGang_75.png" /> Jln Gang '
            });
var format_JlnNakula_76 = new ol.format.GeoJSON();
var features_JlnNakula_76 = format_JlnNakula_76.readFeatures(json_JlnNakula_76, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnNakula_76 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnNakula_76.addFeatures(features_JlnNakula_76);
var lyr_JlnNakula_76 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnNakula_76,
maxResolution:2.8004466152261966,
 
                style: style_JlnNakula_76,
                popuplayertitle: 'Jln Nakula',
                interactive: true,
                title: '<img src="styles/legend/JlnNakula_76.png" /> Jln Nakula'
            });
var format_JlnKecamatan1_77 = new ol.format.GeoJSON();
var features_JlnKecamatan1_77 = format_JlnKecamatan1_77.readFeatures(json_JlnKecamatan1_77, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnKecamatan1_77 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnKecamatan1_77.addFeatures(features_JlnKecamatan1_77);
var lyr_JlnKecamatan1_77 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnKecamatan1_77,
maxResolution:2.8004466152261966,
 
                style: style_JlnKecamatan1_77,
                popuplayertitle: 'Jln Kecamatan 1',
                interactive: true,
                title: '<img src="styles/legend/JlnKecamatan1_77.png" /> Jln Kecamatan 1'
            });
var format_JlnRumah_78 = new ol.format.GeoJSON();
var features_JlnRumah_78 = format_JlnRumah_78.readFeatures(json_JlnRumah_78, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnRumah_78 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnRumah_78.addFeatures(features_JlnRumah_78);
var lyr_JlnRumah_78 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnRumah_78,
maxResolution:2.8004466152261966,
 
                style: style_JlnRumah_78,
                popuplayertitle: 'Jln Rumah',
                interactive: true,
                title: '<img src="styles/legend/JlnRumah_78.png" /> Jln Rumah'
            });
var format_JlnPesawahan_79 = new ol.format.GeoJSON();
var features_JlnPesawahan_79 = format_JlnPesawahan_79.readFeatures(json_JlnPesawahan_79, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnPesawahan_79 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnPesawahan_79.addFeatures(features_JlnPesawahan_79);
var lyr_JlnPesawahan_79 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnPesawahan_79,
maxResolution:7.00111653806549,
 
                style: style_JlnPesawahan_79,
                popuplayertitle: 'Jln Pesawahan',
                interactive: true,
                title: '<img src="styles/legend/JlnPesawahan_79.png" /> Jln Pesawahan'
            });
var format_JlnBanjarparakanTipar_80 = new ol.format.GeoJSON();
var features_JlnBanjarparakanTipar_80 = format_JlnBanjarparakanTipar_80.readFeatures(json_JlnBanjarparakanTipar_80, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnBanjarparakanTipar_80 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnBanjarparakanTipar_80.addFeatures(features_JlnBanjarparakanTipar_80);
var lyr_JlnBanjarparakanTipar_80 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnBanjarparakanTipar_80,
maxResolution:2.8004466152261966,
 
                style: style_JlnBanjarparakanTipar_80,
                popuplayertitle: 'Jln Banjarparakan Tipar',
                interactive: true,
                title: '<img src="styles/legend/JlnBanjarparakanTipar_80.png" /> Jln Banjarparakan Tipar'
            });
var format_SungaiGlinggang_81 = new ol.format.GeoJSON();
var features_SungaiGlinggang_81 = format_SungaiGlinggang_81.readFeatures(json_SungaiGlinggang_81, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SungaiGlinggang_81 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SungaiGlinggang_81.addFeatures(features_SungaiGlinggang_81);
var lyr_SungaiGlinggang_81 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SungaiGlinggang_81,
maxResolution:2.8004466152261966,
 
                style: style_SungaiGlinggang_81,
                popuplayertitle: 'Sungai Glinggang',
                interactive: true,
                title: '<img src="styles/legend/SungaiGlinggang_81.png" /> Sungai Glinggang'
            });
var format_KaliPucuk_82 = new ol.format.GeoJSON();
var features_KaliPucuk_82 = format_KaliPucuk_82.readFeatures(json_KaliPucuk_82, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KaliPucuk_82 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KaliPucuk_82.addFeatures(features_KaliPucuk_82);
var lyr_KaliPucuk_82 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KaliPucuk_82,
maxResolution:2.8004466152261966,
 
                style: style_KaliPucuk_82,
                popuplayertitle: 'Kali Pucuk',
                interactive: true,
                title: '<img src="styles/legend/KaliPucuk_82.png" /> Kali Pucuk'
            });
var format_SungaiBagalaran_83 = new ol.format.GeoJSON();
var features_SungaiBagalaran_83 = format_SungaiBagalaran_83.readFeatures(json_SungaiBagalaran_83, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SungaiBagalaran_83 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SungaiBagalaran_83.addFeatures(features_SungaiBagalaran_83);
var lyr_SungaiBagalaran_83 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SungaiBagalaran_83,
maxResolution:2.8004466152261966,
 
                style: style_SungaiBagalaran_83,
                popuplayertitle: 'Sungai Bagalaran',
                interactive: true,
                title: '<img src="styles/legend/SungaiBagalaran_83.png" /> Sungai Bagalaran'
            });
var format_JlnProvinsi_84 = new ol.format.GeoJSON();
var features_JlnProvinsi_84 = format_JlnProvinsi_84.readFeatures(json_JlnProvinsi_84, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlnProvinsi_84 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlnProvinsi_84.addFeatures(features_JlnProvinsi_84);
var lyr_JlnProvinsi_84 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlnProvinsi_84,
maxResolution:2.8004466152261966,
 
                style: style_JlnProvinsi_84,
                popuplayertitle: 'Jln Provinsi',
                interactive: true,
                title: '<img src="styles/legend/JlnProvinsi_84.png" /> Jln Provinsi'
            });
var format_Banjarparakan_85 = new ol.format.GeoJSON();
var features_Banjarparakan_85 = format_Banjarparakan_85.readFeatures(json_Banjarparakan_85, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Banjarparakan_85 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Banjarparakan_85.addFeatures(features_Banjarparakan_85);
var lyr_Banjarparakan_85 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Banjarparakan_85, 
                style: style_Banjarparakan_85,
                popuplayertitle: 'Banjarparakan',
                interactive: true,
                title: '<img src="styles/legend/Banjarparakan_85.png" /> Banjarparakan'
            });
var format_PointPendidikan_86 = new ol.format.GeoJSON();
var features_PointPendidikan_86 = format_PointPendidikan_86.readFeatures(json_PointPendidikan_86, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointPendidikan_86 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointPendidikan_86.addFeatures(features_PointPendidikan_86);
var lyr_PointPendidikan_86 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointPendidikan_86,
maxResolution:1.4002233076130983,
 
                style: style_PointPendidikan_86,
                popuplayertitle: 'PointPendidikan',
                interactive: true,
    title: 'PointPendidikan<br />\
    <img src="styles/legend/PointPendidikan_86_0.png" /> Pondok Alfalah<br />\
    <img src="styles/legend/PointPendidikan_86_1.png" /> Pondok Pesantren El Madani<br />\
    <img src="styles/legend/PointPendidikan_86_2.png" /> SDN 2 Banjarparakan<br />\
    <img src="styles/legend/PointPendidikan_86_3.png" /> SDN 3 Banjarparakan<br />\
    <img src="styles/legend/PointPendidikan_86_4.png" /> Sekolah MI<br />\
    <img src="styles/legend/PointPendidikan_86_5.png" /> SMA Pesantren El Madani<br />\
    <img src="styles/legend/PointPendidikan_86_6.png" /> SMP Islam Alfalah<br />\
    <img src="styles/legend/PointPendidikan_86_7.png" /> TK  Diponegoro<br />\
    <img src="styles/legend/PointPendidikan_86_8.png" /> Bimba AIUEO Bayeman<br />\
    <img src="styles/legend/PointPendidikan_86_9.png" /> Bimbel Bintang Pintar<br />\
    <img src="styles/legend/PointPendidikan_86_10.png" /> MTS Ma\'arif<br />' });
var format_PointTempatMakan_87 = new ol.format.GeoJSON();
var features_PointTempatMakan_87 = format_PointTempatMakan_87.readFeatures(json_PointTempatMakan_87, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointTempatMakan_87 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointTempatMakan_87.addFeatures(features_PointTempatMakan_87);
var lyr_PointTempatMakan_87 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointTempatMakan_87,
maxResolution:1.4002233076130983,
 
                style: style_PointTempatMakan_87,
                popuplayertitle: 'PointTempatMakan',
                interactive: true,
    title: 'PointTempatMakan<br />\
    <img src="styles/legend/PointTempatMakan_87_0.png" /> Angkringan Horizon<br />\
    <img src="styles/legend/PointTempatMakan_87_1.png" /> Chiken Geprek Berkah Doa Ibu<br />\
    <img src="styles/legend/PointTempatMakan_87_2.png" /> Dapoer 405<br />\
    <img src="styles/legend/PointTempatMakan_87_3.png" /> Kaf Chiken<br />\
    <img src="styles/legend/PointTempatMakan_87_4.png" /> Kedai Satria<br />\
    <img src="styles/legend/PointTempatMakan_87_5.png" /> La Cookies And Cake<br />\
    <img src="styles/legend/PointTempatMakan_87_6.png" /> Putra Minang Saiyo<br />\
    <img src="styles/legend/PointTempatMakan_87_7.png" /> RM Pituah Mande<br />\
    <img src="styles/legend/PointTempatMakan_87_8.png" /> Sate Blora<br />\
    <img src="styles/legend/PointTempatMakan_87_9.png" /> Warung Nicholas<br />\
    <img src="styles/legend/PointTempatMakan_87_10.png" /> Angkringan Roso Kangen<br />\
    <img src="styles/legend/PointTempatMakan_87_11.png" /> JF Angkringan<br />\
    <img src="styles/legend/PointTempatMakan_87_12.png" /> Sanstobacco<br />\
    <img src="styles/legend/PointTempatMakan_87_13.png" /> Warung Gorengan Pak Basori<br />\
    <img src="styles/legend/PointTempatMakan_87_14.png" /> Yusuf Al Iman<br />\
    <img src="styles/legend/PointTempatMakan_87_15.png" /> D\'Celup Chiken<br />\
    <img src="styles/legend/PointTempatMakan_87_16.png" /> Praktik Dokter Sekar<br />\
    <img src="styles/legend/PointTempatMakan_87_17.png" /> Sate Gulai<br />\
    <img src="styles/legend/PointTempatMakan_87_18.png" /> Warung Mamake<br />\
    <img src="styles/legend/PointTempatMakan_87_19.png" /> Warung Bakso Kenji<br />\
    <img src="styles/legend/PointTempatMakan_87_20.png" /> Warung Mendoan Bu Milah<br />\
    <img src="styles/legend/PointTempatMakan_87_21.png" /> Bakul Rangin<br />\
    <img src="styles/legend/PointTempatMakan_87_22.png" /> Dawet Ayu Munjirin<br />\
    <img src="styles/legend/PointTempatMakan_87_23.png" /> Pecel Lele Arjuna<br />\
    <img src="styles/legend/PointTempatMakan_87_24.png" /> Pecel Lele Lamongan<br />\
    <img src="styles/legend/PointTempatMakan_87_25.png" /> Batagor Patra <br />' });
var format_PointKesehatan_88 = new ol.format.GeoJSON();
var features_PointKesehatan_88 = format_PointKesehatan_88.readFeatures(json_PointKesehatan_88, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointKesehatan_88 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointKesehatan_88.addFeatures(features_PointKesehatan_88);
var lyr_PointKesehatan_88 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointKesehatan_88,
maxResolution:1.4002233076130983,
 
                style: style_PointKesehatan_88,
                popuplayertitle: 'PointKesehatan',
                interactive: true,
    title: 'PointKesehatan<br />\
    <img src="styles/legend/PointKesehatan_88_0.png" /> Klinik Darmono<br />\
    <img src="styles/legend/PointKesehatan_88_1.png" /> Rumah Gigi<br />\
    <img src="styles/legend/PointKesehatan_88_2.png" /> Praktik Dokter Sekar<br />' });
var format_PointLayananMasyarakat_89 = new ol.format.GeoJSON();
var features_PointLayananMasyarakat_89 = format_PointLayananMasyarakat_89.readFeatures(json_PointLayananMasyarakat_89, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointLayananMasyarakat_89 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointLayananMasyarakat_89.addFeatures(features_PointLayananMasyarakat_89);
var lyr_PointLayananMasyarakat_89 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointLayananMasyarakat_89,
maxResolution:1.4002233076130983,
 
                style: style_PointLayananMasyarakat_89,
                popuplayertitle: 'PointLayananMasyarakat',
                interactive: true,
    title: 'PointLayananMasyarakat<br />\
    <img src="styles/legend/PointLayananMasyarakat_89_0.png" /> Balai Desa Banjarparakan<br />\
    <img src="styles/legend/PointLayananMasyarakat_89_1.png" /> Gardu Induk PLN<br />' });
var format_PointJasa_90 = new ol.format.GeoJSON();
var features_PointJasa_90 = format_PointJasa_90.readFeatures(json_PointJasa_90, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointJasa_90 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointJasa_90.addFeatures(features_PointJasa_90);
var lyr_PointJasa_90 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointJasa_90,
maxResolution:1.4002233076130983,
 
                style: style_PointJasa_90,
                popuplayertitle: 'PointJasa',
                interactive: true,
    title: 'PointJasa<br />\
    <img src="styles/legend/PointJasa_90_0.png" /> Acil Paint<br />\
    <img src="styles/legend/PointJasa_90_1.png" /> Dinda Konfeksi<br />\
    <img src="styles/legend/PointJasa_90_2.png" /> Hafa Print<br />\
    <img src="styles/legend/PointJasa_90_3.png" /> Hasanah Bengkel Motor<br />\
    <img src="styles/legend/PointJasa_90_4.png" /> DDS Audio<br />\
    <img src="styles/legend/PointJasa_90_5.png" /> Kost Bu Tati<br />\
    <img src="styles/legend/PointJasa_90_6.png" /> Novi Agen TKW<br />\
    <img src="styles/legend/PointJasa_90_7.png" /> Permak/Sol Sepatu<br />\
    <img src="styles/legend/PointJasa_90_8.png" /> AC Mobil Qinaya Jaya<br />\
    <img src="styles/legend/PointJasa_90_9.png" /> Cucian Motor Imanuel<br />\
    <img src="styles/legend/PointJasa_90_10.png" /> Pijat Mas Rurun<br />\
    <img src="styles/legend/PointJasa_90_11.png" /> Udie Service<br />\
    <img src="styles/legend/PointJasa_90_12.png" /> Arum Laundry<br />\
    <img src="styles/legend/PointJasa_90_13.png" /> Glings Computer<br />\
    <img src="styles/legend/PointJasa_90_14.png" /> Toing Elektronik<br />\
    <img src="styles/legend/PointJasa_90_15.png" /> VCPRO Rawalo<br />\
    <img src="styles/legend/PointJasa_90_16.png" /> Yono Mesin<br />' });
var format_PointSwalayan_91 = new ol.format.GeoJSON();
var features_PointSwalayan_91 = format_PointSwalayan_91.readFeatures(json_PointSwalayan_91, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointSwalayan_91 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointSwalayan_91.addFeatures(features_PointSwalayan_91);
var lyr_PointSwalayan_91 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointSwalayan_91,
maxResolution:1.4002233076130983,
 
                style: style_PointSwalayan_91,
                popuplayertitle: 'PointSwalayan',
                interactive: true,
    title: 'PointSwalayan<br />\
    <img src="styles/legend/PointSwalayan_91_0.png" /> Adji Cell<br />\
    <img src="styles/legend/PointSwalayan_91_1.png" /> Ashley Djaya Collection<br />\
    <img src="styles/legend/PointSwalayan_91_2.png" /> Eva Mart<br />\
    <img src="styles/legend/PointSwalayan_91_3.png" /> Indomaret Glinggang<br />\
    <img src="styles/legend/PointSwalayan_91_4.png" /> Madani Mart<br />\
    <img src="styles/legend/PointSwalayan_91_5.png" /> Nabila Olshop<br />\
    <img src="styles/legend/PointSwalayan_91_6.png" /> P Men Cell<br />\
    <img src="styles/legend/PointSwalayan_91_7.png" /> Shafifa Olshop<br />\
    <img src="styles/legend/PointSwalayan_91_8.png" /> SRC Siti Rohayati<br />\
    <img src="styles/legend/PointSwalayan_91_9.png" /> Toko Buah Alby Makmur<br />\
    <img src="styles/legend/PointSwalayan_91_10.png" /> Toko Furniture<br />\
    <img src="styles/legend/PointSwalayan_91_11.png" /> Toko Nur<br />\
    <img src="styles/legend/PointSwalayan_91_12.png" /> UD Nur Jaya<br />\
    <img src="styles/legend/PointSwalayan_91_13.png" /> Warung Dian Iwak Laut<br />\
    <img src="styles/legend/PointSwalayan_91_14.png" /> Warung Gembus Bu Misem<br />\
    <img src="styles/legend/PointSwalayan_91_15.png" /> Warung Gula Merah Pak Rendi<br />\
    <img src="styles/legend/PointSwalayan_91_16.png" /> Warung Inara Dewi<br />\
    <img src="styles/legend/PointSwalayan_91_17.png" /> Warung Mizzo<br />\
    <img src="styles/legend/PointSwalayan_91_18.png" /> Warung Naufal<br />\
    <img src="styles/legend/PointSwalayan_91_19.png" /> Warung Okta<br />\
    <img src="styles/legend/PointSwalayan_91_20.png" /> Warung Pak Wartiman<br />\
    <img src="styles/legend/PointSwalayan_91_21.png" /> Warung Sembako Mba UUN<br />\
    <img src="styles/legend/PointSwalayan_91_22.png" /> Agrist Art<br />\
    <img src="styles/legend/PointSwalayan_91_23.png" /> Bixado12 Florist<br />\
    <img src="styles/legend/PointSwalayan_91_24.png" /> BJW AutoPart<br />\
    <img src="styles/legend/PointSwalayan_91_25.png" /> Dzikir Cell<br />\
    <img src="styles/legend/PointSwalayan_91_26.png" /> Sifa Store<br />\
    <img src="styles/legend/PointSwalayan_91_27.png" /> Toko Busana Hadi<br />\
    <img src="styles/legend/PointSwalayan_91_28.png" /> Tya Bouquet<br />\
    <img src="styles/legend/PointSwalayan_91_29.png" /> Warung kinkin<br />\
    <img src="styles/legend/PointSwalayan_91_30.png" /> Rawalo Tobacco Shop<br />' });
var format_PointPemakaman_92 = new ol.format.GeoJSON();
var features_PointPemakaman_92 = format_PointPemakaman_92.readFeatures(json_PointPemakaman_92, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointPemakaman_92 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointPemakaman_92.addFeatures(features_PointPemakaman_92);
var lyr_PointPemakaman_92 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointPemakaman_92,
maxResolution:1.4002233076130983,
 
                style: style_PointPemakaman_92,
                popuplayertitle: 'PointPemakaman',
                interactive: true,
                title: '<img src="styles/legend/PointPemakaman_92.png" /> PointPemakaman'
            });
var format_PointHiburan_93 = new ol.format.GeoJSON();
var features_PointHiburan_93 = format_PointHiburan_93.readFeatures(json_PointHiburan_93, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointHiburan_93 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointHiburan_93.addFeatures(features_PointHiburan_93);
var lyr_PointHiburan_93 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointHiburan_93,
maxResolution:1.4002233076130983,
 
                style: style_PointHiburan_93,
                popuplayertitle: 'PointHiburan',
                interactive: true,
    title: 'PointHiburan<br />\
    <img src="styles/legend/PointHiburan_93_0.png" /> Embung Desa Banjarparakan<br />\
    <img src="styles/legend/PointHiburan_93_1.png" /> Lapangan Desa Banjarparakan<br />\
    <img src="styles/legend/PointHiburan_93_2.png" /> Lapangan Voksi<br />\
    <img src="styles/legend/PointHiburan_93_3.png" /> Lapangan Voli Cakra Kusuma<br />' });
var format_PointTempatIbadah_94 = new ol.format.GeoJSON();
var features_PointTempatIbadah_94 = format_PointTempatIbadah_94.readFeatures(json_PointTempatIbadah_94, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointTempatIbadah_94 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointTempatIbadah_94.addFeatures(features_PointTempatIbadah_94);
var lyr_PointTempatIbadah_94 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointTempatIbadah_94,
maxResolution:1.4002233076130983,
 
                style: style_PointTempatIbadah_94,
                popuplayertitle: 'PointTempatIbadah',
                interactive: true,
    title: 'PointTempatIbadah<br />\
    <img src="styles/legend/PointTempatIbadah_94_0.png" /> Majelis Dzikir<br />\
    <img src="styles/legend/PointTempatIbadah_94_1.png" /> Masjid Al Baroqah<br />\
    <img src="styles/legend/PointTempatIbadah_94_2.png" /> Masjid Roudlotul Iman<br />\
    <img src="styles/legend/PointTempatIbadah_94_3.png" /> Musholla Depok Rohmat<br />\
    <img src="styles/legend/PointTempatIbadah_94_4.png" /> TPQ AL INAYAH<br />\
    <img src="styles/legend/PointTempatIbadah_94_5.png" /> Mushola Roudlotul Tulab<br />' });
var group_DesaRawalo = new ol.layer.Group({
                                layers: [lyr_Building_10,lyr_Point_11,lyr_DesaRawaloKEL_DESA_PL_12,lyr_Line_13,],
                                fold: 'open',
                                title: 'Desa Rawalo'});
var group_DesaPesawahan = new ol.layer.Group({
                                layers: [lyr_BuildingPesawahan_6,lyr_PointPesawahan_7,lyr_DesaPesawahanKEL_DESA_PL_8,lyr_LinePesawahan_9,],
                                fold: 'open',
                                title: 'Desa Pesawahan'});
var group_DesaMenganti = new ol.layer.Group({
                                layers: [lyr_BuildingMenganti2_2,lyr_PointMenganti2_3,lyr_DesaMengantiKEL_DESA_PL_4,lyr_LineMenganti2_5,],
                                fold: 'open',
                                title: 'Desa Menganti'});

lyr_GoogleMaps_0.setVisible(true);lyr_DesaLosariKEL_DESA_PL_1.setVisible(true);lyr_BuildingMenganti2_2.setVisible(true);lyr_PointMenganti2_3.setVisible(true);lyr_DesaMengantiKEL_DESA_PL_4.setVisible(true);lyr_LineMenganti2_5.setVisible(true);lyr_BuildingPesawahan_6.setVisible(true);lyr_PointPesawahan_7.setVisible(true);lyr_DesaPesawahanKEL_DESA_PL_8.setVisible(true);lyr_LinePesawahan_9.setVisible(true);lyr_Building_10.setVisible(true);lyr_Point_11.setVisible(true);lyr_DesaRawaloKEL_DESA_PL_12.setVisible(true);lyr_Line_13.setVisible(true);lyr_DesaSidamulihKEL_DESA_PL_14.setVisible(true);lyr_DesaTambaknegaraKEL_DESA_PL_15.setVisible(true);lyr_BangunanBanjarparakan2026_16.setVisible(true);lyr_DesaSanggremanKEL_DESA_PL_17.setVisible(true);lyr_DesaTiparKEL_DESA_PL_18.setVisible(true);lyr_PolygonBangunan_19.setVisible(true);lyr_Sawah_20.setVisible(true);lyr_PolygonRT_21.setVisible(true);lyr_PolygonRW_22.setVisible(true);lyr_JlnMekarsari_23.setVisible(true);lyr_JlnBesawi_24.setVisible(true);lyr_JlnTak_25.setVisible(true);lyr_JlnWindu_26.setVisible(true);lyr_JlnGardu_27.setVisible(true);lyr_JlnYouHome_28.setVisible(true);lyr_JlnMi_29.setVisible(true);lyr_KaliTajum_30.setVisible(true);lyr_KaliSungkalan_31.setVisible(true);lyr_SungaiUngaran_32.setVisible(true);lyr_JlnDipoPasir2_33.setVisible(true);lyr_JlnDipoPasir4_34.setVisible(true);lyr_JlnGangDipo1_35.setVisible(true);lyr_JlnDipoPasir3_36.setVisible(true);lyr_JlnGangDipo2_37.setVisible(true);lyr_JlnSawah_38.setVisible(true);lyr_JlnSawah2_39.setVisible(true);lyr_JlnGangGlinggang_40.setVisible(true);lyr_JlnGangCilik_41.setVisible(true);lyr_JlnGangKotak_42.setVisible(true);lyr_JlnGangGlinggang_43.setVisible(true);lyr_JlnGangGlinggang3_44.setVisible(true);lyr_JlnGangPondok_45.setVisible(true);lyr_JlnGangAlfalah_46.setVisible(true);lyr_JlnGangBuntu_47.setVisible(true);lyr_JlnGangPT_48.setVisible(true);lyr_JlnSungai_49.setVisible(true);lyr_JlnPerumahan_50.setVisible(true);lyr_JlnMTS_51.setVisible(true);lyr_JlnDipoPasirGangBuntu_52.setVisible(true);lyr_JlnGangDipo5_53.setVisible(true);lyr_JlnDipoSungai_54.setVisible(true);lyr_JlnDusun_55.setVisible(true);lyr_JlnGrombol_56.setVisible(true);lyr_JlnSari_57.setVisible(true);lyr_JlnSerayu_58.setVisible(true);lyr_JlnGangWangkal_59.setVisible(true);lyr_JlnGangKedung_60.setVisible(true);lyr_JlnDipoPasir1Lnjt_61.setVisible(true);lyr_JlnDipoPasir1_62.setVisible(true);lyr_JlnKedungwangkal2_63.setVisible(true);lyr_JlnKedungwangkal_64.setVisible(true);lyr_JlnNakula2_65.setVisible(true);lyr_JlnNakuladnJlnKedungwangkal_66.setVisible(true);lyr_JlnGang1_67.setVisible(true);lyr_JlnGangBimba_68.setVisible(true);lyr_JlnGang2_69.setVisible(true);lyr_JlnGang3_70.setVisible(true);lyr_JlnGlinggang_71.setVisible(true);lyr_JlnGangSunanPapaq_72.setVisible(true);lyr_JlnSunanPapaq2_73.setVisible(true);lyr_JlnSunanPapaq_74.setVisible(true);lyr_JlnGang_75.setVisible(true);lyr_JlnNakula_76.setVisible(true);lyr_JlnKecamatan1_77.setVisible(true);lyr_JlnRumah_78.setVisible(true);lyr_JlnPesawahan_79.setVisible(true);lyr_JlnBanjarparakanTipar_80.setVisible(true);lyr_SungaiGlinggang_81.setVisible(true);lyr_KaliPucuk_82.setVisible(true);lyr_SungaiBagalaran_83.setVisible(true);lyr_JlnProvinsi_84.setVisible(true);lyr_Banjarparakan_85.setVisible(true);lyr_PointPendidikan_86.setVisible(true);lyr_PointTempatMakan_87.setVisible(true);lyr_PointKesehatan_88.setVisible(true);lyr_PointLayananMasyarakat_89.setVisible(true);lyr_PointJasa_90.setVisible(true);lyr_PointSwalayan_91.setVisible(true);lyr_PointPemakaman_92.setVisible(true);lyr_PointHiburan_93.setVisible(true);lyr_PointTempatIbadah_94.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_DesaLosariKEL_DESA_PL_1,group_DesaMenganti,group_DesaPesawahan,group_DesaRawalo,lyr_DesaSidamulihKEL_DESA_PL_14,lyr_DesaTambaknegaraKEL_DESA_PL_15,lyr_BangunanBanjarparakan2026_16,lyr_DesaSanggremanKEL_DESA_PL_17,lyr_DesaTiparKEL_DESA_PL_18,lyr_PolygonBangunan_19,lyr_Sawah_20,lyr_PolygonRT_21,lyr_PolygonRW_22,lyr_JlnMekarsari_23,lyr_JlnBesawi_24,lyr_JlnTak_25,lyr_JlnWindu_26,lyr_JlnGardu_27,lyr_JlnYouHome_28,lyr_JlnMi_29,lyr_KaliTajum_30,lyr_KaliSungkalan_31,lyr_SungaiUngaran_32,lyr_JlnDipoPasir2_33,lyr_JlnDipoPasir4_34,lyr_JlnGangDipo1_35,lyr_JlnDipoPasir3_36,lyr_JlnGangDipo2_37,lyr_JlnSawah_38,lyr_JlnSawah2_39,lyr_JlnGangGlinggang_40,lyr_JlnGangCilik_41,lyr_JlnGangKotak_42,lyr_JlnGangGlinggang_43,lyr_JlnGangGlinggang3_44,lyr_JlnGangPondok_45,lyr_JlnGangAlfalah_46,lyr_JlnGangBuntu_47,lyr_JlnGangPT_48,lyr_JlnSungai_49,lyr_JlnPerumahan_50,lyr_JlnMTS_51,lyr_JlnDipoPasirGangBuntu_52,lyr_JlnGangDipo5_53,lyr_JlnDipoSungai_54,lyr_JlnDusun_55,lyr_JlnGrombol_56,lyr_JlnSari_57,lyr_JlnSerayu_58,lyr_JlnGangWangkal_59,lyr_JlnGangKedung_60,lyr_JlnDipoPasir1Lnjt_61,lyr_JlnDipoPasir1_62,lyr_JlnKedungwangkal2_63,lyr_JlnKedungwangkal_64,lyr_JlnNakula2_65,lyr_JlnNakuladnJlnKedungwangkal_66,lyr_JlnGang1_67,lyr_JlnGangBimba_68,lyr_JlnGang2_69,lyr_JlnGang3_70,lyr_JlnGlinggang_71,lyr_JlnGangSunanPapaq_72,lyr_JlnSunanPapaq2_73,lyr_JlnSunanPapaq_74,lyr_JlnGang_75,lyr_JlnNakula_76,lyr_JlnKecamatan1_77,lyr_JlnRumah_78,lyr_JlnPesawahan_79,lyr_JlnBanjarparakanTipar_80,lyr_SungaiGlinggang_81,lyr_KaliPucuk_82,lyr_SungaiBagalaran_83,lyr_JlnProvinsi_84,lyr_Banjarparakan_85,lyr_PointPendidikan_86,lyr_PointTempatMakan_87,lyr_PointKesehatan_88,lyr_PointLayananMasyarakat_89,lyr_PointJasa_90,lyr_PointSwalayan_91,lyr_PointPemakaman_92,lyr_PointHiburan_93,lyr_PointTempatIbadah_94];
lyr_DesaLosariKEL_DESA_PL_1.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', });
lyr_BuildingMenganti2_2.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'level': 'level', 'height': 'height', 'min_height': 'min_height', 'is_underground': 'is_underground', 'num_floors': 'num_floors', 'num_floors_underground': 'num_floors_underground', 'min_floor': 'min_floor', 'subtype': 'subtype', 'class': 'class', 'facade_color': 'facade_color', 'facade_material': 'facade_material', 'roof_material': 'roof_material', 'roof_shape': 'roof_shape', 'roof_direction': 'roof_direction', 'roof_orientation': 'roof_orientation', 'roof_color': 'roof_color', 'roof_height': 'roof_height', 'has_parts': 'has_parts', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_PointMenganti2_3.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'confidence': 'confidence', 'websites': 'websites', 'emails': 'emails', 'socials': 'socials', 'phones': 'phones', 'brand.wikidata': 'brand.wikidata', 'brand.names.primary': 'brand.names.primary', 'brand.names.common': 'brand.names.common', 'brand.names.rules': 'brand.names.rules', 'addresses': 'addresses', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'operating_status': 'operating_status', 'basic_category': 'basic_category', 'taxonomy.primary': 'taxonomy.primary', 'taxonomy.hierarchy': 'taxonomy.hierarchy', 'taxonomy.alternates': 'taxonomy.alternates', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_DesaMengantiKEL_DESA_PL_4.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'Luas': 'Luas', 'Jml Warga': 'Jml Warga', });
lyr_LineMenganti2_5.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'subtype': 'subtype', 'class': 'class', 'subclass': 'subclass', 'subclass_rules': 'subclass_rules', 'connectors': 'connectors', 'road_surface': 'road_surface', 'road_flags': 'road_flags', 'rail_flags': 'rail_flags', 'width_rules': 'width_rules', 'level_rules': 'level_rules', 'access_restrictions': 'access_restrictions', 'speed_limits': 'speed_limits', 'prohibited_transitions': 'prohibited_transitions', 'routes': 'routes', 'destinations': 'destinations', 'sources': 'sources', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_BuildingPesawahan_6.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'level': 'level', 'height': 'height', 'min_height': 'min_height', 'is_underground': 'is_underground', 'num_floors': 'num_floors', 'num_floors_underground': 'num_floors_underground', 'min_floor': 'min_floor', 'subtype': 'subtype', 'class': 'class', 'facade_color': 'facade_color', 'facade_material': 'facade_material', 'roof_material': 'roof_material', 'roof_shape': 'roof_shape', 'roof_direction': 'roof_direction', 'roof_orientation': 'roof_orientation', 'roof_color': 'roof_color', 'roof_height': 'roof_height', 'has_parts': 'has_parts', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_PointPesawahan_7.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'confidence': 'confidence', 'websites': 'websites', 'emails': 'emails', 'socials': 'socials', 'phones': 'phones', 'brand.wikidata': 'brand.wikidata', 'brand.names.primary': 'brand.names.primary', 'brand.names.common': 'brand.names.common', 'brand.names.rules': 'brand.names.rules', 'addresses': 'addresses', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'operating_status': 'operating_status', 'basic_category': 'basic_category', 'taxonomy.primary': 'taxonomy.primary', 'taxonomy.hierarchy': 'taxonomy.hierarchy', 'taxonomy.alternates': 'taxonomy.alternates', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_DesaPesawahanKEL_DESA_PL_8.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'Luas': 'Luas', 'Jml Warga': 'Jml Warga', });
lyr_LinePesawahan_9.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'subtype': 'subtype', 'class': 'class', 'subclass': 'subclass', 'subclass_rules': 'subclass_rules', 'connectors': 'connectors', 'road_surface': 'road_surface', 'road_flags': 'road_flags', 'rail_flags': 'rail_flags', 'width_rules': 'width_rules', 'level_rules': 'level_rules', 'access_restrictions': 'access_restrictions', 'speed_limits': 'speed_limits', 'prohibited_transitions': 'prohibited_transitions', 'routes': 'routes', 'destinations': 'destinations', 'sources': 'sources', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_Building_10.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'level': 'level', 'height': 'height', 'min_height': 'min_height', 'is_underground': 'is_underground', 'num_floors': 'num_floors', 'num_floors_underground': 'num_floors_underground', 'min_floor': 'min_floor', 'subtype': 'subtype', 'class': 'class', 'facade_color': 'facade_color', 'facade_material': 'facade_material', 'roof_material': 'roof_material', 'roof_shape': 'roof_shape', 'roof_direction': 'roof_direction', 'roof_orientation': 'roof_orientation', 'roof_color': 'roof_color', 'roof_height': 'roof_height', 'has_parts': 'has_parts', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_Point_11.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'confidence': 'confidence', 'websites': 'websites', 'emails': 'emails', 'socials': 'socials', 'phones': 'phones', 'brand.wikidata': 'brand.wikidata', 'brand.names.primary': 'brand.names.primary', 'brand.names.common': 'brand.names.common', 'brand.names.rules': 'brand.names.rules', 'addresses': 'addresses', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'sources': 'sources', 'operating_status': 'operating_status', 'basic_category': 'basic_category', 'taxonomy.primary': 'taxonomy.primary', 'taxonomy.hierarchy': 'taxonomy.hierarchy', 'taxonomy.alternates': 'taxonomy.alternates', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_DesaRawaloKEL_DESA_PL_12.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'Luas': 'Luas', 'Jml Warga': 'Jml Warga', });
lyr_Line_13.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'names.primary': 'names.primary', 'names.common': 'names.common', 'names.rules': 'names.rules', 'subtype': 'subtype', 'class': 'class', 'subclass': 'subclass', 'subclass_rules': 'subclass_rules', 'connectors': 'connectors', 'road_surface': 'road_surface', 'road_flags': 'road_flags', 'rail_flags': 'rail_flags', 'width_rules': 'width_rules', 'level_rules': 'level_rules', 'access_restrictions': 'access_restrictions', 'speed_limits': 'speed_limits', 'prohibited_transitions': 'prohibited_transitions', 'routes': 'routes', 'destinations': 'destinations', 'sources': 'sources', 'version': 'version', 'theme': 'theme', 'type': 'type', });
lyr_DesaSidamulihKEL_DESA_PL_14.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', });
lyr_DesaTambaknegaraKEL_DESA_PL_15.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', });
lyr_BangunanBanjarparakan2026_16.set('fieldAliases', {'gpkg_fid': 'gpkg_fid', 'fid': 'fid', 'id': 'id', 'subtype': 'subtype', 'class': 'class', 'height': 'height', 'num_floors': 'num_floors', 'name': 'name', 'source': 'source', 'min_height': 'min_height', 'num_floors_underground': 'num_floors_underground', 'is_underground': 'is_underground', 'has_parts': 'has_parts', 'roof_shape': 'roof_shape', 'roof_material': 'roof_material', 'facade_material': 'facade_material', 'level': 'level', });
lyr_DesaSanggremanKEL_DESA_PL_17.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', });
lyr_DesaTiparKEL_DESA_PL_18.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', });
lyr_PolygonBangunan_19.set('fieldAliases', {'Nama': 'Nama', 'Luas': 'Luas', });
lyr_Sawah_20.set('fieldAliases', {'Nama': 'Nama', 'Luas': 'Luas', });
lyr_PolygonRT_21.set('fieldAliases', {'Nama': 'Nama', 'Luas': 'Luas', });
lyr_PolygonRW_22.set('fieldAliases', {'Nama': 'Nama', 'Luas': 'Luas', });
lyr_JlnMekarsari_23.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnBesawi_24.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnTak_25.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnWindu_26.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnGardu_27.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnYouHome_28.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnMi_29.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_KaliTajum_30.set('fieldAliases', {'NamaSungai': 'NamaSungai', 'LebarSunga': 'LebarSunga', 'JarakSunga': 'JarakSunga', 'JenisSunga': 'JenisSunga', });
lyr_KaliSungkalan_31.set('fieldAliases', {'NamaSungai': 'NamaSungai', 'JenisSunga': 'JenisSunga', 'LebarSunga': 'LebarSunga', 'JarakSunga': 'JarakSunga', });
lyr_SungaiUngaran_32.set('fieldAliases', {'NamaSungai': 'NamaSungai', 'JenisSunga': 'JenisSunga', 'JarakSunga': 'JarakSunga', 'LebarSunga': 'LebarSunga', });
lyr_JlnDipoPasir2_33.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnDipoPasir4_34.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnGangDipo1_35.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnDipoPasir3_36.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnGangDipo2_37.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnSawah_38.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnSawah2_39.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnGangGlinggang_40.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnGangCilik_41.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnGangKotak_42.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnGangGlinggang_43.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnGangGlinggang3_44.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnGangPondok_45.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnGangAlfalah_46.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnGangBuntu_47.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnGangPT_48.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnSungai_49.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnPerumahan_50.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'LebarJalan': 'LebarJalan', 'JarakJalan': 'JarakJalan', });
lyr_JlnMTS_51.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnDipoPasirGangBuntu_52.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnGangDipo5_53.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnDipoSungai_54.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnDusun_55.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnGrombol_56.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnSari_57.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnSerayu_58.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', });
lyr_JlnGangWangkal_59.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'LebarJalan': 'LebarJalan', 'JarakJalan': 'JarakJalan', });
lyr_JlnGangKedung_60.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnDipoPasir1Lnjt_61.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnDipoPasir1_62.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnKedungwangkal2_63.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnKedungwangkal_64.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnNakula2_65.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnNakuladnJlnKedungwangkal_66.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnGang1_67.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnGangBimba_68.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnGang2_69.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnGang3_70.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnGlinggang_71.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnGangSunanPapaq_72.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnSunanPapaq2_73.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnSunanPapaq_74.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnGang_75.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnNakula_76.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'LebarJalan': 'LebarJalan', 'JarakJalan': 'JarakJalan', });
lyr_JlnKecamatan1_77.set('fieldAliases', {'NamakJalan': 'NamakJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnRumah_78.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnPesawahan_79.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_JlnBanjarparakanTipar_80.set('fieldAliases', {'id': 'id', 'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', 'LebarJalan': 'LebarJalan', });
lyr_SungaiGlinggang_81.set('fieldAliases', {'NamaSungai': 'NamaSungai', 'JenisSunga': 'JenisSunga', 'JarakSunga': 'JarakSunga', 'LebarSunga': 'LebarSunga', });
lyr_KaliPucuk_82.set('fieldAliases', {'NamaSungai': 'NamaSungai', 'JenisSunga': 'JenisSunga', 'JarakSunga': 'JarakSunga', 'LebarSunga': 'LebarSunga', });
lyr_SungaiBagalaran_83.set('fieldAliases', {'NamaSungai': 'NamaSungai', 'JenisSunga': 'JenisSunga', 'JarakSunga': 'JarakSunga', 'LebarSunga': 'LebarSunga', });
lyr_JlnProvinsi_84.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'JenisJalan': 'JenisJalan', 'LebarJalan': 'LebarJalan', 'JarakJalan': 'JarakJalan', });
lyr_Banjarparakan_85.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', });
lyr_PointPendidikan_86.set('fieldAliases', {'Nama': 'Nama', 'Alamat': 'Alamat', });
lyr_PointTempatMakan_87.set('fieldAliases', {'Nama': 'Nama', 'Alamat': 'Alamat', });
lyr_PointKesehatan_88.set('fieldAliases', {'Nama': 'Nama', 'Alamat': 'Alamat', });
lyr_PointLayananMasyarakat_89.set('fieldAliases', {'Nama': 'Nama', 'Alamat': 'Alamat', });
lyr_PointJasa_90.set('fieldAliases', {'Nama': 'Nama', 'Alamat': 'Alamat', });
lyr_PointSwalayan_91.set('fieldAliases', {'Nama': 'Nama', 'Alamat': 'Alamat', });
lyr_PointPemakaman_92.set('fieldAliases', {'Nama': 'Nama', 'Alamat': 'Alamat', });
lyr_PointHiburan_93.set('fieldAliases', {'Nama': 'Nama', 'Alamat': 'Alamat', });
lyr_PointTempatIbadah_94.set('fieldAliases', {'Nama': 'Nama', 'Alamat': 'Alamat', });
lyr_DesaLosariKEL_DESA_PL_1.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', });
lyr_BuildingMenganti2_2.set('fieldImages', {'fid': '', 'id': '', 'names.primary': '', 'names.common': '', 'names.rules': '', 'sources': '', 'level': '', 'height': '', 'min_height': '', 'is_underground': '', 'num_floors': '', 'num_floors_underground': '', 'min_floor': '', 'subtype': '', 'class': '', 'facade_color': '', 'facade_material': '', 'roof_material': '', 'roof_shape': '', 'roof_direction': '', 'roof_orientation': '', 'roof_color': '', 'roof_height': '', 'has_parts': '', 'version': '', 'theme': '', 'type': '', });
lyr_PointMenganti2_3.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'confidence': 'TextEdit', 'websites': 'List', 'emails': 'List', 'socials': 'TextEdit', 'phones': 'TextEdit', 'brand.wikidata': 'TextEdit', 'brand.names.primary': 'TextEdit', 'brand.names.common': 'KeyValue', 'brand.names.rules': 'KeyValue', 'addresses': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'KeyValue', 'names.rules': 'KeyValue', 'sources': 'TextEdit', 'operating_status': 'TextEdit', 'basic_category': 'TextEdit', 'taxonomy.primary': 'TextEdit', 'taxonomy.hierarchy': 'TextEdit', 'taxonomy.alternates': 'KeyValue', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_DesaMengantiKEL_DESA_PL_4.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'Luas': '', 'Jml Warga': '', });
lyr_LineMenganti2_5.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'KeyValue', 'names.rules': 'List', 'subtype': 'TextEdit', 'class': 'TextEdit', 'subclass': 'TextEdit', 'subclass_rules': 'KeyValue', 'connectors': 'TextEdit', 'road_surface': 'KeyValue', 'road_flags': 'TextEdit', 'rail_flags': 'KeyValue', 'width_rules': 'KeyValue', 'level_rules': 'TextEdit', 'access_restrictions': 'KeyValue', 'speed_limits': 'KeyValue', 'prohibited_transitions': 'KeyValue', 'routes': 'KeyValue', 'destinations': 'KeyValue', 'sources': 'TextEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_BuildingPesawahan_6.set('fieldImages', {'fid': '', 'id': '', 'names.primary': '', 'names.common': '', 'names.rules': '', 'sources': '', 'level': '', 'height': '', 'min_height': '', 'is_underground': '', 'num_floors': '', 'num_floors_underground': '', 'min_floor': '', 'subtype': '', 'class': '', 'facade_color': '', 'facade_material': '', 'roof_material': '', 'roof_shape': '', 'roof_direction': '', 'roof_orientation': '', 'roof_color': '', 'roof_height': '', 'has_parts': '', 'version': '', 'theme': '', 'type': '', });
lyr_PointPesawahan_7.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'confidence': 'TextEdit', 'websites': 'TextEdit', 'emails': 'List', 'socials': 'TextEdit', 'phones': 'TextEdit', 'brand.wikidata': 'TextEdit', 'brand.names.primary': 'TextEdit', 'brand.names.common': 'KeyValue', 'brand.names.rules': 'KeyValue', 'addresses': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'KeyValue', 'names.rules': 'KeyValue', 'sources': 'TextEdit', 'operating_status': 'TextEdit', 'basic_category': 'TextEdit', 'taxonomy.primary': 'TextEdit', 'taxonomy.hierarchy': 'TextEdit', 'taxonomy.alternates': 'KeyValue', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_DesaPesawahanKEL_DESA_PL_8.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'Luas': '', 'Jml Warga': '', });
lyr_LinePesawahan_9.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'KeyValue', 'names.rules': 'KeyValue', 'subtype': 'TextEdit', 'class': 'TextEdit', 'subclass': 'TextEdit', 'subclass_rules': 'KeyValue', 'connectors': 'TextEdit', 'road_surface': 'KeyValue', 'road_flags': 'KeyValue', 'rail_flags': 'KeyValue', 'width_rules': 'KeyValue', 'level_rules': 'KeyValue', 'access_restrictions': 'KeyValue', 'speed_limits': 'KeyValue', 'prohibited_transitions': 'KeyValue', 'routes': 'KeyValue', 'destinations': 'KeyValue', 'sources': 'TextEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_Building_10.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'KeyValue', 'names.rules': 'KeyValue', 'sources': 'TextEdit', 'level': 'Range', 'height': 'TextEdit', 'min_height': 'TextEdit', 'is_underground': 'CheckBox', 'num_floors': 'Range', 'num_floors_underground': 'Range', 'min_floor': 'Range', 'subtype': 'TextEdit', 'class': 'TextEdit', 'facade_color': 'TextEdit', 'facade_material': 'TextEdit', 'roof_material': 'TextEdit', 'roof_shape': 'TextEdit', 'roof_direction': 'TextEdit', 'roof_orientation': 'TextEdit', 'roof_color': 'TextEdit', 'roof_height': 'TextEdit', 'has_parts': 'CheckBox', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_Point_11.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'confidence': 'TextEdit', 'websites': 'List', 'emails': 'List', 'socials': 'TextEdit', 'phones': 'List', 'brand.wikidata': 'TextEdit', 'brand.names.primary': 'TextEdit', 'brand.names.common': 'KeyValue', 'brand.names.rules': 'KeyValue', 'addresses': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'KeyValue', 'names.rules': 'KeyValue', 'sources': 'TextEdit', 'operating_status': 'TextEdit', 'basic_category': 'TextEdit', 'taxonomy.primary': 'TextEdit', 'taxonomy.hierarchy': 'TextEdit', 'taxonomy.alternates': 'KeyValue', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_DesaRawaloKEL_DESA_PL_12.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'Luas': '', 'Jml Warga': '', });
lyr_Line_13.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'names.primary': 'TextEdit', 'names.common': 'KeyValue', 'names.rules': 'TextEdit', 'subtype': 'TextEdit', 'class': 'TextEdit', 'subclass': 'TextEdit', 'subclass_rules': 'KeyValue', 'connectors': 'TextEdit', 'road_surface': 'TextEdit', 'road_flags': 'TextEdit', 'rail_flags': 'KeyValue', 'width_rules': 'KeyValue', 'level_rules': 'TextEdit', 'access_restrictions': 'TextEdit', 'speed_limits': 'TextEdit', 'prohibited_transitions': 'KeyValue', 'routes': 'KeyValue', 'destinations': 'KeyValue', 'sources': 'TextEdit', 'version': 'Range', 'theme': 'TextEdit', 'type': 'TextEdit', });
lyr_DesaSidamulihKEL_DESA_PL_14.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', });
lyr_DesaTambaknegaraKEL_DESA_PL_15.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', });
lyr_BangunanBanjarparakan2026_16.set('fieldImages', {'gpkg_fid': 'TextEdit', 'fid': 'TextEdit', 'id': 'TextEdit', 'subtype': 'TextEdit', 'class': 'TextEdit', 'height': 'TextEdit', 'num_floors': 'TextEdit', 'name': 'TextEdit', 'source': 'TextEdit', 'min_height': 'TextEdit', 'num_floors_underground': 'TextEdit', 'is_underground': 'CheckBox', 'has_parts': 'CheckBox', 'roof_shape': 'TextEdit', 'roof_material': 'TextEdit', 'facade_material': 'TextEdit', 'level': 'TextEdit', });
lyr_DesaSanggremanKEL_DESA_PL_17.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', });
lyr_DesaTiparKEL_DESA_PL_18.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', });
lyr_PolygonBangunan_19.set('fieldImages', {'Nama': 'TextEdit', 'Luas': 'TextEdit', });
lyr_Sawah_20.set('fieldImages', {'Nama': 'TextEdit', 'Luas': 'TextEdit', });
lyr_PolygonRT_21.set('fieldImages', {'Nama': 'TextEdit', 'Luas': 'TextEdit', });
lyr_PolygonRW_22.set('fieldImages', {'Nama': 'TextEdit', 'Luas': 'TextEdit', });
lyr_JlnMekarsari_23.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnBesawi_24.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnTak_25.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnWindu_26.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnGardu_27.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnYouHome_28.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnMi_29.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_KaliTajum_30.set('fieldImages', {'NamaSungai': 'TextEdit', 'LebarSunga': 'TextEdit', 'JarakSunga': 'TextEdit', 'JenisSunga': 'TextEdit', });
lyr_KaliSungkalan_31.set('fieldImages', {'NamaSungai': 'TextEdit', 'JenisSunga': 'TextEdit', 'LebarSunga': 'TextEdit', 'JarakSunga': 'TextEdit', });
lyr_SungaiUngaran_32.set('fieldImages', {'NamaSungai': 'TextEdit', 'JenisSunga': 'TextEdit', 'JarakSunga': 'TextEdit', 'LebarSunga': 'TextEdit', });
lyr_JlnDipoPasir2_33.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnDipoPasir4_34.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnGangDipo1_35.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnDipoPasir3_36.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnGangDipo2_37.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnSawah_38.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnSawah2_39.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnGangGlinggang_40.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnGangCilik_41.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnGangKotak_42.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnGangGlinggang_43.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnGangGlinggang3_44.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnGangPondok_45.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnGangAlfalah_46.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnGangBuntu_47.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnGangPT_48.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnSungai_49.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnPerumahan_50.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'LebarJalan': 'TextEdit', 'JarakJalan': 'TextEdit', });
lyr_JlnMTS_51.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnDipoPasirGangBuntu_52.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnGangDipo5_53.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnDipoSungai_54.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnDusun_55.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnGrombol_56.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnSari_57.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnSerayu_58.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', });
lyr_JlnGangWangkal_59.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'LebarJalan': 'TextEdit', 'JarakJalan': 'TextEdit', });
lyr_JlnGangKedung_60.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnDipoPasir1Lnjt_61.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnDipoPasir1_62.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnKedungwangkal2_63.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnKedungwangkal_64.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnNakula2_65.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnNakuladnJlnKedungwangkal_66.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnGang1_67.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnGangBimba_68.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnGang2_69.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnGang3_70.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnGlinggang_71.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnGangSunanPapaq_72.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnSunanPapaq2_73.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnSunanPapaq_74.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnGang_75.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnNakula_76.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'LebarJalan': 'TextEdit', 'JarakJalan': 'TextEdit', });
lyr_JlnKecamatan1_77.set('fieldImages', {'NamakJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnRumah_78.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnPesawahan_79.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_JlnBanjarparakanTipar_80.set('fieldImages', {'id': 'TextEdit', 'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', 'LebarJalan': 'TextEdit', });
lyr_SungaiGlinggang_81.set('fieldImages', {'NamaSungai': 'TextEdit', 'JenisSunga': 'TextEdit', 'JarakSunga': 'TextEdit', 'LebarSunga': 'TextEdit', });
lyr_KaliPucuk_82.set('fieldImages', {'NamaSungai': 'TextEdit', 'JenisSunga': 'TextEdit', 'JarakSunga': 'TextEdit', 'LebarSunga': 'TextEdit', });
lyr_SungaiBagalaran_83.set('fieldImages', {'NamaSungai': 'TextEdit', 'JenisSunga': 'TextEdit', 'JarakSunga': 'TextEdit', 'LebarSunga': 'TextEdit', });
lyr_JlnProvinsi_84.set('fieldImages', {'NamaJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'LebarJalan': 'TextEdit', 'JarakJalan': 'TextEdit', });
lyr_Banjarparakan_85.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', });
lyr_PointPendidikan_86.set('fieldImages', {'Nama': 'TextEdit', 'Alamat': 'TextEdit', });
lyr_PointTempatMakan_87.set('fieldImages', {'Nama': 'TextEdit', 'Alamat': 'TextEdit', });
lyr_PointKesehatan_88.set('fieldImages', {'Nama': 'TextEdit', 'Alamat': 'TextEdit', });
lyr_PointLayananMasyarakat_89.set('fieldImages', {'Nama': 'TextEdit', 'Alamat': 'TextEdit', });
lyr_PointJasa_90.set('fieldImages', {'Nama': 'TextEdit', 'Alamat': 'TextEdit', });
lyr_PointSwalayan_91.set('fieldImages', {'Nama': 'TextEdit', 'Alamat': 'TextEdit', });
lyr_PointPemakaman_92.set('fieldImages', {'Nama': 'TextEdit', 'Alamat': 'TextEdit', });
lyr_PointHiburan_93.set('fieldImages', {'Nama': 'TextEdit', 'Alamat': 'TextEdit', });
lyr_PointTempatIbadah_94.set('fieldImages', {'Nama': 'TextEdit', 'Alamat': 'TextEdit', });
lyr_DesaLosariKEL_DESA_PL_1.set('fieldLabels', {'fid': 'no label', 'ori_name': 'no label', 'kode_kec': 'no label', 'kode_kd': 'no label', 'kode_kk': 'no label', 'kode_pro': 'no label', 'tipe_kd': 'no label', 'kecamata': 'no label', 'kel_desa': 'no label', 'kab_kota': 'no label', 'provinsi': 'no label', 'jenis_kd': 'no label', 'nama': 'no label', 'label': 'no label', });
lyr_BuildingMenganti2_2.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'names.primary': 'no label', 'names.common': 'no label', 'names.rules': 'no label', 'sources': 'no label', 'level': 'no label', 'height': 'no label', 'min_height': 'no label', 'is_underground': 'no label', 'num_floors': 'no label', 'num_floors_underground': 'no label', 'min_floor': 'no label', 'subtype': 'no label', 'class': 'no label', 'facade_color': 'no label', 'facade_material': 'no label', 'roof_material': 'no label', 'roof_shape': 'no label', 'roof_direction': 'no label', 'roof_orientation': 'no label', 'roof_color': 'no label', 'roof_height': 'no label', 'has_parts': 'no label', 'version': 'no label', 'theme': 'no label', 'type': 'no label', });
lyr_PointMenganti2_3.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'confidence': 'no label', 'websites': 'no label', 'emails': 'no label', 'socials': 'no label', 'phones': 'no label', 'brand.wikidata': 'no label', 'brand.names.primary': 'no label', 'brand.names.common': 'no label', 'brand.names.rules': 'no label', 'addresses': 'no label', 'names.primary': 'no label', 'names.common': 'no label', 'names.rules': 'no label', 'sources': 'no label', 'operating_status': 'no label', 'basic_category': 'no label', 'taxonomy.primary': 'no label', 'taxonomy.hierarchy': 'no label', 'taxonomy.alternates': 'no label', 'version': 'no label', 'theme': 'no label', 'type': 'no label', });
lyr_DesaMengantiKEL_DESA_PL_4.set('fieldLabels', {'fid': 'no label', 'ori_name': 'no label', 'kode_kec': 'no label', 'kode_kd': 'no label', 'kode_kk': 'no label', 'kode_pro': 'no label', 'tipe_kd': 'no label', 'kecamata': 'no label', 'kel_desa': 'no label', 'kab_kota': 'no label', 'provinsi': 'no label', 'jenis_kd': 'no label', 'nama': 'no label', 'label': 'no label', 'Luas': 'no label', 'Jml Warga': 'no label', });
lyr_LineMenganti2_5.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'names.primary': 'no label', 'names.common': 'no label', 'names.rules': 'no label', 'subtype': 'no label', 'class': 'no label', 'subclass': 'no label', 'subclass_rules': 'no label', 'connectors': 'no label', 'road_surface': 'no label', 'road_flags': 'no label', 'rail_flags': 'no label', 'width_rules': 'no label', 'level_rules': 'no label', 'access_restrictions': 'no label', 'speed_limits': 'no label', 'prohibited_transitions': 'no label', 'routes': 'no label', 'destinations': 'no label', 'sources': 'no label', 'version': 'no label', 'theme': 'no label', 'type': 'no label', });
lyr_BuildingPesawahan_6.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'names.primary': 'no label', 'names.common': 'no label', 'names.rules': 'no label', 'sources': 'no label', 'level': 'no label', 'height': 'no label', 'min_height': 'no label', 'is_underground': 'no label', 'num_floors': 'no label', 'num_floors_underground': 'no label', 'min_floor': 'no label', 'subtype': 'no label', 'class': 'no label', 'facade_color': 'no label', 'facade_material': 'no label', 'roof_material': 'no label', 'roof_shape': 'no label', 'roof_direction': 'no label', 'roof_orientation': 'no label', 'roof_color': 'no label', 'roof_height': 'no label', 'has_parts': 'no label', 'version': 'no label', 'theme': 'no label', 'type': 'no label', });
lyr_PointPesawahan_7.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'confidence': 'no label', 'websites': 'no label', 'emails': 'no label', 'socials': 'no label', 'phones': 'no label', 'brand.wikidata': 'no label', 'brand.names.primary': 'no label', 'brand.names.common': 'no label', 'brand.names.rules': 'no label', 'addresses': 'no label', 'names.primary': 'no label', 'names.common': 'no label', 'names.rules': 'no label', 'sources': 'no label', 'operating_status': 'no label', 'basic_category': 'no label', 'taxonomy.primary': 'no label', 'taxonomy.hierarchy': 'no label', 'taxonomy.alternates': 'no label', 'version': 'no label', 'theme': 'no label', 'type': 'no label', });
lyr_DesaPesawahanKEL_DESA_PL_8.set('fieldLabels', {'fid': 'no label', 'ori_name': 'no label', 'kode_kec': 'no label', 'kode_kd': 'no label', 'kode_kk': 'no label', 'kode_pro': 'no label', 'tipe_kd': 'no label', 'kecamata': 'no label', 'kel_desa': 'no label', 'kab_kota': 'no label', 'provinsi': 'no label', 'jenis_kd': 'no label', 'nama': 'no label', 'label': 'no label', 'Luas': 'no label', 'Jml Warga': 'no label', });
lyr_LinePesawahan_9.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'names.primary': 'no label', 'names.common': 'no label', 'names.rules': 'no label', 'subtype': 'no label', 'class': 'no label', 'subclass': 'no label', 'subclass_rules': 'no label', 'connectors': 'no label', 'road_surface': 'no label', 'road_flags': 'no label', 'rail_flags': 'no label', 'width_rules': 'no label', 'level_rules': 'no label', 'access_restrictions': 'no label', 'speed_limits': 'no label', 'prohibited_transitions': 'no label', 'routes': 'no label', 'destinations': 'no label', 'sources': 'no label', 'version': 'no label', 'theme': 'no label', 'type': 'no label', });
lyr_Building_10.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'names.primary': 'no label', 'names.common': 'no label', 'names.rules': 'no label', 'sources': 'no label', 'level': 'no label', 'height': 'no label', 'min_height': 'no label', 'is_underground': 'no label', 'num_floors': 'no label', 'num_floors_underground': 'no label', 'min_floor': 'no label', 'subtype': 'no label', 'class': 'no label', 'facade_color': 'no label', 'facade_material': 'no label', 'roof_material': 'no label', 'roof_shape': 'no label', 'roof_direction': 'no label', 'roof_orientation': 'no label', 'roof_color': 'no label', 'roof_height': 'no label', 'has_parts': 'no label', 'version': 'no label', 'theme': 'no label', 'type': 'no label', });
lyr_Point_11.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'confidence': 'no label', 'websites': 'no label', 'emails': 'no label', 'socials': 'no label', 'phones': 'no label', 'brand.wikidata': 'no label', 'brand.names.primary': 'no label', 'brand.names.common': 'no label', 'brand.names.rules': 'no label', 'addresses': 'no label', 'names.primary': 'no label', 'names.common': 'no label', 'names.rules': 'no label', 'sources': 'no label', 'operating_status': 'no label', 'basic_category': 'no label', 'taxonomy.primary': 'no label', 'taxonomy.hierarchy': 'no label', 'taxonomy.alternates': 'no label', 'version': 'no label', 'theme': 'no label', 'type': 'no label', });
lyr_DesaRawaloKEL_DESA_PL_12.set('fieldLabels', {'fid': 'no label', 'ori_name': 'no label', 'kode_kec': 'no label', 'kode_kd': 'no label', 'kode_kk': 'no label', 'kode_pro': 'no label', 'tipe_kd': 'no label', 'kecamata': 'no label', 'kel_desa': 'no label', 'kab_kota': 'no label', 'provinsi': 'no label', 'jenis_kd': 'no label', 'nama': 'no label', 'label': 'no label', 'Luas': 'no label', 'Jml Warga': 'no label', });
lyr_Line_13.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'names.primary': 'no label', 'names.common': 'no label', 'names.rules': 'no label', 'subtype': 'no label', 'class': 'no label', 'subclass': 'no label', 'subclass_rules': 'no label', 'connectors': 'no label', 'road_surface': 'no label', 'road_flags': 'no label', 'rail_flags': 'no label', 'width_rules': 'no label', 'level_rules': 'no label', 'access_restrictions': 'no label', 'speed_limits': 'no label', 'prohibited_transitions': 'no label', 'routes': 'no label', 'destinations': 'no label', 'sources': 'no label', 'version': 'no label', 'theme': 'no label', 'type': 'no label', });
lyr_DesaSidamulihKEL_DESA_PL_14.set('fieldLabels', {'fid': 'no label', 'ori_name': 'no label', 'kode_kec': 'no label', 'kode_kd': 'no label', 'kode_kk': 'no label', 'kode_pro': 'no label', 'tipe_kd': 'no label', 'kecamata': 'no label', 'kel_desa': 'no label', 'kab_kota': 'no label', 'provinsi': 'no label', 'jenis_kd': 'no label', 'nama': 'no label', 'label': 'no label', });
lyr_DesaTambaknegaraKEL_DESA_PL_15.set('fieldLabels', {'fid': 'no label', 'ori_name': 'no label', 'kode_kec': 'no label', 'kode_kd': 'no label', 'kode_kk': 'no label', 'kode_pro': 'no label', 'tipe_kd': 'no label', 'kecamata': 'no label', 'kel_desa': 'no label', 'kab_kota': 'no label', 'provinsi': 'no label', 'jenis_kd': 'no label', 'nama': 'no label', 'label': 'no label', });
lyr_BangunanBanjarparakan2026_16.set('fieldLabels', {'gpkg_fid': 'no label', 'fid': 'no label', 'id': 'no label', 'subtype': 'no label', 'class': 'no label', 'height': 'no label', 'num_floors': 'no label', 'name': 'no label', 'source': 'no label', 'min_height': 'no label', 'num_floors_underground': 'no label', 'is_underground': 'no label', 'has_parts': 'no label', 'roof_shape': 'no label', 'roof_material': 'no label', 'facade_material': 'no label', 'level': 'no label', });
lyr_DesaSanggremanKEL_DESA_PL_17.set('fieldLabels', {'fid': 'no label', 'ori_name': 'no label', 'kode_kec': 'no label', 'kode_kd': 'no label', 'kode_kk': 'no label', 'kode_pro': 'no label', 'tipe_kd': 'no label', 'kecamata': 'no label', 'kel_desa': 'no label', 'kab_kota': 'no label', 'provinsi': 'no label', 'jenis_kd': 'no label', 'nama': 'no label', 'label': 'no label', });
lyr_DesaTiparKEL_DESA_PL_18.set('fieldLabels', {'fid': 'no label', 'ori_name': 'no label', 'kode_kec': 'no label', 'kode_kd': 'no label', 'kode_kk': 'no label', 'kode_pro': 'no label', 'tipe_kd': 'no label', 'kecamata': 'no label', 'kel_desa': 'no label', 'kab_kota': 'no label', 'provinsi': 'no label', 'jenis_kd': 'no label', 'nama': 'no label', 'label': 'no label', });
lyr_PolygonBangunan_19.set('fieldLabels', {'Nama': 'no label', 'Luas': 'no label', });
lyr_Sawah_20.set('fieldLabels', {'Nama': 'no label', 'Luas': 'no label', });
lyr_PolygonRT_21.set('fieldLabels', {'Nama': 'no label', 'Luas': 'no label', });
lyr_PolygonRW_22.set('fieldLabels', {'Nama': 'no label', 'Luas': 'no label', });
lyr_JlnMekarsari_23.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnBesawi_24.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnTak_25.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnWindu_26.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnGardu_27.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnYouHome_28.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnMi_29.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_KaliTajum_30.set('fieldLabels', {'NamaSungai': 'no label', 'LebarSunga': 'no label', 'JarakSunga': 'no label', 'JenisSunga': 'no label', });
lyr_KaliSungkalan_31.set('fieldLabels', {'NamaSungai': 'no label', 'JenisSunga': 'no label', 'LebarSunga': 'no label', 'JarakSunga': 'no label', });
lyr_SungaiUngaran_32.set('fieldLabels', {'NamaSungai': 'no label', 'JenisSunga': 'no label', 'JarakSunga': 'no label', 'LebarSunga': 'no label', });
lyr_JlnDipoPasir2_33.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnDipoPasir4_34.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnGangDipo1_35.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnDipoPasir3_36.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnGangDipo2_37.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnSawah_38.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnSawah2_39.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnGangGlinggang_40.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnGangCilik_41.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnGangKotak_42.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnGangGlinggang_43.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnGangGlinggang3_44.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnGangPondok_45.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnGangAlfalah_46.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnGangBuntu_47.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnGangPT_48.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnSungai_49.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnPerumahan_50.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'LebarJalan': 'no label', 'JarakJalan': 'no label', });
lyr_JlnMTS_51.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnDipoPasirGangBuntu_52.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnGangDipo5_53.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnDipoSungai_54.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnDusun_55.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnGrombol_56.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnSari_57.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnSerayu_58.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', });
lyr_JlnGangWangkal_59.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'LebarJalan': 'no label', 'JarakJalan': 'no label', });
lyr_JlnGangKedung_60.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnDipoPasir1Lnjt_61.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnDipoPasir1_62.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnKedungwangkal2_63.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnKedungwangkal_64.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnNakula2_65.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnNakuladnJlnKedungwangkal_66.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnGang1_67.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnGangBimba_68.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnGang2_69.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnGang3_70.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnGlinggang_71.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnGangSunanPapaq_72.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnSunanPapaq2_73.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnSunanPapaq_74.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnGang_75.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnNakula_76.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'LebarJalan': 'no label', 'JarakJalan': 'no label', });
lyr_JlnKecamatan1_77.set('fieldLabels', {'NamakJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnRumah_78.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnPesawahan_79.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_JlnBanjarparakanTipar_80.set('fieldLabels', {'id': 'no label', 'NamaJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', 'LebarJalan': 'no label', });
lyr_SungaiGlinggang_81.set('fieldLabels', {'NamaSungai': 'no label', 'JenisSunga': 'no label', 'JarakSunga': 'no label', 'LebarSunga': 'no label', });
lyr_KaliPucuk_82.set('fieldLabels', {'NamaSungai': 'no label', 'JenisSunga': 'no label', 'JarakSunga': 'no label', 'LebarSunga': 'no label', });
lyr_SungaiBagalaran_83.set('fieldLabels', {'NamaSungai': 'no label', 'JenisSunga': 'no label', 'JarakSunga': 'no label', 'LebarSunga': 'no label', });
lyr_JlnProvinsi_84.set('fieldLabels', {'NamaJalan': 'no label', 'JenisJalan': 'no label', 'LebarJalan': 'no label', 'JarakJalan': 'no label', });
lyr_Banjarparakan_85.set('fieldLabels', {'fid': 'no label', 'ori_name': 'no label', 'kode_kec': 'no label', 'kode_kd': 'no label', 'kode_kk': 'no label', 'kode_pro': 'no label', 'tipe_kd': 'no label', 'kecamata': 'no label', 'kel_desa': 'no label', 'kab_kota': 'no label', 'provinsi': 'no label', 'jenis_kd': 'no label', 'nama': 'no label', 'label': 'no label', });
lyr_PointPendidikan_86.set('fieldLabels', {'Nama': 'no label', 'Alamat': 'no label', });
lyr_PointTempatMakan_87.set('fieldLabels', {'Nama': 'no label', 'Alamat': 'no label', });
lyr_PointKesehatan_88.set('fieldLabels', {'Nama': 'no label', 'Alamat': 'no label', });
lyr_PointLayananMasyarakat_89.set('fieldLabels', {'Nama': 'no label', 'Alamat': 'no label', });
lyr_PointJasa_90.set('fieldLabels', {'Nama': 'no label', 'Alamat': 'no label', });
lyr_PointSwalayan_91.set('fieldLabels', {'Nama': 'no label', 'Alamat': 'no label', });
lyr_PointPemakaman_92.set('fieldLabels', {'Nama': 'no label', 'Alamat': 'no label', });
lyr_PointHiburan_93.set('fieldLabels', {'Nama': 'no label', 'Alamat': 'no label', });
lyr_PointTempatIbadah_94.set('fieldLabels', {'Nama': 'no label', 'Alamat': 'no label', });
lyr_PointTempatIbadah_94.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});