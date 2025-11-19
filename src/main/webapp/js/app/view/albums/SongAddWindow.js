Ext.define('MusicApp.view.albums.SongAddWindow', {
    extend: 'Ext.window.Window',
    xtype: 'songaddwindow',

    requires: [
        'MusicApp.view.albums.SongAddWindowController',
        'Ext.form.Panel',
        'MusicApp.model.Song' // Make sure the Song model is loaded
    ],

    controller: 'songaddwindow',
    referenceHolder: true,

    title: 'Add New Song',
    closable: true,
    resizable: false,
    autoShow: true,
    modal: true,
    centered: true,
    layout: 'fit',
    width: 450,

    items: [{
        xtype: 'form',
        reference: 'addSongForm',
        bodyPadding: 20,
        items: [{
            xtype: 'textfield',
            name: 'title',
            fieldLabel: 'Title',
            allowBlank: false,
            anchor: '100%'
        }, {
            xtype: 'textfield',
            name: 'artist',
            fieldLabel: 'Artist',
            allowBlank: false,
            anchor: '100%'
        }			, {
			xtype: 'numberfield',
			name: 'year',
			fieldLabel: 'Year',
			allowBlank: true, // Making it optional
			minValue: 1900,
			maxValue: new Date().getFullYear(), // Can't be in the future
			anchor: '100%'
		}]
    }],

    buttons: [{
        text: 'Cancel',
        handler: 'onCancelClick'
    }, {
        text: 'Save',
        formBind: true,
        handler: 'onSaveClick'
    }]
});