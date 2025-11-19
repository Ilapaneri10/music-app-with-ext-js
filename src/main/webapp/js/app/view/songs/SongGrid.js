Ext.define('MusicApp.view.songs.SongGrid', {
    extend: 'Ext.grid.Panel',
    xtype: 'songgrid',
    referenceHolder: true,

    requires: [
        'MusicApp.view.songs.SongGridController',
        'MusicApp.store.Songs',
        'MusicApp.AuthManager'
    ],

    controller: 'songgrid',

    store: {
        type: 'songs'
    },

    selModel: {
        type: 'checkboxmodel'
    },

    columns: [
        {
            text: '',
            dataIndex: 'coverUrl',
            width: 140,
            renderer: function(value) {
                var src = value || 'js/app/resources/albumIcon.png';
                if (!/^([a-z]+:)?\/\//i.test(src) && src.charAt(0) !== '/') {
                    var base = window.location.pathname.replace(/\/[^\/]*$/, '');
                    if (!base) { base = ''; }
                    src = base + '/' + src;
                }
                var safe = Ext.String.htmlEncode(src);
                return '<div style="width:80px;height:80px;display:flex;align-items:center;justify-content:center;">'
                     + '<img src="' + safe + '" '
                     + 'style="width:80px;height:80px;object-fit:cover;border-radius:6px;" '
                     + 'onerror="this.src=\'https://via.placeholder.com/80x80?text=No+Image\'"/>'
                     + '</div>';
            }
        },
        { text: 'Title', dataIndex: 'title', flex: 1 },
        { text: 'Artist', dataIndex: 'artist', flex: 1 },
        { text: 'Year', dataIndex: 'year', width: 80 }
    ],

    dockedItems: [{
        xtype: 'toolbar',
        dock: 'top',
        items: [{
            xtype: 'textfield',
            reference: 'searchfield',
            emptyText: 'Search...',
            listeners: {
                change: 'onSearchChange'
            }
        }, {
            text: 'Add Song',
            iconCls: 'x-fa fa-plus',
            handler: 'onAddSongClick'
        }, {
            text: 'Edit Song',
            iconCls: 'x-fa fa-pencil',
            handler: 'onEditSongClick',
            reference: 'editSongButton',
            disabled: true
        }, {
            text: 'Delete Song',
            iconCls: 'x-fa fa-trash',
            handler: 'onDeleteSongClick',
            reference: 'deleteSongButton',
            disabled: true
        }]
    }],

    listeners: {
        selectionchange: function(selModel, selected) {
            this.lookupReference('editSongButton').setDisabled(selected.length !== 1);
            this.lookupReference('deleteSongButton').setDisabled(selected.length === 0);
        }
    }
});
