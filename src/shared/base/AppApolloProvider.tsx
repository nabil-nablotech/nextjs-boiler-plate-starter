"use client";

import { ApolloProvider } from "@apollo/client/react";
import React from "react";
import { apolloClient } from "./apolloClient";

interface AppApolloProviderProps {
  children: React.ReactNode;
}

export default function AppApolloProvider({ children }: AppApolloProviderProps) {
  return (
    <ApolloProvider client={apolloClient}>
      {children}
    </ApolloProvider>
  );
}

