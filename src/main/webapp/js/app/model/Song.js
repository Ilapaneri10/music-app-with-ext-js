Ext.define('MusicApp.model.Song', {
    extend: 'Ext.data.Model',

    idProperty: 'id',

    fields: [
        { name: 'id', type: 'int' },
        { name: 'title', type: 'string' },
        { name: 'artist', type: 'string' },
        { name: 'year', type: 'int' },
        { 
            name: 'coverUrl', 
            type: 'string',
            defaultValue: 'js/app/resources/albumIcon.png' // Default icon
        }
    ],

    proxy: {
        type: 'ajax',
		api: {
            read: '/musicapp/api/songs',
            create: '/musicapp/api/songs',
            update: '/musicapp/api/songs',
            destroy: '/musicapp/api/songs'
        },
        writer: {
            type: 'json',
            writeAllFields: true
        }
    }
});
