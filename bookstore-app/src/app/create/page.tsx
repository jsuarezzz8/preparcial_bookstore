import AuthorForm from "@/components/create/AuthorForm";

export default function CreateAuthor() {
    return (
        <div className="container mx-auto p-4">
            <h1 className="text-4xl font-bold mb-4 ">Create Author</h1>
            <AuthorForm />
        </div>
    );
}