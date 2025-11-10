
export const typesDefs = `#graphql
    type Todo {
        id: ID!
        title: String!
        user: User
    }

    type User {
        id: ID!
        login: String!
        firstName: String!
        lastName: String!
        todos: [Todo!]
    }

    type Query {
        todos: [Todo]
        todo(id: ID!): Todo

        users: [User]
        user(id: ID!): User

    }

    type Mutation {
        deleteTodo(id: ID!): Todo
        addTodo(todo: TodoInput!): Todo
        updateTodo(id: ID!, todo: EditTodoInput!): Todo

        deleteUser(id: ID!): User
        addUser(user: UserInput!): User
        updateUser(id: ID!, user: EditUserInput!): User

    }

    input TodoInput {
        title: String!
        user: String!
    }

    input EditTodoInput {
        title: String!

    }

    input UserInput {
        login: String!
        firstName: String!
        lastName: String!
    }

    input EditUserInput {
        login: String
        firstName: String
        lastName: String
    }

`
