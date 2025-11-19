Ext.define('MusicApp.view.admin.UserAddWindowController', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.useraddwindow',

    onCancelClick: function() {
        this.getView().close();
    },

    onSaveClick: function() {
        var me = this;
        var view = me.getView();
        var form = me.lookupReference('addUserForm');
        var values = form.getValues();

        if (!form.isValid()) {
            return;
        }

        view.setLoading('Saving...');

        Ext.Ajax.request({
            url: '/musicapp/api/admin/users',
            method: 'POST',
            jsonData: values,
            success: function(response) {
                view.setLoading(false);
                Ext.Msg.alert('Success', 'User added successfully.');
                Ext.ComponentQuery.query('usergrid')[0].getStore().load();
                view.close();
            },
            failure: function(response) {
                view.setLoading(false);
                var message = 'Could not add user.';
                if (response && response.responseText) {
                    try {
                        var result = Ext.decode(response.responseText, true);
                        message = result.message || message;
                    } catch (e) {
                        // If responseText is not valid JSON, use default message
                    }
                }
                Ext.Msg.alert('Error', message);
            }
        });
    }
});
