import Author from "@/components/author/Author";
import React from "react";

export default function Authors() {
    return (
      <div className="flex flex-col items-center p-4">
        <h1 className="text-4xl font-bold mb-4">Authors</h1>
        <Author />
      </div>
    );
}