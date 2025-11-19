Ext.define('MusicApp.view.login.LoginController', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.login',

    onLoginClick: function() {
        var form = this.lookupReference('loginForm');
        if (!form.isValid()) {
            Ext.Msg.alert('Login Failed', 'Please enter both username and password.');
            return;
        }

        var values = form.getValues();
        
        // The controller's only job is to initiate the login.
        // Application.js listens for the 'login' event and handles all view switching.
        MusicApp.AuthManager.login(values.username, values.password)
            .then(function() {
                // On success, the only thing the controller needs to do
                // is destroy its own view. Application.js handles the rest.
                this.getView().destroy();
            }.bind(this))
            .catch(function(error) {
                // The only other responsibility is to show an error if it fails.
                Ext.Msg.alert('Login Failed', error.message || 'An unknown error occurred.');
            });
    },

    onForgotPasswordClick: function() {
        this.getView().destroy();
        Ext.create('MusicApp.view.password.ResetPassword');
    }
});