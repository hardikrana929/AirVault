import { useAuth } from "../../../context/AuthContext";
import Button from "../../components/Button";

const UserDashboard = () => {
    const { user, logout } = useAuth();

    return (
        <section className="min-h-[75vh] bg-slate-50 px-4 py-12">
            <div className="mx-auto max-w-6xl">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <p className="text-sm font-medium text-blue-600">
                            User Panel
                        </p>

                        <h1 className="mt-2 text-3xl font-bold text-slate-900">
                            Welcome, {user?.name}!
                        </h1>

                        <p className="mt-2 text-slate-500">
                            Welcome to your AirVault account.
                        </p>
                    </div>

                    <Button
                        label="Logout"
                        variant="danger"
                        onClick={logout}
                    />
                </div>

                <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    <div className="rounded-xl border bg-white p-6 shadow-sm">
                        <h2 className="font-semibold text-slate-900">
                            My Profile
                        </h2>
                        <p className="mt-2 text-sm text-slate-500">
                            {user?.email}
                        </p>
                    </div>

                    <div className="rounded-xl border bg-white p-6 shadow-sm">
                        <h2 className="font-semibold text-slate-900">
                            Account Status
                        </h2>
                        <p className="mt-2 text-sm text-green-600">
                            Active
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default UserDashboard;
