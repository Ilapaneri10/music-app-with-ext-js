Ext.define('MusicApp.view.admin.AdminDashboardController', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.admindashboard',

    requires: [
        'MusicApp.view.songs.SongAddWindow' // Require the add song window
    ],

    onAddSongClick: function() {
        Ext.create('MusicApp.view.songs.SongAddWindow');
    }
});
