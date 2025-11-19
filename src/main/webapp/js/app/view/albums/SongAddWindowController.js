Ext.define('MusicApp.view.albums.SongAddWindowController', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.songaddwindow',

    requires: [
        'MusicApp.model.Song' // Explicitly require the Song model
    ],

    onCancelClick: function() {
        this.getView().close();
    },

    onSaveClick: function() {
        var me = this;
        var view = me.getView();
        var form = me.lookupReference('addSongForm');
        var values = form.getValues();

        if (!form.isValid()) {
            return;
        }

        view.setLoading('Saving...');

        // Create a new Song model instance
        var newSong = Ext.create('MusicApp.model.Song', {
            title: values.title,
            artist: values.artist,
            year: values.year
        });

        // Call the create API endpoint defined in the Song model's proxy
        newSong.save({
            success: function(record, operation) {
                view.setLoading(false);
                Ext.Msg.alert('Success', 'Song added successfully.');
                // Refresh the AlbumGrid store (assuming that's where songs are displayed)
                Ext.ComponentQuery.query('albumgrid')[0].getStore().load();
                view.close();
            },
            failure: function(record, operation) {
                view.setLoading(false);
                var response = operation.getError().response;
                var message = 'Could not add song.';
                if (response && response.responseText) {
                    try {
                        var result = Ext.decode(response.responseText, true);
                        message = result.message || message;
                    } catch (e) {
                        // If responseText is not valid JSON, use default message
                    }
                }
                Ext.Msg.alert('Error', message);
            }
        });
    }
});
