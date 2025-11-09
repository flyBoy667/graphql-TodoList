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

        reviews: () => {
            return db.reviews
        },

        authors: () => {
            return db.authors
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

