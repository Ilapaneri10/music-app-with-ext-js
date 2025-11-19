Ext.define('MusicApp.model.User', {
    extend: 'Ext.data.Model',

    idProperty: 'id',

    fields: [
        { name: 'id', type: 'int' },
        { name: 'username', type: 'string' },
        { name: 'role', type: 'string' }
    ],

    proxy: {
        type: 'ajax',
        // Define a base URL for the proxy. Ext JS will append the ID for update/destroy.
        url: '/musicapp/api/admin/users', 
        api: {
            read: '/musicapp/api/admin/users',
            create: '/musicapp/api/admin/users',
            update: '/musicapp/api/admin/users/{id}' // Explicitly define update URL with ID placeholder
        },
        reader: {
            type: 'json',
            rootProperty: 'data' // Adjust if your backend wraps the response
        },
        writer: {
            type: 'json',
            writeAllFields: false // Only send updated fields
        }
    }
});
