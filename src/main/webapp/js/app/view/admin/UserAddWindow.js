Ext.define('MusicApp.view.admin.UserAddWindow', {
    extend: 'Ext.window.Window',
    xtype: 'useraddwindow',

    requires: [
        'MusicApp.view.admin.UserAddWindowController',
        'Ext.form.Panel',
        'Ext.form.field.ComboBox'
    ],

    controller: 'useraddwindow',
    referenceHolder: true,

    title: 'Add New User',
    closable: true,
    resizable: false,
    autoShow: true,
    modal: true,
    centered: true,
    layout: 'fit',
    width: 450,

    items: [{
        xtype: 'form',
        reference: 'addUserForm',
        bodyPadding: 20,
        items: [{
            xtype: 'textfield',
            name: 'username',
            fieldLabel: 'Username',
            allowBlank: false
        }, {
            xtype: 'textfield',
            name: 'password',
            inputType: 'password',
            fieldLabel: 'Password',
            allowBlank: false
        }, {
            xtype: 'combobox',
            name: 'role',
            fieldLabel: 'Role',
            store: ['USER', 'ADMIN'],
            allowBlank: false,
            forceSelection: true
        }, {
            xtype: 'combobox',
            name: 'securityQuestion',
            fieldLabel: 'Security Question',
            store: [
                'What is your favorite color?',
                'What is your pet\'s name?',
                'What is your mother\'s maiden name?',
                'In what city were you born?'
            ],
            allowBlank: false,
            forceSelection: true
        }, {
            xtype: 'textfield',
            name: 'securityAnswer',
            fieldLabel: 'Security Answer',
            allowBlank: false
        }]
    }],

    buttons: [{
        text: 'Cancel',
        handler: 'onCancelClick'
    }, {
        text: 'Save',
        formBind: true,
        handler: 'onSaveClick'
    }]
});
