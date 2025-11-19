Ext.define('MusicApp.view.admin.UserGrid', {
    extend: 'Ext.grid.Panel',
    xtype: 'usergrid',

    requires: [
        'MusicApp.store.Users', // Explicitly require the Users store
        'MusicApp.model.User'  // Explicitly require the User model
    ],

    title: 'Manage Users',
    cls: 'funky-grid', // Apply the funky grid styling

    store: {
        type: 'users' // Use the Users store
    },

    columns: [
        { text: 'ID', dataIndex: 'id', width: 50 },
        { text: 'Username', dataIndex: 'username', flex: 1 },
        { text: 'Role', dataIndex: 'role', flex: 1 },
        { text: 'Security Question', dataIndex: 'securityQuestion', flex: 2 }
    ],

    dockedItems: [{
        xtype: 'toolbar',
        dock: 'top',
        items: [{
            text: 'Add User',
            iconCls: 'x-fa fa-user-plus',
            handler: 'onAddUserClick' // To be implemented in AdminDashboardController
        }, {
            text: 'Delete User',
            iconCls: 'x-fa fa-user-times',
            handler: 'onDeleteUserClick', // To be implemented in AdminDashboardController
            bind: {
                disabled: '{!usergrid.selection}' // Disable if no user is selected
            }
        }]
    }]
});
