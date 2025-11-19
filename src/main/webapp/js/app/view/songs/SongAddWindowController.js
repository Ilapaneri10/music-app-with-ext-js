Ext.define('MusicApp.view.songs.SongAddWindowController', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.songaddwindow',

    requires: [
        'MusicApp.model.Song'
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

        var newSong = Ext.create('MusicApp.model.Song', {
            title: values.title,
            artist: values.artist,
            year: values.year
        });

        newSong.save({
            success: function(record, operation) {
                view.setLoading(false);
                Ext.Msg.alert('Success', 'Song added successfully.');
                Ext.GlobalEvents.fireEvent('songadded');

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
                        
                    }
                }
                Ext.Msg.alert('Error', message);
            }
        });
    }
});
