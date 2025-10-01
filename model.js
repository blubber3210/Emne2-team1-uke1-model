const model = {
    app: {
        currentUser: 'Bjarne007',
        currentPage: 'mainPage',
        pages: [
            'mainPage', 
            'activityPage', 
            'favoritesPage', 
            'createActivityPage',
            'userPage',
            'editUserPage',
        ],
    },

    input: { 
        mainPage: { // Feed kommer an på om man har toggled following eller random
            searchFeed: '',
            searchFilter: '',
            searchLocation: '',
            searchTime: '',
            searchActivity: '',
            addToFavorites: '',
        },
        activityPage: {
            addComment: '',
            rate: '',
        },
        favoritesPage: {
            removeFromFavorites: '',
        },
        createActivityPage: { // samme navn som i 'activities' i data -
            title: '',
            location: '',
            image: '',
            description: '',
            category: '',
            duration: '',
            tags: '',
            difficulty: '',
        },
        userPage: {
            followUser: '',
            unfollowUser: '',
        },
        editUserPage: { // samme navn som i 'users' i data -
            name: '',
            age: '',
            from: '',
            about: '',
            imageLink: '',
        },
    },

    data: {
        users: [
            {
                name: 'Bjarne', 
                age: 34, 
                from: 'Oslo',
                about: '',
                imageLink: '',
                activityEvaluations: [
                    {
                        activity: '',
                        rating: '',
                        comment: '',
                    },
                ],
                following: {},
                favorites: {},
            }
        ],
        activities: [
            {
                title: '',
                location: '',
                image: '',
                description: '',
                category: '',
                duration: '',
                tags: '',
                difficulty: '',
            }
        ],
    },
}