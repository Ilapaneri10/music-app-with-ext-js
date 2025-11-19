Ext.define('MusicApp.store.Users', {
    extend: 'Ext.data.Store',
    alias: 'store.users',

    model: 'MusicApp.model.User',

    proxy: {
        type: 'ajax',
        url: '/musicapp/api/admin/users',
        reader: {
            type: 'json',
            rootProperty: 'data' 
        }
    },
    autoLoad: true 
});
