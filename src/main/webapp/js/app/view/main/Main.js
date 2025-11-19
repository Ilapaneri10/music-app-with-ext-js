Ext.define('MusicApp.view.main.Main', {
    extend: 'Ext.panel.Panel',
    xtype: 'app-main',

    requires: [
        'MusicApp.view.main.MainController',
        'MusicApp.view.songs.SongGrid',
        'MusicApp.view.admin.AdminDashboard',
        'MusicApp.AuthManager'
    ],

    controller: 'main',

    layout: 'card',

    title: 'MusicApp',

    dockedItems: [{
        xtype: 'toolbar',
        dock: 'top',
        items: [
            '->',
            {
                text: 'Logout',
                handler: function() {
                    MusicApp.AuthManager.logout();
                }
            }
        ]
    }],

    items: [{
        xtype: 'songgrid', // Changed from albumgrid
        reference: 'songgrid'
    }, {
        xtype: 'admindashboard',
        reference: 'admindashboard'
    }],

    initComponent: function() {
        var me = this;
		var userRole = MusicApp.AuthManager.getRole();
		
        me.callParent(arguments);

		me.add({
		        xtype: 'songgrid', // Changed from albumgrid
		        reference: 'songgrid'
		    });
		if(userRole == 'admin') {
			me.add(			{
			        xtype: 'admindashboard',
			        reference: 'admindashboard'
			    });
		}
        
        if (userRole === 'admin') {
            me.getLayout().setActiveItem(me.lookupReference('admindashboard'));
        } else {
            me.getLayout().setActiveItem(me.lookupReference('songgrid'));
        }
    }
});
