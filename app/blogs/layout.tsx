import React from "react";

const BlogsLayout = ({
    children
}: {
    children: React.ReactNode;
}) => {
    return (
        <div>Blogs layout is special only for blogs route or nested routes inside the blogs directory/route

            {children}
        </div>
    );
};

export default BlogsLayout;