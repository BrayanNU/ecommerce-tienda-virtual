import { type Metadata } from "next";

export const metadata: Metadata = {
    title: "Tienda Virtual",
    description: "La mejor tienda online",
};

export default function HomePage() {
    return (
        <div className="container mx-auto py-10">
            <h1 className="text-4xl font-bold">Bienvenido</h1>
            <p className="mt-4 text-lg text-gray-600">
                Explora nuestro catálogo de productos.
            </p>
        </div>
    );
}
