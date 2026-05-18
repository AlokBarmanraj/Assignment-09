import NavbarAuth from "@/components/NavbarAuth";
import React from "react";

const AuthLayout = ({ children }) => {
  return (
    <>
      <NavbarAuth></NavbarAuth>
      { children }
    </>
  );
};

export default AuthLayout;
