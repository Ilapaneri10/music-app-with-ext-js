Ext.define('MusicApp.view.admin.UserEditWindowController', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.usereditwindow',

    onCancelClick: function() {
        this.getView().close();
    },

    onSaveClick: function() {
        var me = this;
        var view = me.getView();
        var form = me.lookupReference('editUserForm');
        var values = form.getValues();
        var record = view.getRecord(); // Get the record being edited

        if (!form.isValid()) {
            return;
        }

        view.setLoading('Saving...');

        // Update the record with the new values
        // This marks the record as 'dirty' and prepares it for saving via the proxy
        record.set('role', values.role);

        // Rely on the model's proxy configuration for URL and method (PUT for update)
        record.save({
            // Removed explicit url and method, relying on model's proxy
            jsonData: { role: values.role }, // Still send only the role for update
            success: function() {
                view.setLoading(false);
                Ext.Msg.alert('Success', 'User updated successfully.');
                // Refresh the UserGrid store
                Ext.ComponentQuery.query('usergrid')[0].getStore().load();
                view.close();
            },
            failure: function() {
                view.setLoading(false);
                Ext.Msg.alert('Error', 'Could not update user.');
            }
        });
    }
});
