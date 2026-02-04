import { env } from "next-runtime-env";
import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import { setContext } from "@apollo/client/link/context";

const apiUrl = env("NEXT_PUBLIC_API_URL");

const httpLink = new HttpLink({
    uri: `${apiUrl}/graphql`,
});

const authLink = setContext((_, context) => {
    const accessToken = sessionStorage.getItem("accessToken");
    return {
        headers: {
            ...context.headers,
            Authorization: accessToken ? `Bearer ${accessToken}` : '',
        },
    };
});

export const apolloClient = new ApolloClient({
    link: authLink.concat(httpLink),
    cache: new InMemoryCache(),
});