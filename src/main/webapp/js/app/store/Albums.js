Ext.define('MusicApp.store.Albums', {
    extend: 'Ext.data.Store',
    alias: 'store.albums',
    model: 'MusicApp.model.Album',

    data: [
        { artist: 'Karan Aulja', title: 'Tauba Tauba', year: 2024, coverUrl: 'js/app/resources/albumIcon.png' },
		{ artist: 'Sonu Nigam', title: 'Pardesiya', year: 2025, coverUrl: 'js/app/resources/albumIcon.png' },
        { artist: 'Anuv Jain', title: 'Arz Kiya Hai Coke Studio Bharat', year: 2025, coverUrl: 'js/app/resources/albumIcon.png' },
        { artist: 'The Beatles', title: 'Abbey Road', year: 1969, coverUrl: 'js/app/resources/albumIcon.png' },
        { artist: 'Nirvana', title: 'Nevermind', year: 1991, coverUrl: 'js/app/resources/albumIcon.png' },
		{ artist: 'Sonu Nigam', title: 'Abhi Mujh Mein Kahin', year: 2021, coverUrl: 'js/app/resources/albumIcon.png' },
		{ artist: 'Arijit Singh', title: 'Tum Hi Ho', year: 2020, coverUrl: 'js/app/resources/albumIcon.png' }
		
    ]
});