export interface Movie {
    id: number
    title: string
    synopsys: string
    genre: Genre
    audiencerating: AudienceRating
    runtimeinminutes: number
    releasedate: string
    imageurl: string
    criticreviews?: CriticReview[]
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
    movieid: number
    description: string
    rating: number
    ispublished: boolean
    createdby: string
    createddate: string
    user: User
}

export interface User {
    name: string
}