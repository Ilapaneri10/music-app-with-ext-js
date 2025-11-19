Ext.define('MusicApp.Application', {
    extend: 'Ext.app.Application',
    name: 'MusicApp',

    requires: [
        'MusicApp.AuthManager',
        'MusicApp.view.login.Login',
        'MusicApp.view.main.Main',
        'MusicApp.view.albums.AlbumGrid',
        'MusicApp.model.Album',
        'MusicApp.store.Albums',
        'MusicApp.store.Users',   // Added
        'MusicApp.model.User',
		'MusicApp.view.admin.UserGrid',
		'MusicApp.view.admin.AdminDashboard'     // Added
    ],

    launch: function () {
        // Set the background style for the entire application
        Ext.getBody().setStyle({
            'background-image': 'url(js/app/resources/electric-guitar-with-neon-light.jpg)', // Corrected path
            'background-size': 'cover',
            'background-repeat': 'no-repeat',
            'background-attachment': 'fixed',
            'background-position': 'center'
        });

        this.viewport = Ext.create('Ext.container.Viewport', {
            layout: 'fit'
        });

        // Listen for events from our AuthManager
        MusicApp.AuthManager.on({
            scope: this,
            login: 'onLogin',
            logout: 'onLogout'
        });

        // Show the login window initially
        this.showLoginScreen();
    },

    showLoginScreen: function() {
        this.viewport.removeAll();
        Ext.create('MusicApp.view.login.Login');
    },

    onLogin: function(user) {
        this.viewport.removeAll();
        this.viewport.add({
            xtype: 'app-main'
        });
    },

    onLogout: function() {
        this.viewport.removeAll();
        this.showLoginScreen();
    }
});
