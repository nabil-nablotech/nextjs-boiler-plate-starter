"use client";

import { useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { selectIsLoggedIn, selectUser, setIsLoggedIn, setUser } from "../store/authSlice";
import { useAppDispatch, useAppSelector } from "@/src/shared/store";
import { useMutation } from "@apollo/client/react";
import { LOGIN_MUTATION } from "../api/auth.gql";
import { notify } from "@/src/shared/components";


export const useAuth = () => {

    //#region STATE

    //#endregion

    //#region REDUX STATE
    const dispatch = useAppDispatch();
    const isLoggedIn = useAppSelector(selectIsLoggedIn);
    const loggedUser = useAppSelector(selectUser);
    //#endregion

    //#region RTK_QUERY

    //#endregion

    //#region GRAPHQL_QUERY

    const [loginGQL, { loading: isLoadingLogin, error: isErrorLogin }] = useMutation(LOGIN_MUTATION);
    //#endregion

    //#region FUNCTIONS
    const checkIsLoggedIn = useCallback(() => {
        const accessToken = sessionStorage.getItem("accessToken");
        const user = sessionStorage.getItem("user");
        if (accessToken && user) {
            dispatch(setIsLoggedIn(true));
            dispatch(setUser(JSON.parse(user)));
        } else {
            dispatch(setIsLoggedIn(false));
            dispatch(setUser(null));
        }
    }, [dispatch]);

    const router = useRouter();

    const handleLogin = async (username: string, password: string) => {
        try {
            const result = await loginGQL({
                variables: {
                    input: {
                        identifier: username,
                        password: password
                    }
                }
            });
            if (result.data?.login) {
                const { jwt, user } = result.data.login;
                sessionStorage.setItem("accessToken", jwt);
                sessionStorage.setItem("user", JSON.stringify(user));
                dispatch(setIsLoggedIn(true));
                dispatch(setUser(user));
                // Redirect to dashboard on successful login
                router.push("/");

                return result;
            }
        } catch (error) {
            notify("Incorrect username or password", "error");
            console.error("error", error);
        }
    }

    const logout = () => {
        sessionStorage.removeItem("accessToken");
        sessionStorage.removeItem("user");
        dispatch(setIsLoggedIn(false));
        dispatch(setUser(null));
        router.push("/login");
        
    }
    //#endregion


    //#region LIFECYCLE
    useEffect(() => {
        checkIsLoggedIn();
    }, [checkIsLoggedIn]);
    //#endregion



    return { isLoggedIn, loggedUser, handleLogin, isLoadingLogin, isErrorLogin, logout };
}
