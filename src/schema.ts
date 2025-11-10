export const typesDefs = `#graphql
    type Game {
        id: ID!
        title: String!
        platform: [String!]!
    }

    type Review {
        id: ID!
        rating: Int!
        content: String!
    }

    type Author {
        id: ID!
        name: String!
        verified: Boolean!
    }

    type Query {
        games: [Game]
        game(gameId: ID!): Game

        reviews: [Review]
        review(reviewId: ID!): Review

        authors: [Author]
        author(authorId: ID!): Author

    }
`