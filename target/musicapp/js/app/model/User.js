Ext.define('MusicApp.model.User', {
    extend: 'Ext.data.Model',

    fields: [
        { name: 'id', type: 'int' },
        { name: 'username', type: 'string' },
        { name: 'role', type: 'string' },
        { name: 'securityQuestion', type: 'string' },
        { name: 'securityAnswer', type: 'string' } // Be cautious about exposing this in a real app
    ]
});
