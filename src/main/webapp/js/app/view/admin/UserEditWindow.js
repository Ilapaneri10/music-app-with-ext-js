Ext.define('MusicApp.view.admin.UserEditWindow', {
    extend: 'Ext.window.Window',
    xtype: 'usereditwindow',

    requires: [
        'MusicApp.view.admin.UserEditWindowController',
        'Ext.form.Panel',
        'Ext.form.field.ComboBox'
    ],

    controller: 'usereditwindow',
    referenceHolder: true,

    title: 'Edit User',
    closable: true,
    resizable: false,
    modal: true,
    centered: true,
    layout: 'fit',
    width: 450,

    config: {
        record: null
    },

    initComponent: function() {
        var me = this;
        me.callParent(arguments);
        if (me.getRecord()) {
            me.down('form').loadRecord(me.getRecord());
        }
    },

    items: [{
        xtype: 'form',
        reference: 'editUserForm',
        bodyPadding: 20,
        items: [{
            xtype: 'displayfield',
            name: 'username',
            fieldLabel: 'Username'
        }, {
            xtype: 'combobox',
            name: 'role',
            fieldLabel: 'Role',
            store: ['USER', 'ADMIN'],
            allowBlank: false,
            forceSelection: true
        }]
    }],

    buttons: [{
        text: 'Cancel',
        handler: 'onCancelClick'
    }, {
        text: 'Save Changes',
        formBind: true,
        handler: 'onSaveClick'
    }]
});
