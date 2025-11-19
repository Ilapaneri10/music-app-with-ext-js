Ext.define('MusicApp.model.Album', {
    extend: 'Ext.data.Model',

    fields: [
        { name: 'artist', type: 'string' },
        { name: 'title', type: 'string' },
        { name: 'year', type: 'int' },
		{ name: 'coverUrl', type: 'string' }
    ]
});