import Input from "../components/Input";
import Button from "../components/Button";
import { useState } from "react";

const Contact = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();

        alert(`Thank you, ${name}! This is a frontend demo.`);
    };

    return (
        <section className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
            <h1 className="text-3xl font-bold text-slate-900">
                Contact Us
            </h1>

            <p className="mt-3 text-slate-600">
                Get in touch with Advanced Air Parts.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <Input
                    label="Your Name"
                    name="name"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                />

                <Input
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                />

                <Button
                    label="Send Message"
                    type="submit"
                />
            </form>
        </section>
    );
};

export default Contact; 