export default function PublicLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex min-h-screen flex-col">
            <header className="border-b">
                <div className="container mx-auto flex h-16 items-center px-4">
                    <h1 className="text-xl font-bold">Tienda Virtual</h1>
                    {/* Navbar placeholder */}
                </div>
            </header>
            <main className="flex-1">{children}</main>
            <footer className="border-t py-6">
                <div className="container mx-auto text-center text-sm text-gray-500">
                    © 2024 Tienda Virtual
                </div>
            </footer>
        </div>
    )
}
