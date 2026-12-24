import Button from "../components/Button";
import { useNavigate } from "react-router-dom";
const Home = () => {
    const navigate = useNavigate();
    return (
        <section className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6">
            <p className="mb-4 font-semibold text-blue-700">
                ADVANCED AIR PARTS
            </p>

            <h1 className="text-4xl font-bold text-slate-900 sm:text-5xl">
                Welcome to AirVault
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-slate-600">
                Your destination for residential, commercial and
                industrial HVAC spare parts.
            </p>

            <div className="m-8">
                <Button
                    label="Explore Products"
                    onClick={() => {
                        navigate("/products");
                    }}
                />
            </div>

        </section>
    );
};

export default Home;