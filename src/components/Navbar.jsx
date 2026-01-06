// Navbar component - Premium black navigation bar with branding
import { RiShieldStarFill } from 'react-icons/ri';

const Navbar = () => {
    return (
        <nav className="bg-slate-900 text-white shadow-lg">
            <div className="container mx-auto px-4">
                <div className="flex items-center h-16">
                    {/* Logo and Brand Name */}
                    <div className="flex items-center gap-3">
                        <div className="bg-gradient-to-br from-emerald-400 to-teal-500 p-2 rounded-lg">
                            <RiShieldStarFill className="w-6 h-6 text-slate-900" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold tracking-tight">TrustTrace</h1>
                            <p className="text-xs text-slate-400">Product Disclosure Platform</p>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
