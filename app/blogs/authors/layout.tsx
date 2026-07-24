import React from "react";

const AuthorsLayout = ({
    children
}: {
    children: React.ReactNode;
}) => {
    return (
        <div>Authors layout is special only for authors route or nested routes inside the authors directory/route

            {children}
        </div>
    );
};

export default AuthorsLayout;