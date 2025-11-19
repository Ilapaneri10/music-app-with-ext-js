Ext.define('MusicApp.view.pages.Forbidden', {
    extend: 'Ext.panel.Panel',
    xtype: 'forbidden',

    layout: {
        type: 'vbox',
        align: 'center',
        pack: 'center'
    },

    items: [{
        xtype: 'component',
        html: [
            '<div style="text-align: center;">',
                '<div style="font-size: 100px; color: #d9534f;" class="x-fa fa-ban"></div>',
                '<h1 style="font-size: 32px; margin-top: 20px;">403 - Access Denied</h1>',
                '<p style="font-size: 16px; color: #666;">You do not have permission to view this page.</p>',
            '</div>'
        ].join('')
    }]
});