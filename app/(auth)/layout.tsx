import React from "react";

const AuthLayout = ({
    children
}: {
    children: React.ReactNode;
}) => {
    return (
        <div>Auth layout is special only for auth route or nested routes inside the auth directory/route

            {children}
        </div>
    );
};

export default AuthLayout;