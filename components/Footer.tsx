import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-gray-950 text-white py-12 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
                {/* Brand */}
                <div className="col-span-1">
                    <h2 className="text-2xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-amber-400">
                        BALAJI SNACKS
                    </h2>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        Defining the standard of crunch since 1974. Fresh ingredients,
                        zero compromise, and flavors that define a generation.
                    </p>
                </div>

                {/* Links */}
                <div>
                    <h3 className="font-semibold mb-4 text-gray-200">Shop</h3>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li><Link href="#" className="hover:text-accent transition-colors">All Products</Link></li>
                        <li><Link href="#" className="hover:text-accent transition-colors">New Arrivals</Link></li>
                        <li><Link href="#" className="hover:text-accent transition-colors">Combos</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold mb-4 text-gray-200">Support</h3>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li><Link href="#" className="hover:text-accent transition-colors">Track Order</Link></li>
                        <li><Link href="#" className="hover:text-accent transition-colors">Shipping Info</Link></li>
                        <li><Link href="#" className="hover:text-accent transition-colors">Contact Us</Link></li>
                    </ul>
                </div>

                {/* Credit */}
                <div className="flex flex-col justify-end items-start md:items-end">
                    <p className="text-xs text-gray-500">
                        Crafted by <a href="https://voidcraftr.com" target="_blank" className="hover:text-white transition-colors">VoidCraftr</a>
                    </p>
                    {/* <p className="text-xs text-gray-600 mt-1">© {new Date().getFullYear()} Balaji Wafers Pvt Ltd.</p> */}
                </div>
            </div>
        </footer>
    );
}
