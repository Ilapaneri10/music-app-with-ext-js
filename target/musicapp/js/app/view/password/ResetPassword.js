Ext.define('MusicApp.view.password.ResetPassword', {
    extend: 'Ext.window.Window',
    xtype: 'resetpassword',

    requires: [
        'MusicApp.view.password.ResetPasswordController',
        'Ext.form.Panel',
        'Ext.layout.container.Card'
    ],

    controller: 'resetpassword',
    referenceHolder: true,

    title: 'Reset Password',
    closable: false,
    resizable: false,
    autoShow: true,
    modal: true,
    layout: 'fit',
    width: 450,

    items: {
        xtype: 'panel',
        layout: 'card',
        reference: 'wizardPanel',
        items: [{
            xtype: 'form',
            itemId: 'step-1',
            reference: 'identifyUserForm',
            bodyPadding: 20,
            items: [{
                xtype: 'component',
                html: 'Please enter your username to begin the password reset process.',
                margin: '0 0 20 0'
            }, {
                xtype: 'textfield',
                name: 'username',
                fieldLabel: 'Username',
                allowBlank: false,
                anchor: '100%'
            }]
        }, { // --- START Step 2 ---
            xtype: 'form',
            itemId: 'step-2',
            reference: 'securityQuestionsForm',
            bodyPadding: 20,
            items: [{
                xtype: 'component',
                html: 'Please answer your security question to verify your identity.',
                margin: '0 0 20 0'
            }, {
                xtype: 'component', // This will display the security question
                reference: 'securityQuestionLabel',
                html: '', // Will be populated by the controller
                margin: '0 0 10 0',
                style: 'font-weight: bold;'
            }, {
                xtype: 'textfield',
                name: 'securityAnswer',
                fieldLabel: 'Your Answer',
                allowBlank: false,
                anchor: '100%'
            }]
        }, { // --- START Step 3 ---
            xtype: 'form',
            itemId: 'step-3',
            reference: 'changePasswordForm',
            bodyPadding: 20,
            items: [{
                xtype: 'component',
                html: 'Please enter and confirm your new password.',
                margin: '0 0 20 0'
            }, {
                xtype: 'textfield',
                inputType: 'password',
                name: 'newPassword',
                itemId: 'newPassword', // Added itemId here
                fieldLabel: 'New Password',
                allowBlank: false,
                anchor: '100%'
            }, {
                xtype: 'textfield',
                inputType: 'password',
                name: 'confirmPassword',
                fieldLabel: 'Confirm Password',
                allowBlank: false,
                vtype: 'password', // Custom vtype for password confirmation
                initialPassField: 'newPassword', // id of the initial password field
                anchor: '100%'
            }]
        }
        ]
    },

    buttons: [{
        text: 'Cancel',
        handler: 'onCancelClick'
    }, {
        text: 'Next',
        reference: 'nextButton',
        formBind: true,
        handler: 'onNextClick'
    }]
});

// Custom VType for password confirmation
Ext.apply(Ext.form.field.VTypes, {
    password: function(val, field) {
        if (field.initialPassField) {
            // Use itemId to find the initial password field
            var pwd = field.up('form').down('#' + field.initialPassField);
            return (val == pwd.getValue());
        }
        return true;
    },
    passwordText: 'Passwords do not match'
});