Ext.define('MusicApp.view.songs.SongGridController', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.songgrid',

    requires: [
        'MusicApp.view.songs.SongAddWindow',
        'MusicApp.view.songs.SongEditWindow'
    ],

    init: function() {
        Ext.GlobalEvents.on('songadded', this.onSongAdded, this);
    },

    onSongAdded: function() {
        this.getView().getStore().load();
    },

    onSearchChange: function(field, newValue) {
        var store = this.getView().getStore();
        var searchString = newValue.toLowerCase();

        if (searchString) {
            store.filterBy(function(record) {
                var title = record.get('title').toLowerCase();
                var artist = record.get('artist').toLowerCase();
                return title.includes(searchString) || artist.includes(searchString);
            });
        } else {
            store.clearFilter();
        }
    },

    onAddSongClick: function() {
        Ext.create('MusicApp.view.songs.SongAddWindow');
    },

    onEditSongClick: function() {
        var grid = this.getView();
        var record = grid.getSelectionModel().getSelection()[0];
        Ext.create('MusicApp.view.songs.SongEditWindow', {
            record: record 
        }).show();
    },

    onDeleteSongClick: function() {
        var grid = this.getView();
        var selection = grid.getSelectionModel().getSelection();

        if (selection.length > 0) {
            var songTitles = selection.map(function(record) {
                return record.get('title');
            }).join(', ');

            var songIds = selection.map(function(record) {
                return record.get('id');
            });

            Ext.Msg.confirm('Delete Songs', 'Are you sure you want to delete the following songs: ' + songTitles + '?',
                function(choice) {
                    if (choice === 'yes') {
                        Ext.Ajax.request({
                            url: '/musicapp/api/songs/delete-batch',
                            method: 'POST',
                            jsonData: songIds,
                            success: function() {
                                Ext.Msg.alert('Success', 'Songs deleted successfully.');
                                grid.getStore().load();
                            },
                            failure: function() {
                                Ext.Msg.alert('Error', 'Could not delete songs.');
                            }
                        });
                    }
                }
            );
        }
    },

    destroy: function() {
        Ext.GlobalEvents.un('songadded', this.onSongAdded, this);
        this.callParent(arguments);
    }
});
