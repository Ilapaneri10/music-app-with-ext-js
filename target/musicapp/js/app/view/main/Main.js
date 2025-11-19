Ext.define('MusicApp.view.main.Main', {
    extend: 'Ext.panel.Panel',
    xtype: 'app-main',

    requires: [
        'MusicApp.view.main.MainController',
        'MusicApp.view.albums.AlbumGrid',
        'MusicApp.view.admin.AdminDashboard',
        'MusicApp.AuthManager'
    ],

    controller: 'main',

    layout: 'card', // Changed to card layout
    // activeItem will be set in initComponent

    title: 'MusicApp',
    // Removed cls: 'funky-main-panel',

    dockedItems: [{
        xtype: 'toolbar',
        dock: 'top',
        items: [
            '->', // This pushes the button to the right
            {
                text: 'Logout',
                handler: function() {
                    MusicApp.AuthManager.logout();
                }
            }
        ]
    }],

    items: [{ // Define both possible views as items in the card layout
        xtype: 'albumgrid',
        reference: 'albumgrid'
    }, {
        xtype: 'admindashboard',
        reference: 'admindashboard'
    }],

    initComponent: function() {
        var me = this;
        me.callParent(arguments); // Call parent initComponent first

        var userRole = MusicApp.AuthManager.getRole();
        if (userRole === 'admin') {
            me.getLayout().setActiveItem(me.lookupReference('admindashboard'));
        } else {
            me.getLayout().setActiveItem(me.lookupReference('albumgrid'));
        }
    }
    // Removed listeners: afterrender
});
