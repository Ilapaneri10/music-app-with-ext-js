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
        
        MusicApp.AuthManager.login(values.username, values.password)
            .then(function() {
               this.getView().destroy();
				
            }.bind(this))
            .catch(function(error) {
                
                Ext.Msg.alert('Login Failed', error.message || 'An unknown error occurred.');
            });
    },

    onForgotPasswordClick: function() {
        this.getView().destroy();
        Ext.create('MusicApp.view.password.ResetPassword');
    }
});