Ext.define('MusicApp.AuthManager', {
    extend: 'Ext.mixin.Observable',
    singleton: true,

    currentUser: null,

    login: function(username, password) {
        var me = this;
        return new Promise(function(resolve, reject) {
            Ext.Ajax.request({
                params: {
                    username: username,
                    password: password
                },
                url: '/musicapp/api/auth/login',
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
                },
                scope: me,
                success: function(response) {
                   console.log('AuthManager: login success handler, status=', response.status, 'body=', response.responseText);

                    if (response.status === 200) {
                        var result = response.responseText ? Ext.decode(response.responseText, true) : null;
                        if (result && result.user) {
                            this.currentUser = result.user;
                        }
                        this.fireEvent('login', this.currentUser);
                        resolve(result || { success: true });
                    } else {
                        var msg = 'Login failed.';
                        this.fireEvent('loginfailure', msg);
                        reject({ status: response.status, body: response.responseText, message: msg });
                    }
                },
                failure: function(response) {
                   
                    var message = 'Login failed. Please check your credentials.';
                    if (response.status === 401) {
                        message = 'Invalid username or password.';
                    }
                    console.error('AuthManager: login failure, status=', response.status, 'body=', response.responseText);
                    this.fireEvent('loginfailure', message);
                    reject({ status: response.status, body: response.responseText, message: message });
                }
            });
        });
    },

    logout: function() {
        var me = this;
        Ext.Ajax.request({
            url: '/musicapp/api/auth/logout',
            method: 'POST',
            scope: me,
            callback: function() {
                
                me.currentUser = null;
                me.fireEvent('logout');
            }
        });
    },

    getUser: function() {
        return this.currentUser;
    },

    getRole: function() {
        return this.currentUser ? this.currentUser.role : 'anonymous';
    },

    isLoggedIn: function() {
        return !!this.currentUser;
    }
});