Ext.application({
    name: 'MusicApp',
    extend: 'MusicApp.Application',
    appFolder: 'js/app',
	// The 'launch' function and all view management are now handled by
	// MusicApp.Application, so this file becomes much simpler.
	autoCreateViewport: false
});
