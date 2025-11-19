Ext.define('MusicApp.view.login.Login', {
    extend: 'Ext.window.Window',
    xtype: 'login',

    // attach controller so listeners like 'onLoginClick' resolve
    controller: 'login',
    // allow this view to act as a holder for child references (lookupReference)
    referenceHolder: true,

    requires: [
        'MusicApp.view.login.LoginController',
        'Ext.form.Panel',
        // ensure Main is loaded so xtype: 'mainPage' can be created
        'MusicApp.view.main.Main',
        'MusicApp.view.password.ResetPassword' // Pre-load the new window
    ],

    // title: 'PLEASE LOGIN TO CONTINUE', // Removed title
    header: false, // This removes the entire header/top bar
    closable: false,
    resizable: false, // This prevents the user from stretching the window
    autoShow: true,
    layout: 'fit', // The form panel will fill the window
    
    // Add custom CSS classes
    cls: 'funky-login-window',
    bodyCls: 'funky-login-body',

	items: [{
        xtype: 'form',
        reference: 'loginForm',
        bodyPadding: '15px 20px 20px 20px',
        width: 500,
        defaultType: 'textfield',
        defaults: {
            allowBlank: false,
            anchor: '100%'
        },
        dockedItems: [{
            xtype: 'component',
            dock: 'top',
            html: '<div style="text-align:center;color:#fff;font-weight:700;font-size:24px;padding:20px">Welcome to the World of Music !</div>' // Removed all inline styles
        }],
        items: [{
            name: 'username',
            fieldLabel: 'Username'
        }, {
            name: 'password',
            inputType: 'password',
            fieldLabel: 'Password'
        }, {
            xtype: 'box',
            padding: '10 0 0 0',
            html: '<div style="text-align: right;"><a href="#" class="link-forgot-password">Forgot Password?</a></div>',
            listeners: {
                click: {
                    element: 'el',
                    fn: 'onForgotPasswordClick',
                    delegate: 'a.link-forgot-password'
                }
            }
        }],
        buttons: [{
            text: 'L O G I N',
            // allow clicking the button even if fields are empty during testing
            formBind: false,
            listeners: {
                click: 'onLoginClick'
            }
        }]
    }]
});