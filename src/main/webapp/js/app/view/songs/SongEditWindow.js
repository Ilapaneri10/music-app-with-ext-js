Ext.define('MusicApp.view.songs.SongEditWindow', {
    extend: 'Ext.window.Window',
    xtype: 'songeditwindow',

    requires: [
        'MusicApp.view.songs.SongEditWindowController',
        'Ext.form.Panel'
    ],

    controller: 'songeditwindow',
    referenceHolder: true,

    title: 'Edit Song',
    closable: true,
    resizable: false,
    modal: true,
    centered: true,
    layout: 'fit',
    width: 450,

    config: {
        record: null 
    },

    initComponent: function() {
        var me = this;
        me.callParent(arguments);

        if (me.getRecord()) {
            me.down('form').loadRecord(me.getRecord());
        }
    },

    items: [{
        xtype: 'form',
        reference: 'editSongForm',
        bodyPadding: 20,
        items: [{
            xtype: 'textfield',
            name: 'title',
            fieldLabel: 'Title',
            allowBlank: false
        }, {
            xtype: 'textfield',
            name: 'artist',
            fieldLabel: 'Artist',
            allowBlank: false
        }, {
            xtype: 'numberfield',
            name: 'year',
            fieldLabel: 'Year',
            allowBlank: true,
            minValue: 1900,
            maxValue: new Date().getFullYear()
        }]
    }],

    buttons: [{
        text: 'Cancel',
        handler: 'onCancelClick'
    }, {
        text: 'Save Changes',
        formBind: true,
        handler: 'onSaveClick'
    }]
});
