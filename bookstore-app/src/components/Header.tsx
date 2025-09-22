"use client";

import Link from "next/link";
import React from "react";

const Header: React.FC = () => {
    return (
        <header className="bg-gray-800 text-white p-4">
            <div className="container mx-auto flex justify-between items-center">
                <Link href="/" className="text-2xl font-bold">
                    Bookstore
                </Link>
                <nav className="space-x-4">
                    <Link href="/authors" className="text-lg">
                        Authors
                    </Link>
                    <Link href="/create" className="text-lg">
                        Create
                    </Link>
                </nav>
            </div>
        </header>
    );
};

export default Header;
