import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { typesDefs } from "./schema";
import db from "./_db";


// server set up

const PORT = 4000


const resolvers = {
    Query: {
        games: () => {
            return db.games
        },

        game: (_, args) => {
            return db.games.find((g) => g.id === args.gameId)
        },


        reviews: () => {
            return db.reviews
        },

        review: (_, args) => {
            return db.reviews.find((r) => r.id === args.reviewId)
        },

        authors: () => {
            return db.authors
        },

        author: (_, args) => {
            return db.authors.find((author) => author.id === args.authorId)
        },
    },

    // Definis comment recuperer les objets interne de Game
    Game: {
        reviews(parent) {
            return db.reviews.filter((r) => r.game_id === parent.id)
        }
    },

    Author: {
        reviews: (parent) => {
            return db.reviews.filter(r => r.author_id === parent.id)
        }
    },

    Review: {
        author: (parent) => {
            return db.authors.find(a => a.id === parent.author_id)
        },

        game: (parent) => {
            return db.games.find(g => g.id === parent.game_id)
        },

    },


    Mutation: {
        deleteGame: (_, args) => {
            return db.games.filter(g => g.id !== args.id)
        },

        addGame: (_, args) => {
            let game = {
                ...args.game,
                id: Math.floor(Math.random() * 10000).toString(),
            }

            db.games.push(game)
            return game
        },

        editGame: (_, args) => {
            db.games = db.games.map((g) => {
                if (g.id === args.id) {
                    return { ...g, ...args.edits }
                }

                return g
            })

            return db.games.find((g) => g.id === args.id)

        }
    }
}

const server = new ApolloServer({
    typeDefs: typesDefs,
    resolvers: resolvers
});


startStandaloneServer(server, {
    listen: { port: 4000 }
})

console.log("Server ready at port " + PORT.toString())

