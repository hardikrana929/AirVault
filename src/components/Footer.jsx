import { Link } from "react-router-dom";
import {
    FiMapPin,
    FiPhone,
    FiMail,
} from "react-icons/fi";

import { navigationLinks } from "../data/navigation";

const Footer = ({
    companyName = "Advanced Air Parts Pty Ltd",
    address = "Guildford, NSW 2161, Australia",
    abn = "ABN: [Enter verified ABN]",
    phone = "+61XXXXXXXXX",
    email = "[Business email]",
}) => {
    return (
        <footer className="bg-slate-950 text-slate-300">

            <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">

                {/* Brand */}
                <div>
                    <Link to="/" className="inline-flex items-center gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-xl font-bold text-white">
                            A
                        </div>

                        <span className="text-2xl font-bold text-white">
                            AirVault
                        </span>
                    </Link>

                    <p className="mt-5 max-w-xs text-sm leading-7 text-slate-400">
                        Your trusted destination for HVAC spare parts,
                        air conditioning and refrigeration supplies.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="mb-5 text-lg font-semibold text-white">
                        Quick Links
                    </h3>

                    <ul className="space-y-3">
                        {navigationLinks.map((item) => (
                            <li key={item.path}>
                                <Link
                                    to={item.path}
                                    className="text-sm transition hover:text-blue-400"
                                >
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Business Information */}
                <div>
                    <h3 className="mb-5 text-lg font-semibold text-white">
                        Business Information
                    </h3>

                    <p className="text-sm leading-7 text-slate-400">
                        {companyName}
                    </p>

                    <p className="mt-3 text-sm leading-7 text-slate-400">
                        {abn}
                    </p>
                </div>

                {/* Contact Information */}
                <div>
                    <h3 className="mb-5 text-lg font-semibold text-white">
                        Contact Us
                    </h3>

                    <ul className="space-y-4 text-sm">

                        <li className="flex items-start gap-3">
                            <FiMapPin className="mt-1 shrink-0 text-blue-400" />
                            <span>{address}</span>
                        </li>

                        <li className="flex items-center gap-3">
                            <FiPhone className="shrink-0 text-blue-400" />
                            <a href={`tel:${phone}`} className="hover:text-white">
                                {phone}
                            </a>
                        </li>

                        <li className="flex items-center gap-3">
                            <FiMail className="shrink-0 text-blue-400" />
                            <a href={`mailto:${email}`} className="break-all hover:text-white">
                                {email}
                            </a>
                        </li>

                    </ul>
                </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-slate-800">
                <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-center text-sm text-slate-400 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8 md:text-left">

                    <p>
                        © {new Date().getFullYear()} {companyName}.
                        All rights reserved.
                    </p>

                    <div className="flex justify-center gap-5">
                        <Link to="/privacy" className="hover:text-white">
                            Privacy Policy
                        </Link>

                        <Link to="/terms" className="hover:text-white">
                            Terms & Conditions
                        </Link>
                    </div>

                </div>
            </div>

        </footer>
    );
};

export default Footer;