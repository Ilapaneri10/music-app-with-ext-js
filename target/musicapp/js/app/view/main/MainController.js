Ext.define('MusicApp.view.main.MainController', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.main',

    // This will hold a reference to our grid
    albumGrid: null,

    init: function() {
        this.callParent(arguments);
        this.getView().on('afterrender', this.onViewReady, this);
    },

    onViewReady: function() {
        // Find the grid and store it on the controller
        this.albumGrid = this.lookupReference('albumgrid');
        var searchField = this.lookupReference('searchfield');

        if (this.albumGrid && searchField) {
            searchField.on({
                change: this.onSearch,
                scope: this,
                buffer: 300
            });
        }
    },

    onSearch: function(field, newValue) {
        if (!this.albumGrid) {
            return;
        }

        var store = this.albumGrid.getStore();
        
        store.clearFilter();

        if (newValue) {
            var matcher = new RegExp(Ext.String.escapeRegex(newValue), "i");
            store.filterBy(function(record) {
                return matcher.test(record.get('artist')) ||
                       matcher.test(record.get('title'));
            });
        }
    }
});
