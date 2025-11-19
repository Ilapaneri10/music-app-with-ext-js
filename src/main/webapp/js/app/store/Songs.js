Ext.define('MusicApp.store.Songs', {
    extend: 'Ext.data.Store',
    alias: 'store.songs',
    model: 'MusicApp.model.Song',

    proxy: {
        type: 'ajax',
        url: '/musicapp/api/songs',
        reader: {
            type: 'json'
        }
    },
    autoLoad: true
});
