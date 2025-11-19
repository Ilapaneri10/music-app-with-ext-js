Ext.define('MusicApp.view.songs.SongEditWindowController', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.songeditwindow',

    onCancelClick: function() {
        this.getView().close();
    },

    onSaveClick: function() {
        var me = this;
        var view = me.getView();
        var form = me.lookupReference('editSongForm');
        var values = form.getValues();
        var record = view.getRecord();

        if (!form.isValid()) {
            return;
        }

        view.setLoading('Saving...');

        record.set(values); 

        record.save({
            success: function() {
                view.setLoading(false);
                Ext.Msg.alert('Success', 'Song updated successfully.');
                Ext.GlobalEvents.fireEvent('songadded'); 
                view.close();
            },
            failure: function() {
                view.setLoading(false);
                Ext.Msg.alert('Error', 'Could not update song.');
            }
        });
    }
});
