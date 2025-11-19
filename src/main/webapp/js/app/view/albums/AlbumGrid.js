Ext.define('MusicApp.view.albums.AlbumGrid', {
    extend: 'Ext.grid.Panel',
    xtype: 'albumgrid',

    requires: [
        'MusicApp.view.albums.AlbumGridController',
		'MusicApp.AuthManager' // Require the controller
    ],

    controller: 'albumgrid', // Attach the controller

    title: 'Music Albums',
    // Removed cls: 'funky-grid',

    store: {
        type: 'albums'
    },
	store: {
		type: 'albums',
	        model: 'MusicApp.model.Album',
	        autoLoad: true,
	        proxy: {
	            type: 'ajax',
	            url: '/musicapp/api/songs',
	            reader: {
	                type: 'json'
	            }
	        }
	    },
	layout: 'fit',
	

    columns: [ {
        text: 'Artist',
        dataIndex: 'artist',
        flex: 1
    }, {
        text: 'Title',
        dataIndex: 'title',
        flex: 1
    }, {
        text: 'Year',
        dataIndex: 'year',
		width: 80
    }]

	
});