Ext.define('MusicApp.view.albums.AlbumGrid', {
    extend: 'Ext.grid.Panel',
    xtype: 'albumgrid',

    requires: [
        'MusicApp.view.albums.AlbumGridController' // Require the controller
    ],

    controller: 'albumgrid', // Attach the controller

    title: 'Music Albums',
    // Removed cls: 'funky-grid',

    store: {
        type: 'albums'
    },
	layout: 'fit',
	

    columns: [
		
		{
        // cover image column
        text: '',
        dataIndex: 'coverUrl',
		width: 140,
        // renderer returns an img tag sized to 120x120 with object-fit cover
        renderer: function(value) {
            var src = value || 'js/app/resources/albumIcon.png';
            // if src is a relative path (doesn't start with http(s):// or /),
            // resolve it against the current app context so it loads correctly.
            if (!/^([a-z]+:)?\/\//i.test(src) && src.charAt(0) !== '/') {
                var base = window.location.pathname.replace(/\/[^\/]*$/, '');
                // ensure base isn't empty and always has leading slash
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
    }, {
        text: 'Artist',
        dataIndex: 'artist',
        flex: 1
    }, {
        text: 'Title',
        dataIndex: 'title',
        flex: 1
    }, {
        text: 'Year',
        dataIndex: 'year'
    }],

    dockedItems: [{
        xtype: 'toolbar',
        dock: 'top',
        items: [{
            xtype: 'textfield',
			reference: 'searchfield',
            emptyText: 'Search...',
            listeners: {
                change: 'onSearchChange' // Call controller method on change
            }
        }]
    }]
});