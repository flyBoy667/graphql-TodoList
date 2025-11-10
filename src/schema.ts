
export const typesDefs = `#graphql
    type Game {
        id: ID!
        title: String!
        platform: [String!]!
        reviews: [Review!]
    }

    type Review {
        id: ID!
        rating: Int!
        content: String!
        game: Game!
        author: Author!
    }

    type Author {
        id: ID!
        name: String!
        verified: Boolean!
        reviews: [Review!]
    }

    type Query {
        games: [Game]
        game(gameId: ID!): Game

        reviews: [Review]
        review(reviewId: ID!): Review

        authors: [Author]
        author(authorId: ID!): Author
    }

    type Mutation {
        deleteGame(id: ID!): [Game]
        addGame(game: GameInput!): Game
        editGame(id: ID!, edits: EditGameInput!): Game
    }

    input GameInput {
        title: String!
        platform: [String!]!
    }

    input EditGameInput {
        title: String!
        platform: [String]
    }

`
