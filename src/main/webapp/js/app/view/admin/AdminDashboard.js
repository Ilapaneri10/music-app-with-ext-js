Ext.define('MusicApp.view.admin.AdminDashboard', {
    extend: 'Ext.tab.Panel',
    xtype: 'admindashboard',

    requires: [
        'MusicApp.view.admin.AdminDashboardController',
        'MusicApp.view.admin.UserGrid',
        'MusicApp.view.songs.SongGrid'
    ],

    controller: 'admindashboard',

    tabBar: {
        items: [{
            xtype: 'tbfill' // Pushes the button to the right
        }, {
            xtype: 'button',
            text: 'Add Song',
            iconCls: 'x-fa fa-plus',
            handler: 'onAddSongClick' // This will be in AdminDashboardController
        }]
    },

    items: [{
        title: 'Manage Users',
        xtype: 'usergrid',
        reference: 'userGrid'
    }, {
        title: 'Manage Songs',
        xtype: 'songgrid',
        reference: 'songGrid'
    }]
});
