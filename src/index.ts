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

