
import { useAuth } from "../../../context/AuthContext";
import Button from "../../components/Button";

const AdminDashboard = () => {
    const { user, logout } = useAuth();

    return (
        <section className="min-h-[75vh] bg-slate-50 px-4 py-12">
            <div className="mx-auto max-w-6xl">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <p className="text-sm font-semibold text-purple-600">
                            Administration
                        </p>

                        <h1 className="mt-2 text-3xl font-bold text-slate-900">
                            Admin Dashboard
                        </h1>

                        <p className="mt-2 text-slate-500">
                            Welcome, {user?.name}.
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
                            Admin Profile
                        </h2>
                        <p className="mt-2 text-sm text-slate-500">
                            {user?.email}
                        </p>
                    </div>

                    <div className="rounded-xl border bg-white p-6 shadow-sm">
                        <h2 className="font-semibold text-slate-900">
                            Account Role
                        </h2>
                        <p className="mt-2 text-sm font-semibold text-purple-600">
                            Administrator
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AdminDashboard;
