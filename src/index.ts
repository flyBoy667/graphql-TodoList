import mongoose from "mongoose";
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { typesDefs } from "./schema";
import dotenv from "dotenv";
import Todo from "./models/Todo";
import User from "./models/User";

dotenv.config();

// db set up

const uri = process.env.MONGO_URI;
const dbName = process.env.DB_NAME;
main().catch(err => console.log(err));

async function main() {
    await mongoose.connect(uri, {
        dbName: dbName,
    });
}


// server set up

const PORT = process.env.PORT;


const resolvers = {
    Query: {
        todos: async () => {
            return await Todo.find()
        },

        todo: async (_, args) => {
            return await Todo.findById(args.id)
        },

        users: async () => {
            return await User.find()
        },

        user: async (_, args) => {
            return await User.findById(args.id)
        }

    },

    // Definis comment recuperer les objets interne de Game
    // Todo: {
    //     reviews(parent) {
    //         return db.reviews.filter((r) => r.game_id === parent.id)
    //     }
    // },

    Mutation: {
        deleteTodo: async (_, args) => {
            const deletedTodo = await Todo.findByIdAndDelete(args.id)
            return deletedTodo
        },

        addTodo: async (_, args) => {
            const newTodo = await Todo.create({
                title: args.todo.title
            })

            return newTodo
        },

        updateTodo: (_, args) => {
            const updatedTodo = Todo.findByIdAndUpdate(args.id, {
                title: args.todo.title
            },
                { new: true }
            )
            return updatedTodo
        },


        deleteUser: async (_, args) => {
            const deletedUser = await User.findByIdAndDelete(args.id)
            return deletedUser
        },

        addUser: async (_, args) => {
            const newUser = await User.create({
                ...args.user
            })

            return newUser
        },

        updateUser: (_, args) => {
            const updatedUser = User.findByIdAndUpdate(args.id, {
                ...args.user
            },
                { new: true }
            )
            return updatedUser
        }


    },
}

const server = new ApolloServer({
    typeDefs: typesDefs,
    resolvers: resolvers
});


startStandaloneServer(server, {
    listen: { port: 4000 }
})

console.log("Server ready at port " + PORT.toString())

