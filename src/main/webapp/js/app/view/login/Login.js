Ext.define('MusicApp.view.login.Login', {
    extend: 'Ext.window.Window',
    xtype: 'login',

    controller: 'login',
    referenceHolder: true,

    requires: [
        'MusicApp.view.login.LoginController',
        'Ext.form.Panel',
        'MusicApp.view.main.Main',
        'MusicApp.view.password.ResetPassword' ,
		'MusicApp.view.admin.AdminDashboard',
    ],

   
    header: false, 
    closable: false,
    resizable: false, 
    autoShow: true,
    layout: 'fit', 
    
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
            html: '<div style="text-align:center;color:#fff;font-weight:700;font-size:24px;padding:20px">Welcome to the World of Music !</div>' 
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
            
            formBind: false,
            listeners: {
                click: 'onLoginClick'
            }
        }]
    }]
});