Ext.define('MusicApp.AuthManager', {
    extend: 'Ext.mixin.Observable',
    singleton: true,

    currentUser: null,

    login: function(username, password) {
        var me = this;
        // return a Promise so callers can await success/failure
        return new Promise(function(resolve, reject) {
            Ext.Ajax.request({
                // use form params so Spring Security's formLogin can read username/password
                params: {
                    username: username,
                    password: password
                },
                // IMPORTANT: use a context-relative URL (no leading slash) so the request is sent
                // to the current webapp context (e.g. /musicapp/api/auth/login) instead of the server root
                url: '/musicapp/api/auth/login',
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
                },
                scope: me,
                success: function(response) {
                    // Spring Security's formLogin often returns only status 200 and no body.
                    console.log('AuthManager: login success handler, status=', response.status, 'body=', response.responseText);

                    if (response.status === 200) {
                        // 200 means success. If the server sent back user data, use it.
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
                    // Handles HTTP errors like 401 Unauthorized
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
                // Always log out on the client, regardless of server response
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