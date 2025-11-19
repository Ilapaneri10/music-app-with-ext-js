Ext.define('MusicApp.view.admin.UserGridController', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.usergrid',

    requires: [
        'MusicApp.view.admin.UserEditWindow'
    ],

    onAddUserClick: function() {
        Ext.create('MusicApp.view.admin.UserAddWindow');
    },

    onDeleteUserClick: function() {
        var grid = this.getView();
        var selection = grid.getSelectionModel().getSelection();

        if (selection.length > 0) {
            var userNames = selection.map(function(record) {
                return record.get('username');
            }).join(', ');

            var userIds = selection.map(function(record) {
                return record.get('id');
            });

            Ext.Msg.confirm('Delete Users', 'Are you sure you want to delete the following users: ' + userNames + '?',
                function(choice) {
                    if (choice === 'yes') {
                        Ext.Ajax.request({
                            url: '/musicapp/api/admin/users',
                            method: 'DELETE',
                            jsonData: userIds,
                            success: function() {
                                Ext.Msg.alert('Success', 'Users deleted successfully.');
                                grid.getStore().load();
                            },
                            failure: function() {
                                Ext.Msg.alert('Error', 'Could not delete users.');
                            }
                        });
                    }
                }
            );
        }
    },

    onEditUserClick: function() {
        var grid = this.getView();
        var record = grid.getSelectionModel().getSelection()[0];
        Ext.create('MusicApp.view.admin.UserEditWindow', {
            record: record // Pass the record via config
        }).show(); // Show the window
    }
});
