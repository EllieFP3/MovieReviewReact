export interface Movie {
    id: number
    title: string
    synopsys: string
    genre: Genre
    audienceRating: AudienceRating
    runtimeInMinutes: number
    releaseDate: string
    imageUrl: string
    criticReviews?: CriticReview[]
}

export interface Genre {
    id: number
    title: string
}

export interface AudienceRating {
    id: number
    title: string
}

export interface CriticReview {
    id: number
    movieId: number
    description: string
    rating: number
    isPublished: boolean
    createdBy: string
    createdDate: string
    user: User
}

export interface User {
    name: string
}