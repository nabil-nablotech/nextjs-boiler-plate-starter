import { gql } from "@apollo/client";


export const LOGIN_MUTATION = gql`
mutation Login($input: UsersPermissionsLoginInput!) {
  login(input: $input) {
    jwt
    user {
      email
      username
      role {
        id
        name
        type
        description
      }
      blocked
    }
  }
}
`;
