Ext.define('MusicApp.view.password.ResetPasswordController', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.resetpassword',

    // Store the username after identification for use in subsequent steps
    identifiedUsername: null,

    init: function() {
        // Keep track of the current step in the wizard
        this.currentStep = 1;
    },

    onCancelClick: function() {
        this.getView().destroy();
        Ext.create('MusicApp.view.login.Login');
    },

    onNextClick: function(button) {
        var me = this;
        switch (me.currentStep) {
            case 1:
                me.handleIdentifyUser();
                break;
            case 2:
                me.handleSecurityQuestions();
                break;
            case 3:
                me.handleResetPassword();
                break;
        }
    },

    handleIdentifyUser: function() {
        var me = this;
        var form = this.lookupReference('identifyUserForm');
        var view = this.getView();

        if (!form.isValid()) {
            return;
        }
        var username = form.getValues().username;
        view.setLoading('Verifying User...');

        Ext.Ajax.request({
            url: '/musicapp/api/password/identify',
            method: 'POST',
            jsonData: {
                username: username
            },
            success: function(response) {
                view.setLoading(false);
                var result = Ext.decode(response.responseText);
                if (result.success) {
                    me.identifiedUsername = username; // Store the username
                    me.lookupReference('securityQuestionLabel').setHtml(result.question);
                    me.showNextStep('step-2');
                } else {
                    Ext.Msg.alert('Error', result.message || 'User not found.');
                }
            },
            failure: function(response) {
                view.setLoading(false);
                var errorMsg = 'An unknown error occurred.';
                if (response.status === 404) {
                    errorMsg = 'User not found.';
                } else if (response.responseText) {
                    try {
                        var result = Ext.decode(response.responseText);
                        errorMsg = result.message || errorMsg;
                    } catch (e) {
                        // responseText was not JSON
                    }
                }
                Ext.Msg.alert('Error', errorMsg);
            }
        });
    },

    handleSecurityQuestions: function() {
        var me = this;
        var form = this.lookupReference('securityQuestionsForm');
        var view = this.getView();

        if (!form.isValid()) {
            return;
        }
        view.setLoading('Verifying Answer...');

        var securityAnswer = form.getValues().securityAnswer;

        Ext.Ajax.request({
            url: '/musicapp/api/password/verify-answer',
            method: 'POST',
            jsonData: {
                username: me.identifiedUsername, // Use the stored username
                securityAnswer: securityAnswer
            },
            success: function(response) {
                view.setLoading(false);
                var result = Ext.decode(response.responseText);
                if (result.success) {
                    me.showNextStep('step-3'); // Transition to step-3
                } else {
                    Ext.Msg.alert('Error', result.message || 'Incorrect security answer.');
                }
            },
            failure: function(response) {
                view.setLoading(false);
                var errorMsg = 'An unknown error occurred.';
                if (response.responseText) {
                    try {
                        var result = Ext.decode(response.responseText);
                        errorMsg = result.message || errorMsg;
                    } catch (e) {
                        // responseText was not JSON
                    }
                }
                Ext.Msg.alert('Error', errorMsg);
            }
        });
    },

    handleResetPassword: function() {
        var me = this;
        var form = this.lookupReference('changePasswordForm');
        var view = this.getView();

        if (!form.isValid()) {
            return;
        }
        var values = form.getValues();
        if (values.newPassword !== values.confirmPassword) {
            Ext.Msg.alert('Error', 'New password and confirm password do not match.');
            return;
        }

        view.setLoading('Resetting Password...');

        Ext.Ajax.request({
            url: '/musicapp/api/password/reset',
            method: 'POST',
            jsonData: {
                username: me.identifiedUsername,
                newPassword: values.newPassword
            },
            success: function(response) {
                view.setLoading(false);
                var result = Ext.decode(response.responseText);
                if (result.success) {
                    // Use the callback function of Ext.Msg.alert
                    Ext.Msg.alert(
                        'Success', 
                        result.message || 'Password reset successfully. Please log in with your new password.',
                        function() { // This function runs after the user clicks "OK"
                            me.getView().destroy(); // Close the reset window
                            Ext.create('MusicApp.view.login.Login'); // Show login screen
                        }
                    );
                } else {
                    Ext.Msg.alert('Error', result.message || 'Failed to reset password.');
                }
            },
            failure: function(response) {
                view.setLoading(false);
                var errorMsg = 'An unknown error occurred.';
                if (response.responseText) {
                    try {
                        var result = Ext.decode(response.responseText);
                        errorMsg = result.message || errorMsg;
                    } catch (e) {
                        // responseText was not JSON
                    }
                }
                Ext.Msg.alert('Error', errorMsg);
            }
        });
    },

    showNextStep: function(nextItemId) {
        var wizard = this.lookupReference('wizardPanel');
        wizard.getLayout().setActiveItem(nextItemId);
        this.currentStep++;
    }
});