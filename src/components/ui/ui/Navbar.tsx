'use client'

import React from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Button } from "./button";

const Navbar = () => {
  const { data: session, status } = useSession();

  // Wait until session is loaded to avoid hydration mismatch
  if (status === "loading") return null;

  return (
    <nav>
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
        <a className="text-xl font-bold mb-4 md:mb-0" href="#">Mystry Message</a>

        {session ? (
          <>
            <span className="mr-4">
              Welcome, {session.user?.username || session.user?.email}
            </span>
            <Button className="w-full md:w-auto" onClick={() => signOut()}>
              Logout
            </Button>
          </>
        ) : (
          <Link href='/sign-in'>
            <Button className="w-full md:w-auto">Login</Button>
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
