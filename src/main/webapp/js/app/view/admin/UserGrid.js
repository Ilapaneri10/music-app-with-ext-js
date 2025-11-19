Ext.define('MusicApp.view.admin.UserGrid', {
    extend: 'Ext.grid.Panel',
    xtype: 'usergrid',
    referenceHolder: true,

    requires: [
        'MusicApp.model.User',
        'MusicApp.view.admin.UserAddWindow',
        'MusicApp.view.admin.UserGridController'
    ],

    controller: 'usergrid',

    store: {
        model: 'MusicApp.model.User',
        autoLoad: true,
        proxy: {
            type: 'ajax',
            url: '/musicapp/api/admin/users',
            reader: {
                type: 'json'
            }
        }
    },

    selModel: {
        type: 'checkboxmodel'
    },

    dockedItems: [{
        xtype: 'toolbar',
        dock: 'top',
        items: [{
            text: 'Add New User',
            iconCls: 'x-fa fa-plus',
            handler: 'onAddUserClick'
        }, {
            text: 'Edit User',
            iconCls: 'x-fa fa-pencil',
            handler: 'onEditUserClick',
            reference: 'editUserButton',
            disabled: true
        }, {
            text: 'Delete User',
            iconCls: 'x-fa fa-trash',
            handler: 'onDeleteUserClick',
            reference: 'deleteUserButton',
            disabled: true
        }]
    }],

    listeners: {
        selectionchange: function(selModel, selected) {
            this.lookupReference('editUserButton').setDisabled(selected.length !== 1);
            this.lookupReference('deleteUserButton').setDisabled(selected.length === 0);
        }
    },

    columns: [
        { text: 'ID', dataIndex: 'id', width: 50 },
        { text: 'Username', dataIndex: 'username', flex: 1 },
        { text: 'Role', dataIndex: 'role', width: 200 }
    ]
});
