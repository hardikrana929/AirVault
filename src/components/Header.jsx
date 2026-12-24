import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
    FiMenu,
    FiX,
    FiPhone,
    FiShoppingCart,
} from "react-icons/fi";

import { navigationLinks } from "../data/navigation";

const Header = ({
    logo = "AirVault",
    phone = "+61XXXXXXXXX",
    navigation = navigationLinks,
}) => {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <>
            <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
                <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

                    {/* Logo */}
                    <Link
                        to="/"
                        onClick={closeMenu}
                        className="flex items-center gap-2"
                    >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-700 text-xl font-bold text-white">
                            A
                        </div>

                        <span className="text-2xl font-bold tracking-tight text-slate-900">
                            {logo}
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden items-center gap-7 lg:flex">
                        {navigation.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) =>
                                    `text-sm font-medium transition hover:text-blue-700 ${isActive
                                        ? "text-blue-700"
                                        : "text-slate-600"
                                    }`
                                }
                            >
                                {item.name}
                            </NavLink>
                        ))}
                    </div>

                    {/* Desktop Actions */}
                    <div className="hidden items-center gap-3 lg:flex">
                        <Link
                            to="/login"
                            className="text-sm font-semibold text-slate-700 hover:text-blue-700"
                        >
                            Login
                        </Link>

                        <Link
                            to="/register"
                            className="rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
                        >
                            Register
                        </Link>

                        <Link
                            to="/cart"
                            aria-label="Shopping cart"
                            className="rounded-lg border border-slate-200 p-3 text-slate-700 hover:border-blue-600 hover:text-blue-700"
                        >
                            <FiShoppingCart size={19} />
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={menuOpen}
                        className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
                    >
                        {menuOpen ? (
                            <FiX size={25} />
                        ) : (
                            <FiMenu size={25} />
                        )}
                    </button>
                </nav>

                {/* Mobile Navigation */}
                {menuOpen && (
                    <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden">
                        <div className="flex flex-col gap-1">
                            {navigation.map((item) => (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    onClick={closeMenu}
                                    className={({ isActive }) =>
                                        `rounded-lg px-4 py-3 text-sm font-medium ${isActive
                                            ? "bg-blue-50 text-blue-700"
                                            : "text-slate-700 hover:bg-slate-50"
                                        }`
                                    }
                                >
                                    {item.name}
                                </NavLink>
                            ))}

                            <div className="mt-3 grid grid-cols-2 gap-3 border-t border-slate-200 pt-4">
                                <Link
                                    to="/login"
                                    onClick={closeMenu}
                                    className="rounded-lg border border-slate-300 py-3 text-center text-sm font-semibold text-slate-700"
                                >
                                    Login
                                </Link>

                                <Link
                                    to="/register"
                                    onClick={closeMenu}
                                    className="rounded-lg bg-blue-700 py-3 text-center text-sm font-semibold text-white"
                                >
                                    Register
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </header>

            {/* Sticky Call Button */}
            <a
                href={`tel:${phone}`}
                aria-label="Call Advanced Air Parts"
                className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-blue-700 px-5 py-4 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-blue-800"
            >
                <FiPhone size={19} />
                <span className="hidden sm:inline">Call Us</span>
            </a>
        </>
    );
};

export default Header;