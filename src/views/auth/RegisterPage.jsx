import { useForm, SubmitHandler } from "react-hook-form"

export default function RegisterPage() {
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => console.log(data) = data;


    return (
        <main className="h-screen flex justify-center items-center">
            <form className="p-10" bg-white shadow-md rounded-md onSubmit={handleSubmit(onSubmit)}>
                <input
                    type="text"
                    placeholder="Name"
                    className="input input-bordered w-full mb-4"
                    {...register("name", { required: true, maxLength: 20 })}
                />
                {errors.name && <p role="alert" className="text-red-500">{errors.name.message}</p>}
            </form>
        </main>
    )
}