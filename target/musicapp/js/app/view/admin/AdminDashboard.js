Ext.define('MusicApp.view.admin.AdminDashboard', {
    extend: 'Ext.panel.Panel',
    xtype: 'admindashboard',

    requires: [
        'MusicApp.view.admin.AdminDashboardController',
        'MusicApp.view.admin.UserGrid', // Require the UserGrid
        'MusicApp.store.Users',       // Added
        'MusicApp.model.User'         // Added
    ],

    controller: 'admindashboard',

    title: 'Admin Dashboard',
    layout: 'fit', // Use fit layout to contain the grid

    items: [{
        xtype: 'usergrid', // Add the UserGrid here
        reference: 'userGrid' // Add a reference for potential controller access
    }]
});
