
export const typesDefs = `#graphql
    type Todo {
        id: ID!
        title: String!
    }

    type Query {
        todos: [Todo]
        todo(id: ID!): Todo
    }

    type Mutation {
        deleteTodo(id: ID!): Todo
        addTodo(todo: TodoInput!): Todo
        updateTodo(id: ID!, todo: EditTodoInput!): Todo
    }

    input TodoInput {
        title: String!
    }

    input EditTodoInput {
        title: String!
    }

`
