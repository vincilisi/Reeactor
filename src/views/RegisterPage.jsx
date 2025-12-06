import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";

export default function RegisterPage() {
    const { register, handleSubmit, formState: { errors } } = useForm();

    const onSubmit = (data) => {
        console.log("Register data:", data);
        // Qui implementerai la logica di registrazione
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-black">
            <div className="card w-96 bg-base-100 shadow-xl">
                <div className="card-body">
                    <h2 className="card-title font-electro text-center justify-center neon-white">Register</h2>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Username</span>
                            </label>
                            <input
                                type="text"
                                placeholder="username"
                                className="input input-bordered"
                                {...register("username", { required: "Username is required" })}
                            />
                            {errors.username && <span className="text-error text-sm">{errors.username.message}</span>}
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Email</span>
                            </label>
                            <input
                                type="email"
                                placeholder="email"
                                className="input input-bordered"
                                {...register("email", { required: "Email is required" })}
                            />
                            {errors.email && <span className="text-error text-sm">{errors.email.message}</span>}
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Password</span>
                            </label>
                            <input
                                type="password"
                                placeholder="password"
                                className="input input-bordered"
                                {...register("password", { required: "Password is required", minLength: { value: 6, message: "Password must be at least 6 characters" } })}
                            />
                            {errors.password && <span className="text-error text-sm">{errors.password.message}</span>}
                        </div>
                        <div className="form-control mt-6">
                            <button type="submit" className="btn btn-primary">Register</button>
                        </div>
                    </form>
                    <p className="text-center mt-4">
                        Already have an account? <Link to="/auth/login" className="link link-primary">Login</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
