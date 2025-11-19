Ext.define('MusicApp.view.albums.AlbumGridController', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.albumgrid',

    onSearchChange: function(field, newValue) {
        var store = this.getView().getStore();
        if (newValue) {
            store.filter({
                property: 'title', // Filter by title for now
                value: newValue,
                anyMatch: true, // Match if any part of the title contains the value
                caseSensitive: false
            });
        } else {
            store.clearFilter();
        }
    }
});
