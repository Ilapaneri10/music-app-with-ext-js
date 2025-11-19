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
        'MusicApp.store.Users',
        'MusicApp.model.User',
		'MusicApp.view.admin.UserGrid',
		'MusicApp.view.admin.AdminDashboard', 
        'MusicApp.model.Song' 
    ],

    launch: function () {
        
        Ext.getBody().setStyle({
            'background-image': 'url(js/app/resources/electric-guitar-with-neon-light.jpg)', 
            'background-size': 'cover',
            'background-repeat': 'no-repeat',
            'background-attachment': 'fixed',
            'background-position': 'center'
        });

        this.viewport = Ext.create('Ext.container.Viewport', {
            layout: 'fit'
        });

        
        MusicApp.AuthManager.on({
            scope: this,
            login: 'onLogin',
            logout: 'onLogout'
        });

       
        this.showLoginScreen();
    },

    onLogout: function() {
        this.viewport.removeAll();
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
    }
});
